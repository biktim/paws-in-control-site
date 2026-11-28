// Anayasa: çevrilecek tüm metinleri sabit bir sırayla düz listeye çevirir ve geri yerleştirir.
export function constList(doc) {
  const out = [doc.title, doc.date, doc.intro];
  doc.sections.forEach((s) => {
    out.push(s.title);
    s.blocks.forEach((b) => {
      if (b.type === 'p' || b.type === 'h3') out.push(b.text);
      else if (b.type === 'article') out.push(b.title, b.body);
      else if (b.type === 'table') out.push(...b.head, ...b.rows.flat());
    });
  });
  out.push(doc.closing);
  return out;
}

export function applyConst(base, list) {
  const need = constList(base).length;
  if (list.length !== need) throw new Error(`constitution list: expected ${need}, got ${list.length}`);
  let i = 0;
  const n = () => list[i++];
  const doc = { title: n(), date: n(), intro: n(), sections: [], closing: '' };
  base.sections.forEach((s) => {
    const sec = { id: s.id, title: n(), blocks: [] };
    s.blocks.forEach((b) => {
      if (b.type === 'p' || b.type === 'h3') sec.blocks.push({ ...b, text: n() });
      else if (b.type === 'article') sec.blocks.push({ ...b, title: n(), body: n() });
      else if (b.type === 'table') {
        const head = b.head.map(n);
        const rows = b.rows.map((r) => r.map(n));
        sec.blocks.push({ ...b, head, rows });
      } else sec.blocks.push(b);
    });
    doc.sections.push(sec);
  });
  doc.closing = n();
  return doc;
}
