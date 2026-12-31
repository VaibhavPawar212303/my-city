// LeetCode question list in the lesson sidebar: names and links only, loaded when the group is first opened.
const LC = (() => {
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const box = el("details", { id: "lc" });
  const head = el("summary", { textContent: "LeetCode list" });
  const search = el("input", { type: "search", placeholder: "Name or number", ariaLabel: "Search LeetCode questions" });
  const count = el("div", { className: "lc-count", textContent: "Loading…" });
  const list = el("div", { className: "lc-list" });
  const more = el("button", { type: "button", textContent: "Show more", hidden: true });
  box.append(head, search, count, list, more);

  const HERE = { 1: 32 }; // question number -> lesson that teaches it
  let all = null, shown = 0, found = [], loading = false;
  const page = () => {
    for (const q of found.slice(shown, shown + 50)) {
      const a = el("a", { href: q.link, target: "_blank", rel: "noopener", textContent: `${q.number}. ${q.name}${q.premium ? " 🔒" : ""}` });
      a.append(el("small", { className: q.difficulty, textContent: q.difficulty }));
      const lesson = HERE[q.number];
      if (lesson !== undefined) {
        a.querySelector("small").append(" · ▶ solve here");
        a.onclick = (e) => { e.preventDefault(); setLevel(lesson); };
      }
      list.append(a);
    }
    shown = Math.min(shown + 50, found.length);
    more.hidden = shown >= found.length;
  };
  const show = () => {
    const t = search.value.trim().toLowerCase();
    found = all.filter((q) => !t || String(q.number) === t || q.name.toLowerCase().includes(t));
    count.textContent = found.length === 1 ? "1 question" : `${found.length} questions`;
    list.replaceChildren();
    list.scrollTop = 0;
    shown = 0;
    page();
  };
  box.ontoggle = async () => {
    if (!box.open || all || loading) return;
    loading = true;
    try {
      const r = await fetch("/play/leetcode.json");
      if (!r.ok) throw new Error(r.status);
      all = await r.json();
      show();
    } catch {
      count.textContent = "Could not load the list. Close and open it to try again.";
    }
    loading = false;
  };
  search.oninput = () => all && show();
  more.onclick = page;
  return box;
})();
