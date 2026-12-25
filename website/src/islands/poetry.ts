// Let the browser choose the responsive source before decoding it. The visible
// poem stays in place while an uncached jump across the index is loading.
async function prepare(page: HTMLElement, priority: "high" | "auto" | "low") {
  await Promise.all([...page.querySelectorAll("img")].map(async image => {
    image.fetchPriority = priority;
    image.loading = "eager";
    try {
      await image.decode();
    } catch {
      // Resizing can change the srcset candidate while decode is pending.
      // A failed image should never prevent reading the poem.
      if (!image.complete) await image.decode().catch(() => {});
    }
  }));
}

function setup(gallery: HTMLElement) {
  const row = gallery.querySelector<HTMLElement>(".poem-index")!;
  const track = gallery.querySelector<HTMLElement>(".poem-pairs")!;
  const pages = [...track.querySelectorAll<HTMLElement>("[data-poem]")];
  const tabs = [...row.querySelectorAll("button")];
  const count = gallery.querySelector<HTMLElement>("[data-current]")!;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wrap = (i: number) => (i + pages.length) % pages.length;
  let current = 0;
  let destination = 0;
  let original = false;

  // Only scroll the index, never the document or the adjacent pager.
  function reveal(animate = false) {
    const tab = tabs[current];
    const left = tab.offsetLeft;
    if (left >= row.scrollLeft && left + tab.offsetWidth <= row.scrollLeft + row.clientWidth) return;
    row.scrollTo({
      left: left - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: animate && !reduce.matches ? "smooth" : "instant",
    });
  }
  new ResizeObserver(() => reveal()).observe(row);

  function preload() {
    void prepare(pages[wrap(current + 1)], "auto");
    void prepare(pages[wrap(current + 2)], "low");
    void prepare(pages[wrap(current - 1)], "low");
  }
  // Poetry is far down the trail. Save the initial bandwidth for the hero.
  const approaching = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    approaching.disconnect();
    void prepare(pages[current], "high");
    preload();
  }, { rootMargin: "900px 0px" });
  approaching.observe(gallery);

  function showOriginal(show: boolean) {
    original = show;
    pages[current].classList.toggle("is-original", show);
    pages[current].querySelector("[data-flip] span")!.textContent = show ? "Read text" : "View original";
  }

  async function select(index: number) {
    destination = index;
    if (index === current) return;
    await prepare(pages[index], "high");
    // Rapid taps may have selected another page in the meantime.
    if (index !== destination || current === index) return;
    pages[current].hidden = true;
    tabs[current].setAttribute("aria-pressed", "false");
    current = index;
    showOriginal(original);
    pages[current].hidden = false;
    tabs[current].setAttribute("aria-pressed", "true");
    count.textContent = String(current + 1).padStart(2, "0");
    reveal(true);
    preload();
  }

  gallery.addEventListener("click", e => {
    const button = (e.target as Element).closest("button");
    if (!button) return;
    const { page, pick, flip } = button.dataset;
    if (page) void select(wrap(destination + Number(page)));
    if (pick !== undefined) void select(Number(pick));
    if (flip !== undefined) showOriginal(!original);
  });

  // Keep vertical page scrolling and pinch gestures native.
  let start: Touch | undefined;
  track.addEventListener("touchstart", e => {
    start = e.touches.length === 1 ? e.touches[0] : undefined;
  }, { passive: true });
  track.addEventListener("touchend", e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = undefined;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.6)) {
      void select(wrap(destination + (dx < 0 ? 1 : -1)));
    }
  }, { passive: true });

  // A mouse can drag the same row that touchscreens and trackpads scroll.
  let drag: { x: number; left: number; moved: boolean } | undefined;
  row.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: row.scrollLeft, moved: false };
  });
  row.addEventListener("pointermove", e => {
    if (!drag || !(e.buttons & 1)) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 5) return;
    if (!drag.moved) row.setPointerCapture(e.pointerId);
    drag.moved = true;
    row.scrollLeft = drag.left - dx;
  });
  row.addEventListener("pointercancel", () => { drag = undefined; });
  row.addEventListener("pointerup", () => { drag = undefined; });
}

document.querySelectorAll<HTMLElement>(".poetry-gallery").forEach(setup);
