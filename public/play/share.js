// Share a question by link (/play?q=33&lang=c). Someone who arrives by a shared link can write and run
// the code, but needs an account before a correct answer is recorded.
// shortcut: the gate is in the browser only (stars live in localStorage); move it to the server if answers ever do.
(() => {
  const DRAFT = "cl_draft";
  const params = new URLSearchParams(location.search);
  const q = Number(params.get("q"));
  const shared = Number.isInteger(q) && q >= 1 && q <= LEVELS.length;

  const btn = Object.assign(document.createElement("button"), { type: "button", id: "share", textContent: "🔗 Share" });
  btn.onclick = async () => {
    const link = `${location.origin}/play?q=${LV + 1}&lang=${LANG}`;
    try {
      await navigator.clipboard.writeText(link);
      btn.textContent = "Link copied";
      setTimeout(() => (btn.textContent = "🔗 Share"), 2000);
    } catch {
      $("msg").innerHTML = '<div class="msg ok"><b>Copy this link</b><br><input readonly style="width:100%" aria-label="Question link"></div>';
      $("msg").querySelector("input").value = link;
      $("msg").querySelector("input").select();
    }
  };
  $("state").before(btn);
  if (!shared) return;

  let signed = false;
  import("/play/cloud.js").then((m) => m.signedIn()).then((yes) => (signed = yes)).catch((e) => console.warn("[share]", e));

  // app3.js asks this before it records a correct answer
  window.GATE = () => {
    if (signed) {
      localStorage.removeItem(DRAFT);
      return false;
    }
    localStorage.setItem(DRAFT, JSON.stringify({ level: LV, lang: LANG, code: $("ed").value }));
    const back = encodeURIComponent(`/play?q=${LV + 1}&lang=${LANG}`);
    $("mbox").innerHTML = `<div class="win"><b>Your answer is correct!</b><div class="learn">Create an account or sign in to submit it. Your code is kept.</div>
      <div class="row"><button id="stay">Not now</button><a href="/sign-in?redirect_url=${back}" target="_top">Sign in</a><a class="go" href="/sign-up?redirect_url=${back}" target="_top">Create account</a></div></div>`;
    $("modal").style.display = "grid";
    $("stay").onclick = closeModal;
    return true;
  };

  setLevel(q - 1);
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT));
    if (d && d.level === LV && d.lang === LANG) setCode(d.code);
  } catch {}
})();
