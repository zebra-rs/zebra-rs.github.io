/* The "show isis topology" pane of the AI page (assets/view-d.jsx), on a
   page of its own so it has a URL: isis-topology.html. The drawing takes
   the height of the window. */

const { useState: useStateIT, useEffect: useEffectIT } = React;

function IsisTopologyApp() {
  const [dark, setDark] = useStateIT(() => localStorage.getItem("z.dark") !== null ? localStorage.getItem("z.dark") === "1" : false);
  const [accent] = useStateIT(() => localStorage.getItem("z.accent") || "#e38829");
  const [mono] = useStateIT(() => localStorage.getItem("z.mono") === "1");
  useEffectIT(() => { document.documentElement.classList.toggle("dark", dark); localStorage.setItem("z.dark", dark ? "1" : "0"); }, [dark]);
  useEffectIT(() => { document.documentElement.style.setProperty("--accent", accent); }, [accent]);

  return (
    <div data-screen-label="show isis topology" style={{ position: "relative", zIndex: 1 }}>
      <div className="grid-bg" />
      <Header mono={mono} dark={dark} onToggleTheme={() => setDark(d => !d)} />
      <main className="container" style={{ paddingTop: 32, paddingBottom: 40 }}>
        <div className="docs-crumbs" style={{ marginBottom: 20 }}>
          <a href="index.html">zebra-rs</a>
          <span className="sep">/</span>
          <a href="ai.html">ai</a>
          <span className="sep">/</span>
          <span style={{ color: "var(--fg)" }}>show isis topology</span>
        </div>
        <IsisFleetPanel height="max(480px, calc(100vh - 260px))" />
        <div style={{
          marginTop: 10, fontFamily: "var(--font-mono)", fontSize: 11,
          color: "var(--fg-muted)", textAlign: "center",
        }}>
          The <code>isis-flexalgo-ai</code> topology as the agent sees it — 11 nodes across US / EU / AP, IS-IS metric on every link. Drag a node to reposition it.
          {" "}From <a href="ai.html#isis-topology" style={{ color: "var(--accent)" }}>AI, Ontology and Networking</a>.
        </div>
      </main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<IsisTopologyApp />);
