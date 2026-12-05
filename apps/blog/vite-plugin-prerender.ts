import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import {
  buildMetaTags,
  escapeHtml,
  renderMarkdownToHtml,
} from './prerender-utils';
import resume from './src/data/resume.json';

interface Frontmatter {
  title: string;
  description?: string;
  author?: string;
  date?: string;
  tags?: string[];
  coverImage?: string;
  body: string;
}

function parseFrontmatter(content: string): Frontmatter | null {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;

  const raw = match[1];
  const body = content.slice(match[0].length).trim();
  const fm: Record<string, unknown> = {};

  let currentKey = '';
  let inArray = false;
  const arrayValues: string[] = [];

  for (const line of raw.split('\n')) {
    if (inArray) {
      const itemMatch = line.match(/^\s+-\s+(.+)/);
      if (itemMatch) {
        arrayValues.push(itemMatch[1].trim());
        continue;
      } else {
        fm[currentKey] = [...arrayValues];
        arrayValues.length = 0;
        inArray = false;
      }
    }

    const kvMatch = line.match(/^(\w+):\s*(.*)/);
    if (kvMatch) {
      currentKey = kvMatch[1];
      const value = kvMatch[2].trim();
      if (value === '') {
        inArray = true;
      } else {
        fm[currentKey] = value;
      }
    }
  }

  if (inArray) {
    fm[currentKey] = [...arrayValues];
  }

  return { ...fm, body } as unknown as Frontmatter;
}

export function prerenderPlugin(): Plugin {
  return {
    name: 'vite-plugin-prerender',
    configurePreviewServer(server) {
      const distDir = path.resolve(__dirname, 'dist');
      server.middlewares.use((req, _res, next) => {
        if (req.url && !req.url.endsWith('/') && !path.extname(req.url)) {
          const htmlPath = path.join(distDir, req.url, 'index.html');
          if (fs.existsSync(htmlPath)) {
            req.url += '/';
          }
        }
        next();
      });
    },
    closeBundle() {
      const articlesDir = path.resolve(__dirname, 'src/articles');
      const distDir = path.resolve(__dirname, 'dist');
      const templatePath = path.resolve(distDir, 'index.html');

      if (!fs.existsSync(templatePath)) {
        console.warn('⚠ prerender: dist/index.html not found, skipping');
        return;
      }

      const template = fs.readFileSync(templatePath, 'utf-8');

      const resumeTitle = escapeHtml(
        `${resume.profile.name} · 프론트엔드 개발자 이력서`,
      );
      const summary = resume.introduction.summary.map(escapeHtml).join(' ');
      const resumeUrl = 'https://idevgon.github.io/resume/';
      const highlights = resume.introduction.highlights
        .map(
          ({ title, description }) =>
            `<h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>`,
        )
        .join('');
      const resumeHtml = template
        .replace(
          /<title>[^<]*<\/title>/,
          () => `<title>${resumeTitle}</title>
    <meta name="robots" content="noindex, nofollow">`,
        )
        .replace(
          /(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g,
          (_, prefix) => prefix + resumeTitle,
        )
        .replace(
          /(<meta (?:name="(?:twitter:)?description"|property="og:description") content=")[^"]*/g,
          (_, prefix) => prefix + summary,
        )
        .replace(
          /(<link rel="canonical" href="|<meta property="og:url" content=")[^"]*/g,
          (_, prefix) => prefix + resumeUrl,
        )
        .replace(
          '<div id="root"></div>',
          () => `<noscript><main><h1>${escapeHtml(resume.profile.name)} | ${escapeHtml(resume.profile.headline)}</h1><p>${summary}</p>${highlights}</main></noscript>
    <div id="root"></div>`,
        );
      const resumeDir = path.join(distDir, 'resume');
      fs.mkdirSync(resumeDir, { recursive: true });
      fs.writeFileSync(path.join(resumeDir, 'index.html'), resumeHtml);

      if (!fs.existsSync(articlesDir)) {
        console.warn('⚠ prerender: src/articles directory not found');
        return;
      }

      const files = fs
        .readdirSync(articlesDir)
        .filter((f) => f.endsWith('.md'));
      for (const file of files) {
        const articleId = file.replace('.md', '');
        const content = fs.readFileSync(
          path.resolve(articlesDir, file),
          'utf-8',
        );
        const fm = parseFrontmatter(content);

        if (!fm?.title) {
          console.warn(
            `⚠ prerender: skipping ${file} (no title in frontmatter)`,
          );
          continue;
        }

        const metaTags = buildMetaTags(articleId, fm);

        // Replace <title> and existing meta tags in <head>
        let html = template;

        // Remove existing title, description, canonical, OG, Twitter tags
        html = html.replace(/\s*<title>[^<]*<\/title>/, '');
        html = html.replace(/\s*<meta name="description"[^>]*>/g, '');
        html = html.replace(/\s*<link rel="canonical"[^>]*>/g, '');
        html = html.replace(/\s*<!-- Open Graph -->\n?/g, '');
        html = html.replace(/\s*<meta property="og:[^"]*"[^>]*>/g, '');
        html = html.replace(/\s*<!-- Twitter Card -->\n?/g, '');
        html = html.replace(/\s*<meta name="twitter:[^"]*"[^>]*>/g, '');

        // Insert new meta tags after the last <meta name="theme-color"> tag
        html = html.replace(
          /(<meta name="theme-color"[^>]*>)\n(\s*<link rel="preconnect")/,
          `$1\n    ${metaTags}\n$2`,
        );

        // Inject prerendered article body before <div id="root">
        const articleHtml = renderMarkdownToHtml(fm.body);
        const prerenderedBlock = [
          '<article id="prerendered-article" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden">',
          articleHtml,
          '</article>',
        ].join('\n    ');

        html = html.replace(
          '<div id="root"></div>',
          `${prerenderedBlock}\n    <div id="root"></div>`,
        );

        const outDir = path.resolve(distDir, 'articles', 'detail', articleId);
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.resolve(outDir, 'index.html'), html);
      }
    },
  };
}
