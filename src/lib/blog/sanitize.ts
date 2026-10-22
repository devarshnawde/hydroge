import sanitize from "sanitize-html";

/**
 * Allow-list sanitiser for article HTML. Runs on save and again on render.
 * Images are only allowed from the project's blog bucket.
 */
export function sanitizePostHtml(html: string, imagePrefix: string | null): string {
  return sanitize(html, {
    allowedTags: ["p", "br", "h2", "h3", "h4", "strong", "b", "em", "i", "u", "s", "a", "ul", "ol", "li", "blockquote", "code", "pre", "hr", "img"],
    allowedAttributes: { a: ["href", "target", "rel"], img: ["src", "alt", "title", "width", "height"] },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    allowedSchemesByTag: { img: ["https"] },
    allowProtocolRelative: false,
    transformTags: {
      h1: "h2",
      a: (tagName, attribs) => {
        const external = /^https?:\/\//i.test(attribs.href ?? "");
        return { tagName, attribs: { href: attribs.href ?? "", ...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {}) } };
      },
    },
    exclusiveFilter: (frame) => frame.tag === "img" && (!imagePrefix || !String(frame.attribs.src ?? "").startsWith(imagePrefix)),
  });
}
