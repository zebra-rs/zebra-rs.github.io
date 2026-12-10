/* VPP page — renders the post on zebra-rs as FD.io VPP's control plane
   (window.VPP_MD), which is docs/blog/zebra-rs-fdio-vpp.md of the zebra-rs
   repository. */
const { useState: useStateV, useEffect: useEffectV, useMemo: useMemoV, useRef: useRefV } = React;

/* What the post uses and book/md.js does not handle:
   - a list item wrapped over several lines (the continuation is indented);
   - "\|" for a literal pipe inside a table cell;
   - a table with an empty header row;
   - links to other posts and to book chapters, which are pages of this site;
   - ```mermaid blocks, which become diagrams. */
const VPP_PIPE = "\uE000";  // a private-use character, never in the post

/* Other posts of docs/blog/, by the page of this site that shows them. */
const VPP_POSTS = {
  "evpn-e-line-e-lan-e-tree": "evpn.html",
  "sonic-zebra-rs-step-by-step": "sonic.html",
};

function prepareVpp(md) {
  const isItem = s => /^\s*(?:[-*+]|\d+\.)\s+/.test(s);
  const out = [];
  let fenced = false, inItem = false;
  for (const line of md.replace(/\r\n?/g, "\n").split("\n")) {
    if (/^```/.test(line)) { fenced = !fenced; inItem = false; out.push(line); continue; }
    if (fenced) { out.push(line); continue; }
    if (isItem(line)) { inItem = true; out.push(line); continue; }
    if (inItem && /^\s+\S/.test(line)) { out[out.length - 1] += " " + line.trim(); continue; }
    inItem = false;
    out.push(/^\|/.test(line) ? line.replace(/\\\|/g, VPP_PIPE) : line);
  }
  return out.join("\n");
}

function renderVpp(md) {
  return mdToHtml(prepareVpp(md))
    .split(VPP_PIPE).join("|")
    // A table whose header cells are all empty is a list of pairs: no header.
    .replace(/<thead><tr>(?:<th><\/th>)+<\/tr><\/thead>/g, "")
    // md.js turns a link to a .md file into "#name"; a post is a page here.
    .replace(/href="#([\w-]+)"/g, (m, name) => VPP_POSTS[name] ? `href="${VPP_POSTS[name]}"` : m)
    // A book chapter named in code is a chapter of docs.html.
    .replace(/<code>(?:book\/src\/)?(ch-[\w-]+)\.md<\/code>/g, (m, id) => `<a href="docs.html#${id}">${m}</a>`)
    .replace(/<pre class="code" data-lang="mermaid"><code>([\s\S]*?)<\/code><\/pre>/g,
      (_, src) => `<figure class="vpp-fig"><pre class="vpp-diagram">${src}</pre></figure>`);
}

/* The width a figure has in the article column on a desktop. Diagrams are laid
   out for it, whatever the window is, so a narrow window scrolls a figure
   sideways instead of shrinking its text. */
const VPP_FIG_WIDTH = 840;
const VPP_MIN_SCALE = 0.75;

/* Draw the diagrams once mermaid.js is there. It loads async, so the text of
   the page does not wait for it; until then (or if it never loads) a figure
   shows the diagram's source. */
function drawVppDiagrams(root) {
  const width = svg => { const m = /viewBox="([^"]+)"/.exec(svg); return m ? +m[1].trim().split(/\s+/)[2] : 0; };
  const run = async () => {
    if (!window.mermaid || !root) return;
    window.mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict" });
    const sources = [...root.querySelectorAll("pre.vpp-diagram")];
    for (let i = 0; i < sources.length; i++) {
      const pre = sources[i], src = pre.textContent;
      try {
        let { svg } = await window.mermaid.render("vpp-diagram-" + i, src);
        // A left-to-right flowchart far wider than the column is drawn top to bottom.
        if (/^\s*flowchart\s+LR\b/.test(src) && width(svg) > 1.6 * VPP_FIG_WIDTH) {
          ({ svg } = await window.mermaid.render("vpp-diagram-" + i + "-tb", src.replace(/^(\s*flowchart\s+)LR\b/, "$1TB")));
        }
        pre.parentNode.innerHTML = svg;
        const el = root.querySelector("#vpp-diagram-" + i + ", #vpp-diagram-" + i + "-tb");
        if (el) el.style.minWidth = Math.round(width(svg) * VPP_MIN_SCALE) + "px";
      } catch (e) { /* leave the source in place */ }
    }
  };
  if (window.mermaid) { run(); return; }
  const script = document.getElementById("mermaid-js");
  if (script) script.addEventListener("load", run, { once: true });
}

function VppApp() {
  const [dark, setDark] = useStateV(() => localStorage.getItem("z.dark") !== null ? localStorage.getItem("z.dark") === "1" : false);
  const [accent] = useStateV(() => localStorage.getItem("z.accent") || "#e38829");
  const [mono] = useStateV(() => localStorage.getItem("z.mono") === "1");
  useEffectV(() => { document.documentElement.classList.toggle("dark", dark); localStorage.setItem("z.dark", dark ? "1" : "0"); }, [dark]);
  useEffectV(() => { document.documentElement.style.setProperty("--accent", accent); }, [accent]);
  const html = useMemoV(() => renderVpp(window.VPP_MD || ""), []);
  const article = useRefV(null);
  useEffectV(() => { drawVppDiagrams(article.current); }, [html]);
  return (
    <div data-screen-label="VPP" style={{ position: "relative", zIndex: 1 }}>
      <div className="grid-bg" />
      <Header mono={mono} dark={dark} onToggleTheme={() => setDark(d => !d)} />
      <main className="container" style={{ paddingTop: 48, paddingBottom: 40, maxWidth: 920 }}>
        <div className="docs-crumbs" style={{ marginBottom: 20 }}>
          <a href="index.html">zebra-rs</a><span className="sep">/</span><span style={{ color: "var(--fg)" }}>VPP</span>
        </div>
        <article ref={article} className="docs-main vpp-article" dangerouslySetInnerHTML={{ __html: html }} />
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<VppApp />);
