// Added by YueXia-DeLiSha (St Freya): footer-extends helper
"use strict";

const DIMENSION_PATTERN = /^(?:\d+(?:\.\d+)?|\.\d+)\s*(?:px|rem|em|%|vw|vh|vmin|vmax|pt|ch|ex)?$/i;
const NUMBER_PATTERN = /^(?:\d+(?:\.\d+)?|\.\d+)$/;
const EXTERNAL_URL_PATTERN = /^(?:https?:)?\/\//i;

function normalizeText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

function normalizeDimension(value) {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? `${value}px` : "";
  }

  const text = normalizeText(value).replace(/\s+/g, "");
  if (!text) return "";
  if (text.toLowerCase() === "auto") return "auto";
  if (!DIMENSION_PATTERN.test(text)) return "";
  return NUMBER_PATTERN.test(text) ? `${text}px` : text;
}

function buildImageStyle(width, height) {
  if (width && height) return `width:${width};height:${height};`;
  if (width) return `width:${width};height:auto;`;
  if (height) return `width:auto;height:${height};`;
  return "";
}

function normalizeFooterExtends(list) {
  const groups = { left: [], right: [] };
  if (!Array.isArray(list)) return groups;

  list.forEach((raw) => {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return;

    const name = normalizeText(raw.name);
    const image = normalizeText(raw.image);
    if (!name && !image) return;

    const direction = normalizeText(raw.direction).toLowerCase() === "right" ? "right" : "left";
    const url = normalizeText(raw.url);
    const alt = normalizeText(raw.alt) || name;
    const rel = normalizeText(raw.rel);
    const width = normalizeDimension(raw.width);
    const height = normalizeDimension(raw.height);
    const external = EXTERNAL_URL_PATTERN.test(url);

    groups[direction].push({
      name,
      image,
      url,
      alt,
      rel: rel || (external ? "noopener noreferrer" : ""),
      direction,
      width,
      height,
      external,
      style: buildImageStyle(width, height),
    });
  });

  return groups;
}

hexo.extend.helper.register("footer_extends", function () {
  const config = hexo.theme.config || {};
  const footer = config.footer || {};
  const primary = config["footer-extends"];
  const list = Array.isArray(primary) ? primary : footer.extends;

  return normalizeFooterExtends(list);
});

module.exports = {
  normalizeText,
  normalizeDimension,
  normalizeFooterExtends,
};
