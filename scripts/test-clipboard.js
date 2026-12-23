const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const Markdoc = require("@markdoc/markdoc");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { parseDocument, DomUtils } = require("htmlparser2");

const source = fs.readFileSync(path.join(__dirname, "../app/lib/runtimeInstall.js"), "utf8");
const sample = "  printf '<hello> & goodbye'\n\tsecond line\n";

function clipboard(globals) {
  return vm.runInNewContext(`${source.replace(/^export /gm, "")}\ncopyToClipboard;`, globals);
}

test("code blocks preserve text and language in React and HTML without changing inline code", () => {
  const schemaSource = fs.readFileSync(path.join(__dirname, "../app/lib/codeBlock.js"), "utf8");
  const fence = vm.runInThisContext(
    `(Markdoc) => { ${schemaSource.replace(/^import .*;\n/m, "").replace(/^export /gm, "")}\nreturn codeBlockFence; }`,
  )(Markdoc);
  const markdown = `Inline \`unchanged\`.\n\n\`\`\`sh\n${sample}\`\`\`\n`;
  const ast = Markdoc.parse(markdown);
  const tree = Markdoc.transform(ast, { nodes: { fence } });
  for (const html of [Markdoc.renderers.html(tree), renderToStaticMarkup(Markdoc.renderers.react(tree, React))]) {
    const doc = parseDocument(html);
    const blocks = DomUtils.findAll(node => node.attribs?.class === "code-block", doc.children);
    assert.equal(blocks.length, 1);
    const pre = DomUtils.findOne(node => node.name === "pre", blocks[0].children);
    assert.equal(DomUtils.textContent(pre), sample);
    assert.equal(pre.attribs["data-language"], "sh");
    assert.equal(DomUtils.findAll(node => node.name === "button", pre.children).length, 0);
    const button = DomUtils.findOne(node => node.name === "button", blocks[0].children);
    assert.equal(button.attribs["aria-label"], "Copy code");
    assert.equal(button.attribs.type, "button");
    const inline = DomUtils.findOne(node => node.name === "p", doc.children);
    assert.equal(DomUtils.textContent(inline), "Inline unchanged.");
    assert.equal(DomUtils.findAll(node => node.name === "button", inline.children).length, 0);
  }
});

test("native clipboard preserves whitespace and special characters", async () => {
  const writes = [];
  const copy = clipboard({ navigator: { clipboard: { writeText: async value => writes.push(value) } } });
  await copy(sample);
  assert.deepEqual(writes, [sample]);
});

test("clipboard rejection and unavailability are reported", async () => {
  const copy = clipboard({ navigator: { clipboard: { writeText: async () => { throw new Error("Permission denied"); } } } });
  await assert.rejects(copy(sample), /Permission denied/);
  await assert.rejects(clipboard({})(sample), /Clipboard unavailable/);
});

for (const outcome of [true, false, "throws"]) {
  test(`legacy clipboard cleans up and restores focus when copying ${outcome}`, async () => {
    let selected = false;
    let removed = false;
    let focused = false;
    const textarea = { style: {}, setAttribute() {}, select() { selected = true; } };
    const copy = clipboard({ document: {
      activeElement: { focus() { focused = true; } },
      createElement(name) { assert.equal(name, "textarea"); return textarea; },
      body: {
        appendChild(node) { assert.equal(node, textarea); },
        removeChild(node) { assert.equal(node, textarea); removed = true; },
      },
      execCommand(command) {
        assert.equal(command, "copy");
        assert.equal(selected, true);
        assert.equal(textarea.value, sample);
        if (outcome === "throws") throw new Error("Copy failed");
        return outcome;
      },
    } });
    if (outcome === true) await copy(sample);
    else await assert.rejects(copy(sample), /Copy failed/);
    assert.equal(removed, true);
    assert.equal(focused, true);
  });
}
