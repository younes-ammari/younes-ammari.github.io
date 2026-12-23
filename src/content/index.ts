import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked, type Token, type Tokens } from "marked";

// Reads the Markdown files in content/ at build time.
const root = path.join(process.cwd(), "content");
const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");

/** One half of a row: a title and some text */
export type Side = { title: string; html: string };
export type Pair = { clinic: Side; code: Side };
export type Project = Pair & { id: string; title: string; link?: string; source?: string; image?: string; type?: string };
export type Service = { clinic: string; name: string; code: string };
export type Profile = Pair & {
  name: string;
  photo: string;
  together: string;
  projectsTitle: string;
  contactTitle: string;
  email: string;
  whatsapp: string;
  bookingLink: string;
  linkedin: string;
  github: string;
};

const isHeading = (token: Token, depth: number): token is Tokens.Heading =>
  token.type === "heading" && token.depth === depth;

/** Splits a file into its "## ..." sections */
function sections(markdown: string) {
  const result: { title: string; tokens: Token[] }[] = [];
  for (const token of marked.lexer(markdown)) {
    if (isHeading(token, 2)) result.push({ title: token.text, tokens: [] });
    else result.at(-1)?.tokens.push(token);
  }
  return result;
}

/** Reads the "## Clinic" and "## Code" sections, each with a "### title" */
function readPair(file: string): Pair & { data: Record<string, string> } {
  const { data, content } = matter(read(file));
  const parts = sections(content);
  const side = (name: string): Side => {
    const part = parts.find((s) => s.title.trim().toLowerCase() === name.toLowerCase());
    const heading = part?.tokens.find((t) => isHeading(t, 3)) as Tokens.Heading | undefined;
    if (!part || !heading) throw new Error(`content/${file}: needs a "## ${name}" section with a "### title"`);
    return { title: heading.text, html: marked.parser(part.tokens.filter((t) => t !== heading)) };
  };
  return { data, clinic: side("Clinic"), code: side("Code") };
}

function need(file: string, data: Record<string, string>, keys: string[]) {
  for (const key of keys) if (!data[key]) throw new Error(`content/${file}: "${key}" is missing`);
}

const mainTitle = (file: string) => {
  const heading = marked.lexer(read(file)).find((t) => isHeading(t, 1)) as Tokens.Heading | undefined;
  if (!heading) throw new Error(`content/${file}: needs a "# title"`);
  return heading.text;
};

export function getProfile(): Profile {
  const { data, clinic, code } = readPair("profile.md");
  need("profile.md", data, [
    "name", "photo", "together", "projectsTitle", "contactTitle",
    "email", "whatsapp", "bookingLink", "linkedin", "github",
  ]);
  return { ...data, clinic, code } as Profile;
}

/** In file-name order: 01-... comes first */
export function getProjects(): Project[] {
  return fs
    .readdirSync(path.join(root, "projects"))
    .filter((file) => file.endsWith(".md"))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .map((name) => {
      const file = `projects/${name}`;
      const { data, clinic, code } = readPair(file);
      need(file, data, ["title"]);
      return { ...data, id: name, clinic, code } as Project;
    });
}

export function getServices(): { title: string; rows: Service[] } {
  const file = "services.md";
  const table = marked.lexer(read(file)).find((t): t is Tokens.Table => t.type === "table");
  if (!table) throw new Error(`content/${file}: no table found`);
  return {
    title: mainTitle(file),
    rows: table.rows.map(([clinic, name, code]) => ({ clinic: clinic.text, name: name.text, code: code.text })),
  };
}

export function getBackground() {
  const file = "background.md";
  const lists = sections(read(file)).map(({ title, tokens }) => ({
    title,
    items: tokens.filter((t): t is Tokens.List => t.type === "list").flatMap((l) => l.items.map((i) => i.text)),
  }));
  if (lists.length !== 2) throw new Error(`content/${file}: needs exactly two "## ..." lists`);
  return { title: mainTitle(file), clinic: lists[0], code: lists[1] };
}
