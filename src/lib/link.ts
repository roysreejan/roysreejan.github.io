/** External links and documents (PDFs) open in a new tab; in-page anchors, mailto: and tel: don't. */
export function newTabProps(href: string) {
  return href.startsWith("http") || href.toLowerCase().endsWith(".pdf")
    ? ({ target: "_blank", rel: "noreferrer" } as const)
    : {};
}
