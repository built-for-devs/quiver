# Built-in images example calls

Responses show the documented shape with invented values. The renderer runs on the host: it needs `npm i -D playwright` and `npx playwright install chromium` once.

## render_from_template

### Without a template

Returns the catalog from the workspace's config. The config below stands in for `integrations.images.builtin.templates`.

Save this script as `render.js`. It reads a request as JSON from its first argument, and the config from `templates.json` in the working directory.

```javascript
const fs = require('fs');
const { chromium } = require('playwright');

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

async function render(request, templates) {
  if (!request.template) {
    return {
      templates: templates.map((t) => ({
        name: t.name,
        sizes: t.sizes,
        fields: t.fields.map((f) => ({ name: f.name, type: f.type, max_chars: f.max_chars })),
      })),
    };
  }

  const template = templates.find((t) => t.name === request.template);
  const size = template && template.sizes.find((s) => s.name === request.size);
  if (!template || !size) {
    return { error: 'not_found', detail: `${request.template} / ${request.size}` };
  }

  const values = request.fields || {};
  for (const field of template.fields) {
    const value = values[field.name];
    if (field.required && (value === undefined || value === '')) {
      return { error: 'invalid_field', detail: `${field.name} is required` };
    }
    if (value !== undefined && String(value).length > field.max_chars) {
      return { error: 'invalid_field', detail: `${field.name} is longer than ${field.max_chars} characters` };
    }
  }
  for (const name of Object.keys(values)) {
    if (!template.fields.some((f) => f.name === name)) {
      return { error: 'invalid_field', detail: `${name} is not a field of ${template.name}` };
    }
  }

  let html = template.html;
  for (const field of template.fields) {
    const raw = values[field.name] === undefined ? '' : values[field.name];
    const safe = field.type === 'image_url' ? String(raw) : escapeHtml(raw);
    html = html.split(`{{${field.name}}}`).join(safe);
  }

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setViewportSize({ width: size.width, height: size.height });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const scroll = await page.evaluate(() => ({
      w: document.documentElement.scrollWidth,
      h: document.documentElement.scrollHeight,
    }));
    if (scroll.w > size.width || scroll.h > size.height) {
      return { error: 'overflow', detail: `content is ${scroll.w} by ${scroll.h} in a ${size.width} by ${size.height} frame` };
    }
    await page.screenshot({ path: request.output_path, type: 'png', scale: 'css', animations: 'disabled' });
  } finally {
    await browser.close();
  }

  return {
    file_path: request.output_path,
    width: size.width,
    height: size.height,
    bytes: fs.statSync(request.output_path).size,
  };
}

const templates = JSON.parse(fs.readFileSync('templates.json', 'utf8'));
const request = JSON.parse(process.argv[2]);
render(request, templates)
  .then((result) => console.log(JSON.stringify(result, null, 2)))
  .catch((error) => {
    console.log(JSON.stringify({ error: 'render_failed', detail: error.message }, null, 2));
    process.exitCode = 1;
  });
```

Save this as `templates.json` next to it:

```json
[
  {
    "name": "blog-cover",
    "sizes": [
      { "name": "link-preview", "width": 1200, "height": 630 },
      { "name": "social-square", "width": 1080, "height": 1080 }
    ],
    "fields": [
      { "name": "headline", "type": "text", "max_chars": 60, "required": true },
      { "name": "category", "type": "text", "max_chars": 24, "required": false }
    ],
    "margin_px": 64,
    "html": "<!doctype html><html><head><meta charset=\"utf-8\"><style>html,body{margin:0;width:100%;height:100%;background:#0B1F33;color:#FFFFFF;font-family:Helvetica,Arial,sans-serif;overflow:hidden}main{box-sizing:border-box;width:100%;height:100%;padding:64px;display:flex;flex-direction:column;justify-content:space-between}p{margin:0;font-size:28px;color:#9FD3FF;text-transform:uppercase;letter-spacing:2px}h1{margin:0;font-size:72px;line-height:1.1}</style></head><body><main><p>{{category}}</p><h1>{{headline}}</h1></main></body></html>"
  }
]
```

```bash
node render.js '{}'
```

Response:

```json
{
  "templates": [
    {
      "name": "blog-cover",
      "sizes": [
        { "name": "link-preview", "width": 1200, "height": 630 },
        { "name": "social-square", "width": 1080, "height": 1080 }
      ],
      "fields": [
        { "name": "headline", "type": "text", "max_chars": 60 },
        { "name": "category", "type": "text", "max_chars": 24 }
      ]
    }
  ]
}
```

### With a template

Renders one size to a PNG.

```bash
mkdir -p out
node render.js '{"template":"blog-cover","size":"link-preview","fields":{"headline":"Why your migration locks the table","category":"Postgres"},"output_path":"out/why-your-migration-locks-the-table-link-preview.png"}'
```

Response:

```json
{
  "file_path": "out/why-your-migration-locks-the-table-link-preview.png",
  "width": 1200,
  "height": 630,
  "bytes": 23817
}
```

A value over its `max_chars` returns an error and writes no file:

```json
{
  "error": "invalid_field",
  "detail": "headline is longer than 60 characters"
}
```
