#!/usr/bin/env node
/**
 * Patches the postcss bundled inside next/node_modules to fix:
 * GHSA-qx2v-qp2m-jg93 - PostCSS XSS via Unescaped </style> in CSS Stringify Output
 */
const fs = require('fs')
const path = require('path')

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  'next',
  'node_modules',
  'postcss',
  'lib',
  'stringifier.js'
)

if (!fs.existsSync(target)) {
  console.log('patch-postcss: target not found, skipping.')
  process.exit(0)
}

let src = fs.readFileSync(target, 'utf8')

if (src.includes('escapeHTMLInCSS')) {
  console.log('patch-postcss: already patched, skipping.')
  process.exit(0)
}

const injection = `
// Escapes sequences that could break out of an HTML <style> context.
// Uses CSS unicode escaping (\\3c = '<') which is valid CSS and parsed
// correctly by all compliant CSS consumers.
// Fix for GHSA-qx2v-qp2m-jg93
const STYLE_TAG = /(<)(\\/? style\\b)/gi
const COMMENT_OPEN = /(<)(!--)/g

function escapeHTMLInCSS(str) {
  if (typeof str !== 'string') return str
  if (!str.includes('<')) return str
  return str.replace(STYLE_TAG, '\\\\3c $2').replace(COMMENT_OPEN, '\\\\3c $2')
}

`

src = src.replace("'use strict'\n\nconst DEFAULT_RAW", "'use strict'\n" + injection + 'const DEFAULT_RAW')

const replacements = [
  ["this.builder(name + params + end, node)", "this.builder(escapeHTMLInCSS(name + params + end), node)"],
  ["this.builder(start + between + '{', node, 'start')", "this.builder(escapeHTMLInCSS(start + between) + '{', node, 'start')"],
  ["if (after) this.builder(after)\n    this.builder('}', node, 'end')", "if (after) this.builder(escapeHTMLInCSS(after))\n    this.builder('}', node, 'end')"],
  ["if (before) this.builder(before)\n      this.stringify", "if (before) this.builder(escapeHTMLInCSS(before))\n      this.stringify"],
  ["if (node.raws.after) this.builder(node.raws.after)", "if (node.raws.after) this.builder(escapeHTMLInCSS(node.raws.after))"],
  ["this.builder(node.raws.ownSemicolon, node, 'end')", "this.builder(escapeHTMLInCSS(node.raws.ownSemicolon), node, 'end')"],
]

for (const [from, to] of replacements) {
  src = src.replace(from, to)
}

fs.writeFileSync(target, src, 'utf8')
console.log('patch-postcss: successfully patched next/node_modules/postcss/lib/stringifier.js')
