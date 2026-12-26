import { readFileSync, readdirSync } from 'node:fs';

const directory = new URL('../content/blog/', import.meta.url);

export function articleDates() {
  return new Map(readdirSync(directory).filter(file => file.endsWith('.md')).map(file => {
    const frontmatter = readFileSync(new URL(file, directory), 'utf8').split(/^---$/m)[1];
    const date = key => frontmatter.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+)`, 'm'))?.[1].trim();
    return [`/blog/${file.slice(0, -3)}/`, new Date(date('updatedDate') ?? date('pubDate')).toISOString()];
  }));
}
