const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scriptStart = html.indexOf('<script>') + '<script>'.length;
const scriptEnd = html.indexOf('</script>', scriptStart);
assert.ok(scriptStart >= '<script>'.length && scriptEnd > scriptStart, 'Expected one inline application script');
const script = html.slice(scriptStart, scriptEnd);
function boot(options = {}) {
  const elements = new Map(), appended = [], timers = new Map();
  let nextTimer = 1;
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      id, value: 'all', hidden: id === 'historyPanel', innerHTML: '', dataset: {}, options: id === 'categoryFilter' ? [{ textContent: 'All categories' }] : [], textContent: '', innerText: '', disabled: false,
      classList: { add() {}, remove() {} }, attributes: {}, style: {}, listeners: {},
      setAttribute(k, v) { this.attributes[k] = v; },
      getAttribute(k) { return this.attributes[k]; },
      addEventListener(k, fn) { this.listeners[k] = fn; }
    });
    return elements.get(id);
  }
  const store = new Map();
  const document = {
    getElementById: element,
    documentElement: { lang: 'en', dir: 'ltr' },
    createElement: () => ({ value: '', style: {}, attributes: {}, setAttribute(k,v){this.attributes[k]=v;}, select(){}, remove(){} }),
    body: { appendChild(node) { appended.push(node); } },
    execCommand: () => options.execCommandResult !== false
  };
  const navigator = options.clipboard ? { clipboard: options.clipboard } : {};
  const context = {
    document, navigator,
    localStorage: { getItem: k => store.get(k) || null, setItem: (k,v) => store.set(k,v) },
    Math: Object.create(Math),
    setTimeout: fn => { const id = nextTimer++; timers.set(id, fn); return id; },
    clearTimeout: id => timers.delete(id),
    console,
    isSecureContext: Boolean(options.secureContext)
  };
  context.window = context;
  vm.createContext(context);
  vm.runInContext(script, context);
  return { app: context.QuoteFlow, elements, context, appended, timers };
}
test('quote collection contains bilingual text and attribution', () => {
  const { app } = boot();
  assert.ok(app.QUOTES.length >= 6);
  for (const q of app.QUOTES) { assert.ok(q.en); assert.ok(q.ar); assert.ok(q.author); }
});
test('initialization selects a quote and records it in history', () => {
  const { app } = boot();
  assert.ok(app.state.current);
  assert.equal(app.state.history[0], app.state.current.id);
});
test('quote selection avoids immediate repetition when alternatives exist', () => {
  const { app } = boot();
  const first = app.state.current.id;
  const second = app.chooseQuote().id;
  assert.notEqual(first, second);
});
test('Arabic and English quote text switch from the same quote record', () => {
  const { app } = boot();
  const q = app.state.current;
  assert.equal(app.quoteText(), q.en);
  app.state.language = 'ar';
  assert.equal(app.quoteText(), q.ar);
});
test('category filter returns only matching quotes and updates selection', () => {
  const { app, elements } = boot();
  const filter = elements.get('categoryFilter');
  filter.value = 'Learning';
  filter.listeners.change({ target: filter });
  assert.equal(app.state.categoryFilter, 'Learning');
  assert.ok(app.state.current);
  assert.equal(app.state.current.category, 'Learning');
  assert.ok(app.filteredQuotes().every(q => q.category === 'Learning'));
  filter.value = 'all';
  filter.listeners.change({ target: filter });
  assert.equal(app.state.categoryFilter, 'all');
  assert.equal(app.filteredQuotes().length, app.QUOTES.length);
});
test('favorite toggle adds and then removes the current quote', () => {
  const { app } = boot();
  const id = app.state.current.id;
  app.toggleFavorite();
  assert.ok(app.state.favorites.includes(id));
  app.toggleFavorite();
  assert.ok(!app.state.favorites.includes(id));
});
test('copy button uses Clipboard API and shows temporary success feedback', async () => {
  let copiedText = '';
  const { elements } = boot({ secureContext: true, clipboard: { writeText: async value => { copiedText = value; } } });
  const button = elements.get('copyButton');
  await button.listeners.click();
  assert.match(copiedText, /— /);
  assert.match(button.textContent, /Copied! ✓/);
  assert.equal(button.disabled, false);
});
test('copy button falls back when Clipboard API is unavailable', async () => {
  const { elements, appended } = boot({ secureContext: false, execCommandResult: true });
  const button = elements.get('copyButton');
  await button.listeners.click();
  assert.match(button.textContent, /Copied! ✓/);
  assert.equal(appended.length, 1);
  assert.match(appended[0].value, /— /);
});
test('copy button reports failure when both clipboard paths fail', async () => {
  const { elements } = boot({ secureContext: false, execCommandResult: false });
  const button = elements.get('copyButton');
  await button.listeners.click();
  assert.equal(button.textContent, 'Copy failed');
  assert.equal(button.disabled, false);
});

test('history button opens a visible list of previously viewed quotes and restores a selection', () => {
  const { app, elements } = boot();
  app.chooseQuote();
  const historyButton = elements.get('historyButton');
  historyButton.listeners.click();
  assert.equal(elements.get('historyPanel').hidden, false);
  const list = elements.get('historyList').innerHTML;
  assert.match(list, /history-item/);
  assert.match(list, /data-quote-id=/);
  const previous = app.state.history[1];
  elements.get('historyList').listeners.click({ target: { dataset: { quoteId: String(previous) } } });
  assert.equal(app.state.current.id, previous);
});
test('clearing history empties the stored list and the visible history panel', () => {
  const { app, elements, context } = boot();
  elements.get('historyButton').listeners.click();
  elements.get('clearHistoryButton').listeners.click();
  assert.equal(app.state.history.length, 0);
  assert.equal(context.localStorage.getItem(app.STORAGE.history), '[]');
  assert.match(elements.get('historyList').innerHTML, /No viewed quotes/);
});
