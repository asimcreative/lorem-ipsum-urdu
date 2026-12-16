// HTML output: escaping, tag checks and wrapping blocks in elements.

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapes text for use inside HTML elements and attribute values. */
export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);
}

const TAG_NAME = /^[a-z][a-z0-9-]*$/i;

export function checkTag(tag, optionName) {
  if (typeof tag !== 'string' || !TAG_NAME.test(tag)) {
    throw new TypeError(`lorem-ipsum-urdu: "${optionName}" must be a plain tag name such as "p", got ${JSON.stringify(tag)}`);
  }
  return tag.toLowerCase();
}

/** The lang and dir attributes for a script, as an HTML attribute string. */
export function langAttributes(roman) {
  return roman ? ' lang="ur-Latn" dir="ltr"' : ' lang="ur" dir="rtl"';
}

/**
 * Wraps each block in `<tag>`. List items (`li`) also get a `<ul>` or `<ol>`
 * around them. With `attributes`, the outer elements carry lang and dir.
 */
export function wrapBlocks(blocks, { tag, listTag, roman, attributes }) {
  const attrs = attributes ? langAttributes(roman) : '';
  if (tag === 'li') {
    const items = blocks.map((b) => `  <li>${escapeHtml(b)}</li>`).join('\n');
    return `<${listTag}${attrs}>\n${items}\n</${listTag}>`;
  }
  return blocks.map((b) => `<${tag}${attrs}>${escapeHtml(b)}</${tag}>`).join('\n');
}
