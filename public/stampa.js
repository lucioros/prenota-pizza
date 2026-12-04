// Scontrino dell'ordine per la stampante termica della pizzeria (Epson TM-T88IV, modello M129H, carta da 80 mm).
// Si stampa dal browser del PC collegato alla stampante: il driver Epson va impostato su carta a rotolo 80 mm.
const STAMPA_CSS = `
@page { size: 80mm auto; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #fff; color: #000; }
body { width: 72mm; padding: 2mm 2mm 6mm; font: 600 12.5px/1.3 "Courier New", Courier, monospace; }
.c { text-align: center; }
h1 { font-size: 17px; margin: 0 0 1mm; text-transform: uppercase; }
.num { font-size: 26px; font-weight: 800; margin: 1mm 0; }
.big { font-size: 15px; font-weight: 800; }
hr { border: 0; border-top: 1px dashed #000; margin: 2mm 0; }
.riga { display: flex; justify-content: space-between; gap: 2mm; align-items: baseline; }
.riga > span:first-child { min-width: 0; overflow-wrap: anywhere; }
.riga > span:last-child { white-space: nowrap; }
.voce { margin: 0 0 2mm; }
.testa { font-weight: 800; text-transform: uppercase; text-decoration: underline; }
.var { padding-left: 4mm; font-weight: 500; }
.parte { padding-left: 2mm; }
.var-i { font-weight: 500; }
.sub { border-top: 1px dotted #000; margin-top: 1mm; padding-top: 1mm; }
.tot { font-size: 16px; font-weight: 800; }
.nota { font-weight: 500; font-size: 11.5px; }
.copia { font-size: 18px; font-weight: 800; border: 2px solid #000; padding: 1mm; margin-bottom: 2mm; }
.pagina { break-after: page; page-break-after: always; }
.pagina:last-child { break-after: auto; page-break-after: auto; }
.com { font-size: 15px; line-height: 1.35; }
.com .var { font-size: 13.5px; }
.rep { font-size: 20px; font-weight: 800; text-transform: uppercase; }
`;

const eurS = n => '€ ' + (Math.round((+n || 0) * 100) / 100).toFixed(2).replace('.', ',');
const minusc = s => String(s || '').toLowerCase();
// tipo di formato dal suo nome: la "normale" non si scrive, la baby si scrive davanti al nome, le altre (famiglia...) in testa
function tipoFormato(nome) {
  const n = minusc(nome);
  if (!n || /normal|classic|standard/.test(n)) return 'normale';
  if (/baby|bimb|mini|piccol|kids/.test(n)) return 'baby';
  return 'grande';
}
const varianti = (agg, tol) => [(agg || []).length ? '+ ' + agg.map(x => minusc(x.nome)).join(', ') : '', (tol || []).length ? '− ' + tol.map(x => minusc(x.nome)).join(', ') : ''].filter(Boolean).join('  ');

