import Markdoc from "@markdoc/markdoc";

// Shared markup for React articles and HTML blurbs, including tabbed content.
export const codeBlockFence = {
  ...Markdoc.nodes.fence,
  transform(node, config) {
    const tag = (name, attributes = {}, children = []) => new Markdoc.Tag(name, attributes, children);
    const children = node.children.length
      ? node.transformChildren(config)
      : [node.attributes.content];
    const icon = (className, paths) => tag("svg", {
      class: className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
      width: 18, height: 18, "aria-hidden": "true",
    }, paths);

    return tag("div", { class: "code-block" }, [
      tag("pre", node.transformAttributes(config), [tag("code", {}, children)]),
      tag("button", { type: "button", class: "code-block-copy", "aria-label": "Copy code", title: "Copy code" }, [
        icon("copy-icon", [
          tag("rect", { x: 9, y: 9, width: 10, height: 10, rx: 2 }),
          tag("path", { d: "M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" }),
        ]),
        icon("copied-icon", [tag("path", { d: "m5 12 4 4L19 6" })]),
        icon("copy-error-icon", [tag("path", { d: "m6 6 12 12M6 18 18 6" })]),
      ]),
      tag("span", { class: "sr-only", role: "status" }),
    ]);
  },
};
