export function getByPath(obj: any, path: string) {
  try {
    if (!path) return undefined;
    const filterMatch = path.match(/(\w+)\[\?id==(\\d+)\](.*)/);
    if (filterMatch) {
      const arrName = filterMatch[1];
      const id = parseInt(filterMatch[2], 10);
      const rest = filterMatch[3];
      const arr = obj[arrName] || [];
      const item = arr.find((it: any) => it.id === id);
      const subPath = rest.replace(/^\./, '');
      return getByPath(item, subPath);
    }
    const parts = path.split('.');
    let cur: any = obj;
    for (const p of parts) {
      if (!cur) return undefined;
      const idxMatch = p.match(/(\w+)\[(\d+)\]/);
      if (idxMatch) {
        const name = idxMatch[1];
        const idx = parseInt(idxMatch[2], 10);
        cur = cur[name];
        if (!Array.isArray(cur)) return undefined;
        cur = cur[idx];
      } else {
        cur = cur[p];
      }
    }
    return cur;
  } catch {
    return undefined;
  }
}

export function classify(value: number, ranges: any[] = []) {
  if (!ranges || ranges.length === 0) return undefined;
  for (const r of ranges) {
    if (value >= r.min && value <= r.max) return r.label;
  }
  return undefined;
}