function voceScontrino(r) {
  const q = r.quantita > 1 ? r.quantita + '× ' : '';
  const prezzo = eurS((+r.prezzo_unitario || 0) * r.quantita);
  const imp = r.impasto_nome && !/classic/i.test(r.impasto_nome) ? `<div class="var">impasto ${esc(minusc(r.impasto_nome))}</div>` : '';
  if (r.tipo === 'prodotto') return `<div class="voce riga"><span>${q}${esc(r.nome)}</span><span>${prezzo}</span></div>`;
  const tf = tipoFormato(r.formato_nome), fNome = esc(minusc(r.formato_nome || 'normale'));
  if (r.tipo === 'multi') {
    // pizza a più gusti (normale o famiglia): in testa il formato, poi ogni gusto con le sue varianti e il suo prezzo, poi il subtotale
    const n = (r.gusti || []).length || 1, fr = '1/' + n;
    const conPrezzi = r.gusti.every(g => g.prezzo != null);
    const vv = g => varianti(g.aggiunte, g.tolti);
    const gusto = g => `<div class="riga parte"><span>${fr} <b>${esc(g.nome)}</b>${vv(g) ? ` <span class="var-i">${esc(vv(g))}</span>` : ''}</span>${conPrezzi ? `<span>${eurS(g.prezzo * r.quantita)}</span>` : ''}</div>`;
    return `<div class="voce"><div class="testa">${q}Pizza ${fNome}</div>${r.gusti.map(gusto).join('')}${imp}
      <div class="riga sub"><span>Subtotale</span><span>${prezzo}</span></div></div>`;
  }
  const nome = r.tipo === 'pers' ? 'Pizza personalizzata' : r.nome;
  const vv = r.tipo === 'pers' ? ((r.aggiunte || []).length ? 'con ' + r.aggiunte.map(x => minusc(x.nome)).join(', ') : 'solo base') : varianti(r.aggiunte, r.tolti);
  return `<div class="voce">${tf === 'grande' ? `<div class="testa">Pizza ${fNome}</div>` : ''}
    <div class="riga"><span>${q}<b>${tf === 'baby' ? esc(r.formato_nome) + ' ' : ''}${esc(nome)}</b></span><span>${prezzo}</span></div>
    ${vv ? `<div class="var">${esc(vv)}</div>` : ''}${imp}</div>`;
}

const tipoOrdine = (o, extra) => o.consegna ? 'CONSEGNA A DOMICILIO' : o.canale === 'tavolo' ? 'AL TAVOLO' + (extra?.tavolo ? ' · ' + extra.tavolo : '')
  : o.canale === 'totem' ? 'ASPORTO · TOTEM' : o.canale === 'telefono' ? 'ASPORTO · TELEFONO' : o.canale === 'banco' ? 'ASPORTO · BANCO' : 'ASPORTO';
const oraBreve = t => new Date(t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });

// riga della comanda: niente prezzi, varianti ben leggibili
function voceComanda(r) {
  const q = r.quantita + '× ', imp = r.impasto_nome && !/classic/i.test(r.impasto_nome) ? `<div class="var">impasto ${esc(minusc(r.impasto_nome))}</div>` : '';
  if (r.tipo === 'prodotto') return `<div class="voce com"><b>${q}${esc(r.nome)}</b></div>`;
  const tf = tipoFormato(r.formato_nome), fNome = esc(minusc(r.formato_nome || 'normale'));
  if (r.tipo === 'multi') {
    const n = (r.gusti || []).length || 1;
    return `<div class="voce com"><div class="testa">${q}Pizza ${fNome}</div>${r.gusti.map(g => `<div class="parte">1/${n} <b>${esc(g.nome)}</b>${varianti(g.aggiunte, g.tolti) ? `<div class="var">${esc(varianti(g.aggiunte, g.tolti))}</div>` : ''}</div>`).join('')}${imp}</div>`;
  }
  const nome = r.tipo === 'pers' ? 'Pizza personalizzata' : r.nome;
  const vv = r.tipo === 'pers' ? ((r.aggiunte || []).length ? 'con ' + r.aggiunte.map(x => minusc(x.nome)).join(', ') : 'solo base') : varianti(r.aggiunte, r.tolti);
  return `<div class="voce com">${tf === 'grande' ? `<div class="testa">Pizza ${fNome}</div>` : ''}<b>${q}${tf === 'baby' ? esc(r.formato_nome) + ' ' : ''}${esc(nome)}</b>${vv ? `<div class="var">${esc(vv)}</div>` : ''}${imp}</div>`;
}
// comande per reparto: le pizze al forno, ogni altro reparto con le sue righe
function comande(o, extra) {
  const rep = extra?.reparti || [], gruppi = [];
  const pizze = o.righe_ordine.filter(r => r.tipo !== 'prodotto');
  if (pizze.length) gruppi.push({ nome: 'Forno', icona: '', righe: pizze, quando: 'Ritiro ' + oraBreve(o.ritiro) });
  for (const p of rep) { const rr = o.righe_ordine.filter(r => r.reparto_id === p.id); if (rr.length) gruppi.push({ nome: p.nome, icona: p.icona || '', righe: rr, quando: 'Pronto per le ' + oraBreve(o.ritiro) }); }
  const altri = o.righe_ordine.filter(r => r.tipo === 'prodotto' && !rep.some(p => p.id === r.reparto_id));
  if (altri.length) gruppi.push({ nome: 'Banco', icona: '', righe: altri, quando: 'Con l\'ordine' });
  return gruppi.map(g => `<div class="pagina">${extra?.copia ? '<div class="c copia">*** COPIA ***</div>' : ''}
    <div class="c"><div class="rep">${esc(g.nome)}</div><div class="num">#${o.numero}</div><div>${tipoOrdine(o, extra)}</div><div class="big">${esc(g.quando)}</div></div><hr>
    <div class="big">${esc(o.nome_cliente || '')}</div><hr>${g.righe.map(voceComanda).join('')}</div>`).join('');
}

