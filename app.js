(() => {
  "use strict";

  const strings = {
    en: {
      skip: "Skip to content",
      preview: "Design preview",
      previewText: "Placeholder sources: all players currently play a public-domain sample video while the M@ Land videos await upload to Internet Archive.",
      videos: "Videos",
      navigation: "Main navigation",
      footerNav: "Footer navigation",
      appHouse: "App House",
      backHouse: "Back to App House",
      channel: "M@ Land on YouTube ↗",
      kicker: "The M@ Land video library",
      heroSecond: "Videos",
      lead: "Story songs, music videos, and short creative videos. Watch them here or download a copy to keep.",
      browse: "Browse all videos ↓",
      featured: "Featured videos",
      catalog: "Video library",
      search: "Search videos",
      searchPlaceholder: "Search videos…",
      filterLabel: "Filter videos",
      all: "All videos",
      music: "Music videos",
      musicOne: "Music video",
      other: "Other",
      shorts: "Shorts",
      shortOne: "Short",
      sort: "Sort videos",
      sortDefault: "Library order",
      newest: "Newest first",
      oldest: "Oldest first",
      az: "Title A–Z",
      emptyTitle: "No videos found",
      emptyText: "Try another search or choose a different filter.",
      reset: "Show all videos",
      backLibrary: "Back to video library",
      download: "Download video",
      downloadSample: "Download sample video",
      youtube: "Watch original on YouTube",
      placeholder: "Placeholder video",
      placeholderText: "This player is showing a public-domain sample, not the M@ Land video above. The actual video will appear here after it is uploaded to Internet Archive.",
      sampleCredit: "Sample: NASA Orion Resource Reel, Internet Archive",
      hosting: "Video hosted on Internet Archive",
      archive: "Open video file",
      more: "More videos",
      series: "More from this series",
      previous: "← Previous video",
      next: "Next video →",
      missingTitle: "Video not found",
      missingText: "This video isn't in the library. Choose another one from the catalog.",
      loadError: "The video library couldn't be loaded. Please refresh the page and try again.",
      playError: "The video couldn't be played. Try refreshing the page, or open the original on YouTube.",
      downloadError: "The download couldn't start. Open the video file to save it from your browser.",
      preparing: "Preparing download…"
    },
    ja: {
      skip: "コンテンツへ移動",
      preview: "Design preview（デザインプレビュー）",
      previewText: "M@ Landの動画はまだインターネットアーカイブにアップロードされていません。現在は仮の動画として、パブリックドメインのサンプル動画を再生します。",
      videos: "動画",
      navigation: "メインナビゲーション",
      footerNav: "フッターナビゲーション",
      appHouse: "App House",
      backHouse: "App Houseに戻る",
      channel: "YouTubeのM@ Land ↗",
      kicker: "M@ Landの動画ライブラリ",
      heroSecond: "動画ライブラリ",
      lead: "物語のある曲、ミュージックビデオ、短いクリエイティブ動画をお楽しみください。ここで視聴したり、ダウンロードして保存したりできます。",
      browse: "すべての動画を見る ↓",
      featured: "おすすめの動画",
      catalog: "動画ライブラリ",
      search: "動画を検索",
      searchPlaceholder: "動画を検索…",
      filterLabel: "動画の絞り込み",
      all: "すべての動画",
      music: "ミュージックビデオ",
      musicOne: "ミュージックビデオ",
      other: "その他",
      shorts: "ショート動画",
      shortOne: "ショート動画",
      sort: "並べ替え",
      sortDefault: "ライブラリ順",
      newest: "新しい順",
      oldest: "古い順",
      az: "タイトル順",
      emptyTitle: "動画が見つかりません",
      emptyText: "別のキーワードで検索するか、絞り込み条件を変更してください。",
      reset: "すべての動画を表示",
      backLibrary: "動画ライブラリに戻る",
      download: "動画をダウンロード",
      downloadSample: "サンプル動画をダウンロード",
      youtube: "YouTubeで元の動画を見る",
      placeholder: "仮の動画",
      placeholderText: "このプレーヤーでは、M@ Landの動画ではなくパブリックドメインのサンプル動画を再生します。実際の動画はインターネットアーカイブへのアップロード後に表示されます。",
      sampleCredit: "サンプル：NASA Orion Resource Reel（インターネットアーカイブ）",
      hosting: "インターネットアーカイブで公開中",
      archive: "動画ファイルを開く",
      more: "ほかの動画",
      series: "同じシリーズの動画",
      previous: "← 前の動画",
      next: "次の動画 →",
      missingTitle: "動画が見つかりません",
      missingText: "この動画はライブラリにありません。カタログから別の動画を選んでください。",
      loadError: "動画ライブラリを読み込めませんでした。ページを再読み込みしてもう一度お試しください。",
      playError: "動画を再生できませんでした。ページを再読み込みするか、YouTubeで元の動画をご覧ください。",
      downloadError: "ダウンロードを開始できませんでした。動画ファイルを開き、ブラウザーから保存してください。",
      preparing: "ダウンロードを準備中…"
    }
  };

  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  let lang = params.get("lang") === "ja" ? "ja" : "en";
  let data = null;
  let filter = ["all", "music", "other", "shorts"].includes(params.get("filter")) ? params.get("filter") : "all";
  let query = params.get("q") || "";
  let sort = ["default", "newest", "oldest", "title"].includes(params.get("sort")) ? params.get("sort") : "default";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const t = key => strings[lang][key] ?? strings.en[key] ?? key;

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function safeUrl(value) {
    if (!value) return "";
    try {
      const u = new URL(value, location.href);
      return ["https:", "http:"].includes(u.protocol) ? u.href : "";
    } catch {
      return "";
    }
  }

  function duration(seconds) {
    const s = Math.max(0, Math.round(Number(seconds) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = String(s % 60).padStart(2, "0");
    return h ? h + ":" + String(m).padStart(2, "0") + ":" + sec : m + ":" + sec;
  }

  function titleOf(v) {
    const title = lang === "ja" && v.titleJa ? v.titleJa : v.title;
    return title.replace(/\s*[-–]\s*OFFICIAL MUSIC VIDEO!?/i, "").replace(/\s+#shorts$/i, "").trim();
  }

  function categoryOf(v) {
    return v.format === "short" ? t("shortOne") : v.category === "music" ? t("musicOne") : t("other");
  }

  function dateOf(v) {
    if (!v.published) return "";
    const d = new Date(v.published + "T00:00:00");
    if (Number.isNaN(d.getTime())) return "";
    return new Intl.DateTimeFormat(lang === "ja" ? "ja-JP" : "en-US", {year:"numeric", month:"short", day:"numeric"}).format(d);
  }

  function catalogUrl(hash = "") {
    const p = new URLSearchParams();
    if (query) p.set("q", query);
    if (filter !== "all") p.set("filter", filter);
    if (sort !== "default") p.set("sort", sort);
    if (lang === "ja") p.set("lang", "ja");
    const qs = p.toString();
    return "index.html" + (qs ? "?" + qs : "") + hash;
  }

  let returnState = new URLSearchParams();
  if (page === "watch") {
    try { returnState = new URLSearchParams(sessionStorage.getItem("mat-land-catalog") || ""); } catch {}
  }

  function saveCatalog() {
    const p = new URLSearchParams();
    if (query) p.set("q", query);
    if (filter !== "all") p.set("filter", filter);
    if (sort !== "default") p.set("sort", sort);
    try { sessionStorage.setItem("mat-land-catalog", p.toString()); } catch {}
  }

  function watchUrl(v) {
    const p = new URLSearchParams({v: v.id});
    if (lang === "ja") p.set("lang", "ja");
    return "watch.html?" + p.toString();
  }

  function syncUrl() {
    if (page === "home") {
      saveCatalog();
      history.replaceState(null, "", catalogUrl(location.hash));
    } else {
      const p = new URLSearchParams(location.search);
      if (lang === "ja") p.set("lang", "ja"); else p.delete("lang");
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : "") + location.hash);
    }
  }

  function imageFor(v, eager = false) {
    const img = el("img");
    img.src = safeUrl(v.thumbnail);
    img.alt = "";
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    img.width = 480;
    img.height = 360;
    img.addEventListener("error", () => { img.hidden = true; });
    return img;
  }

  function card(v, index = 0) {
    const a = el("a", "card");
    a.href = watchUrl(v);
    const thumb = el("div", "thumb");
    thumb.append(imageFor(v, page === "home" && index < 4));
    const play = el("span", "play", "▶");
    play.setAttribute("aria-hidden", "true");
    thumb.append(play);
    if (v.durationSeconds) thumb.append(el("span", "duration", duration(v.durationSeconds)));
    const body = el("div", "card-body");
    const meta = el("div", "card-meta");
    meta.append(el("span", "badge " + (v.category === "music" && v.format !== "short" ? "badge-music" : "badge-other"), categoryOf(v)));
    if (v.published) meta.append(el("span", "date", dateOf(v)));
    const h = el("h3", "", titleOf(v));
    body.append(meta, h);
    a.append(thumb, body);
    return a;
  }

  function matchesFilter(v, f) {
    if (f === "all") return true;
    if (f === "shorts") return v.format === "short";
    if (f === "music") return v.category === "music";
    if (f === "other") return v.category !== "music";
    return true;
  }

  function normalize(s) {
    return String(s || "").normalize("NFKC").toLocaleLowerCase();
  }

  function renderCatalog() {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    let list = data.videos.filter(v => {
      const haystack = normalize([v.title, v.titleJa, v.series, v.description, v.descriptionJa, ...(v.tags || [])].join(" "));
      return matchesFilter(v, filter) && terms.every(term => haystack.includes(term));
    });
    if (sort === "newest" || sort === "oldest") {
      list.sort((a, b) => {
        if (!a.published) return b.published ? 1 : 0;
        if (!b.published) return -1;
        return sort === "newest" ? b.published.localeCompare(a.published) : a.published.localeCompare(b.published);
      });
    } else if (sort === "title") {
      list.sort((a, b) => titleOf(a).localeCompare(titleOf(b), lang === "ja" ? "ja" : "en"));
    }
    $$("[data-filter]").forEach(b => {
      const active = b.dataset.filter === filter;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
      $(".filter-count", b).textContent = String(data.videos.filter(v => matchesFilter(v, b.dataset.filter)).length);
    });
    $("#count").textContent = lang === "ja"
      ? data.videos.length + "本中 " + list.length + "本を表示"
      : "Showing " + list.length + " of " + data.videos.length + " videos";
    $("#grid").replaceChildren(...list.map(card));
    $("#empty").hidden = list.length !== 0;
  }

  function renderHome() {
    const featured = (data.featured || []).map(id => data.videos.find(v => v.id === id)).filter(Boolean).slice(0, 3);
    const chosen = featured.length ? featured : data.videos.slice(0, 3);
    $("#collage").replaceChildren(...chosen.map((v, i) => {
      const a = el("a", "collage-item collage-" + (i + 1));
      a.href = watchUrl(v);
      const frame = el("div", "collage-frame");
      frame.append(imageFor(v, true));
      const p = el("span", "collage-play", "▶");
      p.setAttribute("aria-hidden", "true");
      frame.append(p);
      a.append(frame, el("span", "collage-title", titleOf(v).replace(/\s*[-–]\s*OFFICIAL MUSIC VIDEO!?/i, "")));
      return a;
    }));
    renderCatalog();
  }

  function filename(v) {
    const slug = v.title.normalize("NFKD").replace(/[^\x00-\x7F]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase().slice(0, 90) || "mat-land-video";
    return (v.source?.status === "placeholder" ? "sample-" : "") + slug + ".mp4";
  }

  async function downloadVideo(v, button, status) {
    const url = safeUrl(v.source?.url);
    if (!url || button.dataset.busy === "true") return;
    button.setAttribute("aria-disabled", "true");
    button.dataset.busy = "true";
    status.replaceChildren(document.createTextNode(t("preparing")));
    try {
      let fetchUrl = url;
      const parsed = new URL(url);
      if (parsed.hostname === "archive.org" && parsed.pathname.startsWith("/download/")) {
        parsed.pathname = parsed.pathname.replace("/download/", "/cors/");
        fetchUrl = parsed.href;
      }
      const response = await fetch(fetchUrl);
      if (!response.ok) throw new Error("Download failed");
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = el("a");
      a.href = objectUrl;
      a.download = filename(v);
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
      status.replaceChildren();
    } catch {
      const message = document.createTextNode(t("downloadError") + " ");
      const link = el("a", "", t("archive"));
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      status.replaceChildren(message, link);
    } finally {
      button.removeAttribute("aria-disabled");
      delete button.dataset.busy;
    }
  }

  function renderWatch() {
    const root = $("#watch");
    const id = new URLSearchParams(location.search).get("v");
    const index = data.videos.findIndex(v => v.id === id);
    const v = data.videos[index];

    const backParams = new URLSearchParams(returnState.toString());
    if (lang === "ja") backParams.set("lang", "ja");
    $("#back").href = "index.html" + (backParams.toString() ? "?" + backParams : "") + "#catalog";

    if (!v) {
      const box = el("section", "empty");
      const link = el("a", "button primary", t("reset"));
      link.href = "index.html" + (lang === "ja" ? "?lang=ja" : "") + "#catalog";
      box.append(el("h1", "", t("missingTitle")), el("p", "", t("missingText")), link);
      root.replaceChildren(box);
      return;
    }

    const existing = $("#player");
    let player = existing;
    if (!player) {
      player = el("video");
      player.id = "player";
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";
      if (v.thumbnail && v.orientation !== "vertical" && /^https:\/\/i\.ytimg\.com\/vi\//.test(v.thumbnail)) {
        const cover = new Image();
        cover.crossOrigin = "anonymous";
        cover.onload = () => {
          if (cover.naturalWidth !== 480 || cover.naturalHeight !== 360) return;
          try {
            const canvas = document.createElement("canvas");
            canvas.width = 480;
            canvas.height = 270;
            canvas.getContext("2d").drawImage(cover, 0, 45, 480, 270, 0, 0, 480, 270);
            player.poster = canvas.toDataURL("image/jpeg", .92);
          } catch {}
        };
        cover.src = safeUrl(v.thumbnail);
      }
      if (v.thumbnail) player.poster = safeUrl(v.thumbnail);
      if (v.source?.url) player.src = safeUrl(v.source.url);
    }
    player.setAttribute("aria-label", titleOf(v));

    const stage = el("div", "player-frame" + (v.orientation === "vertical" ? " vertical" : ""));
    stage.append(player);

    const details = el("section", "watch-details");
    const meta = el("div", "card-meta");
    meta.append(el("span", "badge " + (v.category === "music" && v.format !== "short" ? "badge-music" : "badge-other"), categoryOf(v)));
    if (v.durationSeconds) meta.append(el("span", "date", duration(v.durationSeconds)));
    if (v.published) meta.append(el("span", "date", dateOf(v)));
    details.append(meta, el("h1", "watch-title", titleOf(v)));

    const description = lang === "ja" && v.descriptionJa ? v.descriptionJa : v.description;
    if (description) details.append(el("p", "description", description));

    const isPlaceholder = v.source?.status === "placeholder";
    if (isPlaceholder) {
      const note = el("div", "source-note");
      note.append(el("strong", "", t("placeholder")), el("p", "", t("placeholderText")));
      if (data.sample?.url) {
        const credit = el("a", "", t("sampleCredit"));
        credit.href = safeUrl(data.sample.url);
        credit.target = "_blank";
        credit.rel = "noopener";
        note.append(credit);
      }
      details.append(note);
    } else {
      details.append(el("p", "hosting", t("hosting")));
    }

    const actions = el("div", "watch-actions");
    const status = el("p", "download-status");
    status.setAttribute("role", "status");
    const download = el("a", "button primary");
    download.id = "download";
    download.href = safeUrl(v.source?.url);
    download.setAttribute("download", filename(v));
    download.textContent = "↓ " + (isPlaceholder ? t("downloadSample") : t("download"));
    download.addEventListener("click", event => {
      const url = safeUrl(v.source?.url);
      if (!url) { event.preventDefault(); return; }
      // Cross-origin download attributes are ignored by browsers.
      // Fetching the file allows a correctly named download.
      if (new URL(url).origin !== location.origin) {
        event.preventDefault();
        downloadVideo(v, download, status);
      }
    });
    const youtube = el("a", "button secondary", t("youtube") + " ↗");
    youtube.id = "youtube";
    youtube.href = safeUrl(v.youtubeUrl);
    youtube.target = "_blank";
    youtube.rel = "noopener";
    actions.append(download, youtube);
    details.append(actions, status);

    const error = el("p", "play-error", t("playError"));
    error.hidden = !player.error;
    error.setAttribute("role", "alert");
    player.onerror = () => {
      const currentError = $(".play-error");
      if (currentError) currentError.hidden = false;
    };
    

    const main = el("article", "watch-main");
    main.append(stage, error, details);

    const series = v.series ? data.videos.filter(x => x.series === v.series && x.id !== v.id) : [];
    const related = [...series];
    for (let step = 1; step < data.videos.length && related.length < 3; step++) {
      const candidate = data.videos[(index + step) % data.videos.length];
      if (!related.some(x => x.id === candidate.id)) related.push(candidate);
    }

    const pager = el("nav", "pager");
    pager.setAttribute("aria-label", t("more"));
    if (index > 0) {
      const a = el("a", "button secondary", t("previous"));
      a.href = watchUrl(data.videos[index - 1]);
      pager.append(a);
    } else pager.append(el("span"));
    if (index < data.videos.length - 1) {
      const a = el("a", "button secondary", t("next"));
      a.href = watchUrl(data.videos[index + 1]);
      pager.append(a);
    }

    const section = el("section", "related");
    section.append(el("h2", "", series.length ? t("series") : t("more")));
    const grid = el("div", "grid related-grid");
    grid.append(...related.slice(0, 3).map((x, i) => card(x, i)));
    section.append(grid);

    root.replaceChildren(main, pager, section);
    document.title = titleOf(v) + " | M@ Land Videos";
  }

  function translate() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(n => n.textContent = t(n.dataset.i18n));
    $$("[data-i18n-aria]").forEach(n => n.setAttribute("aria-label", t(n.dataset.i18nAria)));
    $$("[data-i18n-placeholder]").forEach(n => n.placeholder = t(n.dataset.i18nPlaceholder));
    $$("[data-lang]").forEach(b => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    $$("[data-link=home]").forEach(a => a.href = "index.html" + (lang === "ja" ? "?lang=ja" : ""));
    if (page === "home") document.title = lang === "ja" ? "M@ Land 動画" : "M@ Land Videos";
  }

  $$("[data-lang]").forEach(b => b.addEventListener("click", () => {
    const scrollPosition = window.scrollY;
    lang = b.dataset.lang;
    translate();
    if (data) {
      if (page === "home") renderHome(); else renderWatch();
    }
    syncUrl();
    window.scrollTo({top:scrollPosition,behavior:"instant"});
  }));

  async function init() {
    translate();
    try {
      const response = await fetch("videos.json", {cache:"no-cache"});
      if (!response.ok) throw new Error("Catalog unavailable");
      data = await response.json();
      if (!Array.isArray(data.videos)) throw new Error("Invalid catalog");
    } catch {
      const box = el("div", "empty", t("loadError"));
      $("#main").replaceChildren(box);
      return;
    }
    $("#preview-banner").hidden = data.preview === false;
    if (data.preview === false) {
      const robots = $('meta[name="robots"]');
      if (robots) robots.remove();
    }

    if (page === "home") {
      const search = $("#search");
      search.value = query;
      $("#sort").value = sort;
      search.addEventListener("input", event => {
        query = event.target.isComposing ? query : event.target.value;
        if (!event.target.isComposing) { renderCatalog(); syncUrl(); }
      });
      search.addEventListener("compositionend", event => {
        query = event.target.value;
        renderCatalog();
        syncUrl();
      });
      $$("[data-filter]").forEach(b => b.addEventListener("click", () => {
        filter = b.dataset.filter;
        renderCatalog();
        syncUrl();
      }));
      $("#sort").addEventListener("change", e => {
        sort = e.target.value;
        renderCatalog();
        syncUrl();
      });
      $("#reset").addEventListener("click", () => {
        query = ""; filter = "all";
        search.value = "";
        renderCatalog(); syncUrl();
        search.focus();
      });
      saveCatalog();
      renderHome();
    } else {
      renderWatch();
    }
    translate();
  }

  init();
})();
