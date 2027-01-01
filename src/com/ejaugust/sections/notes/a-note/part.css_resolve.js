return /* css */`

#ejaugust_com #note-subtitle:empty {
 display: none;
}

body.modern #ejaugust_com #note-credit {
 color: var(--fg-mode-er);
 font-weight: 400;
 display: flex;
 flex-flow: row nowrap;
}

body.modern #ejaugust_com #note-credit>img {
 height: calc(4 * var(--spacing));
 width: calc(4 * var(--spacing));
 margin-right: var(--spacing);
}

body.modern #ejaugust_com #note-credit>span>* {
 line-height: calc(2 * var(--spacing));
}

body.modern #ejaugust_com #notebook-section :is(h2, h3:not(#note-subtitle), h4, h5, h6) {
 padding-top: calc(2.5 * var(--spacing));
}

body.modern #ejaugust_com #notebook-section>h2 {
 padding-top: calc(1.5 * var(--spacing));
 box-shadow: 0 -1px 0 0 var(--bg-un-mode);
}

body.modern #ejaugust_com #notebook-section>*:has(+ h2) {
 padding-bottom: calc(1.5 * var(--spacing));
}

body.modern #ejaugust_com #notebook-section :is(ol, ul) {
 padding-right: calc(3.5 * var(--spacing));
 padding-left: calc(3.5 * var(--spacing));
}

body.modern #ejaugust_com #notebook-section :is(pre, code) {
 --edge-color: #ffffff0f !important;
 --paper-color: var(--light-bg);
 --text-color: var(--light-accent);
 color: var(--text-color);
 border-radius: var(--radius);
 font-family: var(--system-ui-mono);
 line-height: inherit;
 position: relative;
 overflow: hidden;
}

body.modern #ejaugust_com #notebook-section pre {
 white-space: pre-wrap;
 word-break: break-all;
 margin: calc(var(--spacing) / 2 + 2px);
 padding: calc(var(--spacing) - 2px);
 padding-left: calc(2 * var(--spacing) - 2px);
 box-shadow:
  1px 1px 2px -1px #0005,
  0 0 8px 3px #0001,
  inset 0 0 var(--spacing) var(--spacing) var(--edge-color),
  calc(var(--spacing) / -4) 0 var(--text-color);
}

body.modern #ejaugust_com #notebook-section code {
 padding-left: calc(var(--spacing) / 2);
 padding-right: calc(var(--spacing) / 2);
 display: inline-block;
 vertical-align: middle;
}

body.modern #ejaugust_com #notebook-section :is(pre, code)::before {
 background: var(--paper-color);
}

body.modern #ejaugust_com #notebook-section :is(pre, code)::after {
 z-index: 0;
 filter: invert(1);
}

body.modern.light #ejaugust_com #notebook-section :is(pre, code)::after {
 filter: contrast(0.1) sepia(1) hue-rotate(188deg) saturate(10) brightness(0.5);
}

body.modern.dark #ejaugust_com #notebook-section :is(pre, code) {
 --edge-color: #ffffff03 !important;
 --paper-color: var(--light-accent);
 --text-color: var(--light-bg);
}

body.nostalgic #ejaugust_com #note-credit img {
 display: none;
}

body.nostalgic #ejaugust_com #notebook-section pre {
 white-space: pre-wrap;
 word-break: break-all;
}

` + (thisNote["note.css"] ?? "")