function htmlScontrino(o, pz, extra) {
  const quando = new Date(o.ritiro).toLocaleString('it-IT', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const ind = o.indirizzo || {}, tav = o.canale === 'tavolo';
  const tipo = tipoOrdine(o, extra);
  const sconti = (o.sconti || []).map(x => `<div class="riga"><span>${esc(x.descrizione)}</span><span>−${eurS(x.importo)}</span></div>`).join('');
  const cosa = extra?.cosa || 'scontrino';
  const scontrino = `<div class="pagina">${extra?.copia ? '<div class="c copia">*** COPIA ***</div>' : ''}
    <div class="c"><h1>${esc(pz.nome)}</h1><div class="num">#${o.numero}</div><div class="big">${tipo}</div>
      <div>${o.consegna ? 'Partenza' : tav ? 'Ordinato' : 'Ritiro'}: ${esc(quando)}</div></div><hr>
    <div class="big">${esc(o.nome_cliente || '')}</div>
    ${o.telefono ? `<div>Tel. ${esc(o.telefono)}</div>` : ''}
    ${o.consegna ? `<div class="big">${esc(ind.via || '')}${ind.cap ? ' · ' + esc(ind.cap) : ''}</div>${ind.citofono ? `<div>Citofono: ${esc(ind.citofono)}</div>` : ''}${ind.note ? `<div class="nota">${esc(ind.note)}</div>` : ''}` : ''}
    <hr>${o.righe_ordine.map(voceScontrino).join('')}<hr>
    ${sconti}${o.consegna ? `<div class="riga"><span>Consegna</span><span>${+o.costo_consegna ? eurS(o.costo_consegna) : 'gratis'}</span></div>` : ''}
    <div class="riga tot"><span>TOTALE</span><span>${eurS(o.totale)}</span></div>
    <div class="c big" style="margin-top:2mm">${o.pagato ? 'PAGATO CON CARTA' : o.incasso === 'contanti' ? 'PAGATO IN CONTANTI' : o.incasso === 'pos' ? 'PAGATO CON POS' : o.consegna ? 'DA PAGARE AL RIDER' : 'DA PAGARE'}</div>
    <hr><div class="c nota">Stampato il ${new Date().toLocaleString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}<br>Non è un documento fiscale</div></div>`;
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Ordine ${o.numero}</title><style>${STAMPA_CSS}</style></head><body>
    ${cosa !== 'comande' ? scontrino : ''}${cosa !== 'scontrino' ? comande(o, extra) : ''}
  </body></html>`;
}

// stampa in una cornice nascosta: si apre la finestra di stampa del browser con la stampante scelta
function stampaOrdine(o, pz, extra) {
  const f = document.createElement('iframe');
  f.setAttribute('aria-hidden', 'true');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.appendChild(f);
  const d = f.contentDocument; d.open(); d.write(htmlScontrino(o, pz, extra)); d.close();
  setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } finally { setTimeout(() => f.remove(), 60000); } }, 120);
}
