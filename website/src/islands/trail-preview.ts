// Local editorial preview only, enabled with ?descriptions=1 through 10.
import { styles, works } from "../data/trail-descriptions.json";
import "../styles/trail-preview.css";

const url = new URL(location.href);
const labels = (i: number) => String(i + 1).padStart(2, "0");
const samples: Record<string, (string | null)[]> = works;
const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-stop]")).map(el => {
  const title = el.querySelector(".stop__title")!.firstChild!.textContent!.trim();
  // The selected version lives in the sculpture's Markdown, shared with the main trail.
  const prose = el.querySelector<HTMLElement>(".stop__prose")!;
  const paragraph = prose.querySelector("p") ?? document.createElement("p");
  if (!paragraph.parentElement) prose.append(paragraph);
  const text = samples[el.dataset.slug!]?.map(copy => copy ?? paragraph.textContent!.trim());
  if (text?.length !== styles.length) throw Error(`Missing descriptions for ${title}`);
  paragraph.classList.add("trail-copy");
  return { el, title, text, prose, paragraph };
});

const panel = document.createElement("aside");
panel.className = "preview-controls";
panel.setAttribute("aria-label", "Trail description preview");
panel.innerHTML = `
  <button type="button" aria-label="Previous description" data-step="-1">‹</button>
  <select aria-label="Description style"></select>
  <button type="button" aria-label="Next description" data-step="1">›</button>
  <button type="button" data-compare>All 10</button>
  <a aria-label="Exit preview" title="Exit preview" href="/">×</a>
  <dialog aria-label="Compare descriptions">
    <header>
      <div>
        <label for="preview-work">Compare all ten descriptions</label>
        <select id="preview-work"></select>
      </div>
      <button type="button" aria-label="Close comparison">×</button>
    </header>
    <div class="preview-list"></div>
  </dialog>`;
document.body.append(panel);

const picker = panel.querySelector("select")!;
const dialog = panel.querySelector("dialog")!;
const workPicker = dialog.querySelector("select")!;
const list = dialog.querySelector<HTMLElement>(".preview-list")!;
styles.forEach((label,i) => picker.add(new Option(`${labels(i)}   ${label}`)));
stops.forEach(({title}) => workPicker.add(new Option(title)));

function currentStop() {
  const line = innerHeight * 0.28;
  return stops.findLastIndex(s => s.el.getBoundingClientRect().top <= line);
}

function change(index: number, stop: number) {
  const selected = (index + styles.length) % styles.length;
  picker.selectedIndex = selected;
  document.documentElement.dataset.descriptions = String(selected + 1);
  for (const {text, prose, paragraph, el} of stops) {
    const copy = text[selected];
    prose.hidden = !copy;
    paragraph.replaceChildren();
    if (!copy) continue;
    if (selected === 3) {
      const question = document.createElement("em");
      question.textContent = copy.slice(0,copy.indexOf("?") + 1);
      paragraph.append(question, copy.slice(question.textContent.length));
    } else if (selected === 6) {
      const [before, name, after] = copy.split(/\[([^\]]+)\]/);
      const other = stops.find(s => s.title === name);
      if (!other) throw Error(`Unknown work ${name}`);
      const a = document.createElement("a");
      a.href = "#" + other.el.id;
      a.textContent = name;
      paragraph.append(before, a, after);
    } else {
      paragraph.textContent = copy;
      if (selected === 7) {
        const a = document.createElement("a");
        a.href = "#research-" + el.dataset.slug;
        a.textContent = "See evidence ↓";
        paragraph.append(" ", a);
      }
    }
  }
  // Keep the same work in view as the preceding eighteen labels change height.
  const target = stops[stop].el;
  url.hash = target.id;
  url.searchParams.set("descriptions", String(selected + 1));
  url.searchParams.delete("compare");
  history.replaceState(history.state, "", url);
  target.scrollIntoView({ behavior: "instant", block: "start" });
}

function compare(stop: number) {
  workPicker.selectedIndex = stop;
  const { text } = stops[stop];
  list.replaceChildren(...text.map((copy, i) => {
    const option = document.createElement("button");
    option.type = "button";
    option.setAttribute("aria-pressed", String(i === picker.selectedIndex));
    const label = document.createElement("span");
    label.textContent = `${labels(i)}   ${styles[i]}`;
    option.append(label, copy.replace(/[\[\]]/g, "") || "No introductory text");
    option.addEventListener("click", () => {
      dialog.close();
      change(i, stop);
    });
    return option;
  }));
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

picker.onchange = () => change(picker.selectedIndex, Math.max(0, currentStop()));
panel.querySelectorAll<HTMLButtonElement>("[data-step]").forEach(button => {
  button.onclick = () => change(picker.selectedIndex + Number(button.dataset.step), Math.max(0, currentStop()));
});
panel.querySelector<HTMLButtonElement>("[data-compare]")!.onclick = () => compare(Math.max(0, currentStop()));
workPicker.onchange = () => compare(workPicker.selectedIndex);
dialog.querySelector("button")!.onclick = () => dialog.close();
panel.querySelector("a")!.onclick = e => {
  e.preventDefault();
  location.assign("/#" + stops[Math.max(0,currentStop())].el.id);
};

const initial = Number(url.searchParams.get("descriptions"));
const selected = Number.isInteger(initial) && initial >= 1 && initial <= styles.length ? initial - 1 : 0;
const start = Math.max(0, stops.findIndex(s => "#" + s.el.id === url.hash));
const showAll = url.searchParams.has("compare");
change(selected, start);
if (showAll) compare(start);
