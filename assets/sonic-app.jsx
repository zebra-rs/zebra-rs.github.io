/* SONiC page — renders the step-by-step guide (window.SONIC_MD), which is
   docs/blog/sonic-zebra-rs-step-by-step.md of the zebra-rs repository. */
const { useState: useStateS, useEffect: useEffectS, useMemo: useMemoS, useRef: useRefS } = React;

/* What the guide uses and book/md.js does not handle:
   - a list item wrapped over several lines (the continuation is indented);
   - "\|" for a literal pipe inside a table cell;
   - ```mermaid blocks, which become diagrams. */
const SONIC_PIPE = "";

function prepareSonic(md) {
  const isItem = s => /^\s*(?:[-*+]|\d+\.)\s+/.test(s);
  const out = [];
  let fenced = false, inItem = false;
  for (const line of md.replace(/\r\n?/g, "\n").split("\n")) {
    if (/^```/.test(line)) { fenced = !fenced; inItem = false; out.push(line); continue; }
    if (fenced) { out.push(line); continue; }
    if (isItem(line)) { inItem = true; out.push(line); continue; }
    if (inItem && /^\s+\S/.test(line)) { out[out.length - 1] += " " + line.trim(); continue; }
    inItem = false;
    out.push(/^\|/.test(line) ? line.replace(/\\\|/g, SONIC_PIPE) : line);
  }
  return out.join("\n");
}

function renderSonic(md) {
  return mdToHtml(prepareSonic(md))
    .split(SONIC_PIPE).join("|")
    .replace(/<pre class="code" data-lang="mermaid"><code>([\s\S]*?)<\/code><\/pre>/g,
      (_, src) => `<figure class="sonic-fig"><pre class="sonic-diagram">${src}</pre></figure>`);
}

/* The width a figure has in the article column on a desktop. Diagrams are laid
   out for it, whatever the window is, so a narrow window scrolls a figure
   sideways instead of shrinking its text. */
const SONIC_FIG_WIDTH = 840;
const SONIC_MIN_SCALE = 0.75;

/* Draw the diagrams once mermaid.js is there. It loads async, so the text of
   the page does not wait for it; until then (or if it never loads) a figure
   shows the diagram's source. */
function drawDiagrams(root) {
  const width = svg => { const m = /viewBox="([^"]+)"/.exec(svg); return m ? +m[1].trim().split(/\s+/)[2] : 0; };
  const run = async () => {
    if (!window.mermaid || !root) return;
    window.mermaid.initialize({
      startOnLoad: false, theme: "neutral", securityLevel: "strict",
      // Wrap message text, or one long message sets the distance between two participants.
      sequence: { wrap: true, width: 120, actorMargin: 20 },
    });
    const sources = [...root.querySelectorAll("pre.sonic-diagram")];
    for (let i = 0; i < sources.length; i++) {
      const pre = sources[i], src = pre.textContent;
      try {
        let { svg } = await window.mermaid.render("sonic-diagram-" + i, src);
        // A left-to-right flowchart far wider than the column is drawn top to bottom.
        if (/^\s*flowchart\s+LR\b/.test(src) && width(svg) > 1.6 * SONIC_FIG_WIDTH) {
          ({ svg } = await window.mermaid.render("sonic-diagram-" + i + "-tb", src.replace(/^(\s*flowchart\s+)LR\b/, "$1TB")));
        }
        pre.parentNode.innerHTML = svg;
        const el = root.querySelector("#sonic-diagram-" + i + ", #sonic-diagram-" + i + "-tb");
        if (el) el.style.minWidth = Math.round(width(svg) * SONIC_MIN_SCALE) + "px";
      } catch (e) { /* leave the source in place */ }
    }
  };
  if (window.mermaid) { run(); return; }
  const script = document.getElementById("mermaid-js");
  if (script) script.addEventListener("load", run, { once: true });
}

function SonicApp() {
  const [dark, setDark] = useStateS(() => localStorage.getItem("z.dark") !== null ? localStorage.getItem("z.dark") === "1" : false);
  const [accent] = useStateS(() => localStorage.getItem("z.accent") || "#e38829");
  const [mono] = useStateS(() => localStorage.getItem("z.mono") === "1");
  useEffectS(() => { document.documentElement.classList.toggle("dark", dark); localStorage.setItem("z.dark", dark ? "1" : "0"); }, [dark]);
  useEffectS(() => { document.documentElement.style.setProperty("--accent", accent); }, [accent]);
  const html = useMemoS(() => renderSonic(window.SONIC_MD || ""), []);
  const article = useRefS(null);
  useEffectS(() => { drawDiagrams(article.current); }, [html]);
  return (
    <div data-screen-label="SONiC" style={{ position: "relative", zIndex: 1 }}>
      <div className="grid-bg" />
      <Header mono={mono} dark={dark} onToggleTheme={() => setDark(d => !d)} />
      <main className="container" style={{ paddingTop: 48, paddingBottom: 40, maxWidth: 920 }}>
        <div className="docs-crumbs" style={{ marginBottom: 20 }}>
          <a href="index.html">zebra-rs</a><span className="sep">/</span><span style={{ color: "var(--fg)" }}>SONiC</span>
        </div>
        <article ref={article} className="docs-main sonic-article" dangerouslySetInnerHTML={{ __html: html }} />
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<SonicApp />);
