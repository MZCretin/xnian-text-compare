import { diffLines, diffChars, diffWordsWithSpace } from 'diff';
import { setup, el } from './ui';
export function compare() {
  const { panel, t, select, button, clear, stat, out, reset, input } = setup();
  const a = el('textarea', el('label', panel, t.original)),
    b = el('textarea', el('label', panel, t.revised));
  a.defaultValue = t.sampleA;
  b.defaultValue = t.sampleB;
  const mode = select(t.level, [t.words, t.chars, t.lines]);
  const ignore = input(t.ignore, '', 'checkbox');
  ignore.required = false;
  function update() {
    clear();
    if (a.value.length + b.value.length > 100000) {
      out.textContent = t.limit;
      return;
    }
    const args = [
      a.value,
      b.value,
      { ignoreCase: ignore.checked, timeout: 250, maxEditLength: 3000 },
    ] as const;
    const changes =
      mode.selectedIndex === 0
        ? diffWordsWithSpace(...args)
        : mode.selectedIndex === 1
          ? diffChars(...args)
          : diffLines(...args);
    if (!changes) {
      out.textContent = t.limit;
      return;
    }
    const removed = changes.filter((c) => c.removed),
      added = changes.filter((c) => c.added);
    if (!removed.length && !added.length) {
      out.textContent = t.same;
      return;
    }
    stat(t.added, added.length);
    stat(t.removed, removed.length);
    const area = el('div', out, '', 'pad');
    area.style.cssText = 'max-height:32rem;overflow:auto;white-space:pre-wrap';
    area.dir = 'auto';
    for (const change of changes) {
      if (change.added || change.removed) {
        const mark = el(change.added ? 'ins' : 'del', area, change.value);
        mark.style.background = change.added ? '#125646' : '#82333b';
      } else area.append(change.value);
    }
  }
  button(t.action, update);
  reset(update);
  panel.oninput = () => {
    clear();
    out.textContent = t.pending;
  };
  mode.onchange = ignore.onchange = update;
  update();
}
