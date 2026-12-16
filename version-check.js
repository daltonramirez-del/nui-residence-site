// (17 Dec) always the newest version: GitHub lets browsers keep the page for up to 10 minutes, so after an update
// a visitor could see the old site even after closing the tab. Ask for the current page; if it names a newer
// app file than the one running here, reload once (once per version, never a loop).
(function () { try {
  fetch(location.pathname.replace(/[^/]*$/, "") + "index.html?v=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.text() : ""; })
    .then(function (t) { var m = t.match(/assets\/index-[\w-]+\.js/); if (!m) return;
      var running = Array.prototype.map.call(document.scripts, function (x) { return x.src; }).join(" ");
      if (running.indexOf(m[0]) < 0 && sessionStorage.getItem("nui-reloaded") !== m[0]) { sessionStorage.setItem("nui-reloaded", m[0]); location.reload(); } })
    .catch(function () {});
} catch (e) {} })();
