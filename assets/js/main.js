(function () {
  "use strict";
  var stores = window.YAOYA_STORES || [];
  var areas = window.YAOYA_AREAS || [];
  var root = document.documentElement.getAttribute("data-root") || "./"; // サイトのルートへの相対パス
  var TBD = '<span class="tbd">【要確認】</span>';

  /* ---------- スマホメニュー ---------- */
  var menuBtn = document.querySelector(".menu-btn");
  var drawer = document.getElementById("drawer");
  if (menuBtn && drawer) {
    var setMenu = function (open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      drawer.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    drawer.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  /* ---------- 下部の応募バー：ヒーローを過ぎたら出し、応募セクションでは隠す ---------- */
  var bar = document.querySelector(".fixed-cta");
  var hero = document.querySelector("[data-hero]");
  var entry = document.getElementById("entry");
  if (bar && hero && "IntersectionObserver" in window) {
    var heroVisible = true, entryVisible = false;
    var update = function () { bar.classList.toggle("is-shown", !heroVisible && !entryVisible); };
    new IntersectionObserver(function (es) { heroVisible = es[0].isIntersecting; update(); }).observe(hero);
    if (entry) new IntersectionObserver(function (es) { entryVisible = es[0].isIntersecting; update(); }).observe(entry);
  }

  /* ---------- タブ ---------- */
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var btns = box.querySelectorAll('[role="tab"]');
    var select = function (btn) {
      btns.forEach(function (b) {
        var on = b === btn;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
      });
    };
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { select(b); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var next = btns[(i + d + btns.length) % btns.length];
        next.focus(); select(next);
      });
    });
  });

  /* ---------- 店舗カード ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function val(s, key) {
    var v = s[key];
    if (s.tbd && s.tbd[key]) return (v ? esc(v) + " " : "") + TBD;
    return v ? esc(v) : "";
  }
  function card(s) {
    var href = s.page ? root + "stores/" + s.page : null;
    var tag = href ? "a" : "article";
    var photo = s.photo
      ? '<img src="' + root + "assets/img/" + s.photo + '" alt="八百屋とごはん ' + esc(s.name) + 'の様子" loading="lazy" width="900" height="675">'
      : '<div class="store-card__placeholder">写真準備中<br>' + TBD + "</div>";
    var jobs = s.jobs.length
      ? s.jobs.map(function (j) { return "<span>" + esc(j) + "募集中</span>"; }).join("") + (s.tbd && s.tbd.jobs ? TBD : "")
      : '<span style="background:#eee;color:#666">現在募集はありません</span>';
    return "<" + tag + ' class="store-card"' + (href ? ' href="' + href + '"' : "") + ' data-area="' + s.area + '">' +
      '<div class="store-card__photo">' + photo + "</div>" +
      '<div class="store-card__body">' +
        '<p class="store-card__area">' + esc(s.areaLabel) + "</p>" +
        "<h3><small>八百屋とごはん</small>" + esc(s.name) + "</h3>" +
        "<dl><dt>住所</dt><dd>" + val(s, "address") + "</dd>" +
        "<dt>アクセス</dt><dd>" + val(s, "access") + "</dd>" +
        "<dt>営業時間</dt><dd>" + val(s, "hours") + "</dd></dl>" +
        (s.note ? '<p style="font-size:13px">' + esc(s.note) + "</p>" : "") +
        '<div class="store-card__jobs">' + jobs + "</div>" +
        (href ? '<span class="store-card__link">この店の求人を見る</span>' : '<span class="store-card__link store-card__link--none">店舗ページ準備中</span>') +
      "</div></" + tag + ">";
  }

  document.querySelectorAll("[data-store-list]").forEach(function (box) {
    var grid = box.querySelector(".store-grid");
    var filters = box.querySelector(".filters");
    var render = function (area) {
      var list = stores.filter(function (s) { return area === "all" || s.area === area; });
      grid.innerHTML = list.map(card).join("");
    };
    if (filters) {
      filters.innerHTML = areas.map(function (a, i) {
        return '<button type="button" data-area="' + a.id + '" aria-pressed="' + (i === 0) + '">' + esc(a.label) + "</button>";
      }).join("");
      filters.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        render(b.dataset.area);
      });
    }
    render("all");
  });

  /* ---------- 応募フォーム：希望店舗の選択肢と、店舗ページから来たときの初期選択 ---------- */
  var storeSelect = document.getElementById("f-store");
  if (storeSelect) {
    storeSelect.innerHTML = '<option value="">店舗を選んでください（未定でもOK）</option>' +
      stores.map(function (s) { return '<option value="' + s.slug + '">' + esc(s.areaLabel) + "｜" + esc(s.name) + "</option>"; }).join("") +
      '<option value="any">どの店舗でもよい</option>';
    var pre = new URLSearchParams(location.search).get("store") || storeSelect.dataset.default;
    if (pre) storeSelect.value = pre;
  }
})();
