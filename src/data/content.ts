import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked, type Tokens } from "marked";
import type { Award, Certificate, Content, Education, Experience, Post, Product, Project, Skill } from "@/types/content";

// Reads the Markdown files in content/ at build time.
const root = path.join(process.cwd(), "content");
const read = (file: string) => fs.readFileSync(path.join(root, file), "utf8");

/** Front matter, plus the Markdown body as HTML */
function readEntry(file: string) {
  const { data, content } = matter(read(file));
  const body = content.trim();
  return { data, html: body ? marked.parse(body, { async: false, breaks: true }) : undefined };
}

/** One entry per file in content/<folder>, highest file number first */
function readFolder<T>(folder: string, required: string[]): T[] {
  return fs
    .readdirSync(path.join(root, folder))
    .filter((file) => file.endsWith(".md"))
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
    .map((file) => {
      const { data, html } = readEntry(`${folder}/${file}`);
      for (const key of required) {
        if (!data[key]) throw new Error(`content/${folder}/${file}: "${key}" is missing`);
      }
      // YAML turns full dates into Date objects, which should stay strings
      const fields = Object.entries(data).map(([key, value]) => [
        key,
        value instanceof Date ? value.toISOString().slice(0, 10) : value,
      ]);
      return { ...Object.fromEntries(fields), id: file, description: html } as T;
    });
}

/** Rows of the first Markdown table in a file, keyed by column header */
function readTable<T>(file: string): T[] {
  const table = marked.lexer(read(file)).find((t): t is Tokens.Table => t.type === "table");
  if (!table) throw new Error(`content/${file}: no table found`);
  return table.rows.map((row) =>
    Object.fromEntries(table.header.map((column, i) => [column.text, plain(row[i])]))
  ) as T[];
}

/** Items of the first Markdown list in a file */
function readList(file: string): string[] {
  const list = marked.lexer(read(file)).find((t): t is Tokens.List => t.type === "list");
  if (!list) throw new Error(`content/${file}: no list found`);
  return list.items.map((item) => item.text);
}

const plain = (cell: Tokens.TableCell) => cell.text.trim();

export default function getContent(): Content {
  const { data, html } = readEntry("profile.md");
  const { calendly, github, linkedin, X, ...profile } = data;

  return {
    profile: { ...profile, bio: html } as Content["profile"],
    links: { calendly, github, linkedin, X },
    tools: readList("tools.md"),
    skills: readTable<Skill>("skills.md"),
    certificates: readTable<Certificate>("certificates.md"),
    awards: readTable<Award>("awards.md"),
    experiences: readFolder<Experience>("experiences", ["title", "startDate"]),
    educations: readFolder<Education>("educations", ["degree", "startDate"]),
    projects: readFolder<Project>("projects", ["title"]),
    products: readFolder<Product>("products", ["title"]),
    posts: readFolder<Post>("posts", ["title"]),
  };
}
