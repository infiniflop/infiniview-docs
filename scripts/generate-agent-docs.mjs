import { mkdir, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createJiti } from "jiti";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TurndownService from "turndown";
import { tables } from "turndown-plugin-gfm";

const root = fileURLToPath(new URL("../", import.meta.url));
const load = createJiti(import.meta.url, { jsx: { runtime: "automatic" }, alias: { "@": root } });
const { NAV, markdownHref } = load("../components/nav-config.ts");
const pages = path.join(root, "app/(docs)");
const output = path.join(root, "public/_docs");
const origin = "https://docs.infiniview.dev";
const sections = ["# Infiniview documentation", "> Operator and agent guides for Infiniview early access."];
const full = [];
const files = new Map();

function renderMarkdown(props) {
  const markdown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });
  markdown.use(tables);
  markdown.remove("svg");
  markdown.addRule("tableCells", {
    filter: ["th", "td"],
    replacement: (content, node) => (node.previousElementSibling ? " " : "| ") + content.trim().replaceAll("|", "\\|") + " |",
  });
  markdown.addRule("faqQuestions", {
    filter: "summary",
    replacement: content => "\n\n## " + content + "\n\n",
  });
  markdown.addRule("links", {
    filter: node => node.nodeName === "A" && node.hasAttribute("href"),
    replacement: (content, node) => {
      const href = new URL(node.getAttribute("href"), origin + props.href);
      return "[" + content + "](" + href.href + ")";
    },
  });
  const article = createElement(Fragment, null,
    createElement("h1", null, props.title),
    props.description && createElement("p", null, props.description),
    props.actions, props.children,
  );
  // Dashboard route rows and other CSS grids visually separate adjacent inline labels.
  const html = renderToStaticMarkup(article).replace(/<\/(span|code|a)>(?=<(?:span|code|a)\b)/g, "</$1> ");
  return markdown.turndown(html) + "\n";
}

const entries = await readdir(pages, { recursive: true });
const unlisted = new Set(entries.filter(entry => path.basename(entry) === "page.tsx"));
for (const group of NAV) {
  const links = [];
  for (const item of group.items) {
    const page = path.join(item.href.slice(1), "page.tsx");
    if (!unlisted.delete(page)) throw new Error("Unknown or duplicate docs navigation entry: " + item.href);
    const { props } = await load(path.join(pages, page)).default();
    if (props.href !== item.href) throw new Error("DocPage href mismatch for " + page + ": " + props.href);
    const name = markdownHref(item.href).slice(1);
    if (files.has(name)) throw new Error("Duplicate Markdown path: " + name);
    const body = renderMarkdown(props);
    files.set(name, body);
    links.push(`- [${item.title}](${origin}/${name}): ${item.href === "/safety" ? "Agent safety, sandbox traffic and repository secrets." : item.description}`);
    full.push(body.trimEnd());
  }
  sections.push("## " + group.label + "\n\n" + links.join("\n"));
}
if (unlisted.size) throw new Error("Missing docs navigation entries: " + [...unlisted].join(", "));
sections.push(`## Complete text\n\n- [All pages](${origin}/llms-full.txt): The full text in navigation order.`);
files.set("llms.txt", sections.join("\n\n") + "\n");
files.set("llms-full.txt", full.join("\n\n---\n\n") + "\n");

await mkdir(output, { recursive: true });
for (const entry of await readdir(output, { recursive: true, withFileTypes: true })) {
  const file = path.join(entry.parentPath, entry.name);
  if (entry.isFile() && !files.has(path.relative(output, file))) await unlink(file);
}
for (const [name, content] of files) {
  const file = path.join(output, name);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}
