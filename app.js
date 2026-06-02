const chapters = window.REVIEW_CHAPTERS;

const state = {
  part: "all",
  chapterId: 1,
  page: 1,
  tab: "cn",
  search: ""
};

const els = {
  chapterList: document.querySelector("#chapterList"),
  chapterMeta: document.querySelector("#chapterMeta"),
  chapterTitle: document.querySelector("#chapterTitle"),
  pageInput: document.querySelector("#pageInput"),
  pageTotal: document.querySelector("#pageTotal"),
  slideImage: document.querySelector("#slideImage"),
  pdfLink: document.querySelector("#pdfLink"),
  chinesePage: document.querySelector("#chinesePage"),
  searchInput: document.querySelector("#searchInput"),
  prevPage: document.querySelector("#prevPage"),
  nextPage: document.querySelector("#nextPage")
};

function currentChapter() {
  return chapters.find((chapter) => chapter.id === state.chapterId) || chapters[0];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function matchesSearch(chapter) {
  if (state.part !== "all" && chapter.part !== state.part) return false;
  const query = state.search.trim().toLowerCase();
  if (!query) return true;
  const haystack = [
    chapter.title,
    chapter.zhTitle,
    ...chapter.focus,
    ...chapter.english,
    ...chapter.terms.flat(),
    ...chapter.quiz
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

function renderChapterList() {
  const visible = chapters.filter(matchesSearch);
  if (!visible.length) {
    els.chapterList.innerHTML = '<p class="empty">没有匹配的章节</p>';
    return;
  }

  els.chapterList.innerHTML = visible
    .map((chapter) => `
      <button class="chapter-item ${chapter.id === state.chapterId ? "active" : ""}" data-id="${chapter.id}" type="button">
        <span class="chapter-number">Unit ${chapter.id} · Part ${chapter.part}</span>
        <span class="chapter-name">${escapeHtml(chapter.zhTitle)}</span>
        <span class="chapter-pages">${escapeHtml(chapter.title)} · ${chapter.pages} pages</span>
      </button>
    `)
    .join("");
}

function parseRange(range) {
  const [start, end] = range.split("-").map((value) => Number(value));
  return [start, end || start];
}

function currentRangeNote(chapter) {
  return chapter.ranges.find(([range]) => {
    const [start, end] = parseRange(range);
    return state.page >= start && state.page <= end;
  }) || chapter.ranges[0];
}

function isCodeLike(line) {
  return /←|->|=>|=|≤|≥|<|>|\(|\)|;|if\b|else\b|then\b|begin\b|end\b|LOCK|SELECT|FROM|WHERE|GROUP BY|HAVING|ORDER BY/i.test(line);
}

function isTinyLine(line) {
  return line.length <= 3 || /^\d+$/.test(line);
}

function tidyTranslationLines(lines) {
  const clean = lines
    .map((line) => line.replace(/^[-•·]\s*/, "").trim())
    .filter((line) => line && !isTinyLine(line));

  const title = clean[0] || "";
  const body = [];
  const code = [];
  const notes = [];

  clean.slice(1).forEach((line) => {
    if (isCodeLike(line)) {
      code.push(line);
    } else if (line.length < 14 && body.length > 4) {
      notes.push(line);
    } else {
      body.push(line);
    }
  });

  return { title, body, code, notes };
}

function renderBulletList(items, className = "") {
  if (!items.length) return "";
  return `<ul class="${className}">${items.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`;
}

function renderChinesePage() {
  const chapter = currentChapter();
  const translation = window.PAGE_TRANSLATIONS?.[`${chapter.id}-${state.page}`];
  const zhLines = translation?.zh
    ? translation.zh.split("\n").map((line) => line.trim()).filter(Boolean)
    : [];
  const enLines = translation?.en
    ? translation.en.split("\n").map((line) => line.trim()).filter(Boolean)
    : [];
  const organized = tidyTranslationLines(zhLines);

  els.chinesePage.innerHTML = `
    <article class="cn-slide">
      <header class="cn-slide-head">
        <h3>${escapeHtml(organized.title || chapter.zhTitle)}</h3>
        <p class="subline">Unit ${chapter.id} · 第 ${state.page} / ${chapter.pages} 页 · ${escapeHtml(chapter.title)}</p>
      </header>

      <section class="slide-section">
        <h4>英文原文摘录</h4>
        ${
          enLines.length
            ? `<ul class="translation-lines small-lines">${enLines.slice(0, 10).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>`
            : "<p>这一页暂未生成英文 OCR。</p>"
        }
      </section>

      <section class="slide-section">
        <h4>中文译文要点</h4>
        ${
          zhLines.length
            ? renderBulletList(organized.body, "translation-lines organized-lines")
            : "<p>这一页翻译还在生成中。请稍等后刷新页面，或先查看左侧英文原页。</p>"
        }
      </section>

      ${
        organized.code.length
          ? `<section class="slide-section">
              <h4>公式 / 代码 / 条件</h4>
              <pre class="code-translation">${organized.code.map(escapeHtml).join("\n")}</pre>
            </section>`
          : ""
      }

      ${
        organized.notes.length
          ? `<section class="slide-section compact-section">
              <h4>补充</h4>
              ${renderBulletList(organized.notes, "translation-lines compact-lines")}
            </section>`
          : ""
      }

      <footer class="slide-footer">
        <span class="slide-badge">逐页翻译</span>
        <span>${translation ? "已生成" : "生成中"} · English slide page ${state.page}</span>
      </footer>
    </article>
  `;
}

function updatePdf() {
  const chapter = currentChapter();
  const encodedFile = encodeURIComponent(chapter.file).replaceAll("%2F", "/");
  const unit = String(chapter.id).padStart(2, "0");
  const page = String(state.page).padStart(3, "0");
  els.slideImage.src = `slides/unit-${unit}/page-${page}.jpg`;
  els.slideImage.alt = `${chapter.title} page ${state.page}`;
  els.pdfLink.href = `assets/${encodedFile}#page=${state.page}&view=FitH`;
}

function renderActiveChapter() {
  const chapter = currentChapter();
  state.page = Math.min(Math.max(state.page, 1), chapter.pages);
  els.chapterMeta.textContent = `Unit ${chapter.id} · Part ${chapter.part} · ${chapter.pages} pages`;
  els.chapterTitle.textContent = `${chapter.zhTitle} / ${chapter.title}`;
  els.pageInput.max = chapter.pages;
  els.pageInput.value = state.page;
  els.pageTotal.textContent = `/ ${chapter.pages}`;
  els.prevPage.disabled = state.page <= 1;
  els.nextPage.disabled = state.page >= chapter.pages;
  updatePdf();
  renderChinesePage();
}

function render() {
  renderChapterList();
  renderActiveChapter();
  document.querySelectorAll(".part-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.part === state.part);
  });
  document.querySelectorAll(".note-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === state.tab);
  });
}

function selectChapter(id) {
  state.chapterId = id;
  state.page = 1;
  render();
}

els.chapterList.addEventListener("click", (event) => {
  const button = event.target.closest(".chapter-item");
  if (!button) return;
  selectChapter(Number(button.dataset.id));
});

document.querySelectorAll(".part-tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.part = button.dataset.part;
    const firstVisible = chapters.find(matchesSearch);
    if (firstVisible) state.chapterId = firstVisible.id;
    state.page = 1;
    render();
  });
});

els.searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  const visible = chapters.filter(matchesSearch);
  if (visible.length && !visible.some((chapter) => chapter.id === state.chapterId)) {
    state.chapterId = visible[0].id;
    state.page = 1;
  }
  render();
});

els.pageInput.addEventListener("change", (event) => {
  const chapter = currentChapter();
  const page = Number(event.target.value);
  state.page = Number.isFinite(page) ? Math.min(Math.max(page, 1), chapter.pages) : 1;
  renderActiveChapter();
});

els.prevPage.addEventListener("click", () => {
  state.page = Math.max(1, state.page - 1);
  renderActiveChapter();
});

els.nextPage.addEventListener("click", () => {
  const chapter = currentChapter();
  state.page = Math.min(chapter.pages, state.page + 1);
  renderActiveChapter();
});

window.addEventListener("keydown", (event) => {
  if (event.target.matches("input")) return;
  if (event.key === "ArrowLeft") els.prevPage.click();
  if (event.key === "ArrowRight") els.nextPage.click();
});

render();
