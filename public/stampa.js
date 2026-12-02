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
.tot { font-size: 16px; font-weight: 800; }
.nota { font-weight: 500; font-size: 11.5px; }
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
    const n = (r.gusti || []).length || 1, fr = '1/' + n;
    const conPrezzi = r.gusti.every(g => g.prezzo != null);
    // famiglia (e formati grandi): "PIZZA FAMIGLIA" in testa, poi ogni gusto con il suo prezzo
    // normale: "1/2 Pizza normale Margherita" come prima
    const testa = tf === 'grande' ? `<div class="testa">${q}Pizza ${fNome}</div>` : q ? `<div>${q}</div>` : '';
    const vv = g => varianti(g.aggiunte, g.tolti);
    const gusto = g => tf === 'grande'
      ? `<div class="riga parte"><span>${fr} <b>${esc(g.nome)}</b>${vv(g) ? ` <span class="var-i">${esc(vv(g))}</span>` : ''}</span>${conPrezzi ? `<span>${eurS(g.prezzo * r.quantita)}</span>` : ''}</div>`
      : `<div class="parte"><div class="riga"><span>${fr} Pizza ${fNome} <b>${esc(g.nome)}</b></span>${conPrezzi ? `<span>${eurS(g.prezzo * r.quantita)}</span>` : ''}</div>${vv(g) ? `<div class="var">${esc(vv(g))}</div>` : ''}</div>`;
    return `<div class="voce">${testa}${r.gusti.map(gusto).join('')}${imp}
      ${conPrezzi ? (r.quantita > 1 ? `<div class="riga"><span class="var">totale</span><span>${prezzo}</span></div>` : '') : `<div class="riga"><span></span><span>${prezzo}</span></div>`}</div>`;
  }
  const nome = r.tipo === 'pers' ? 'Pizza personalizzata' : r.nome;
  const vv = r.tipo === 'pers' ? ((r.aggiunte || []).length ? 'con ' + r.aggiunte.map(x => minusc(x.nome)).join(', ') : 'solo base') : varianti(r.aggiunte, r.tolti);
  return `<div class="voce">${tf === 'grande' ? `<div class="testa">Pizza ${fNome}</div>` : ''}
    <div class="riga"><span>${q}<b>${tf === 'baby' ? esc(r.formato_nome) + ' ' : ''}${esc(nome)}</b></span><span>${prezzo}</span></div>
    ${vv ? `<div class="var">${esc(vv)}</div>` : ''}${imp}</div>`;
}

function htmlScontrino(o, pz, extra) {
  const quando = new Date(o.ritiro).toLocaleString('it-IT', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const ind = o.indirizzo || {}, tav = o.canale === 'tavolo';
  const tipo = o.consegna ? 'CONSEGNA A DOMICILIO' : tav ? 'AL TAVOLO' + (extra?.tavolo ? ' · ' + extra.tavolo : '') : o.canale === 'totem' ? 'ASPORTO · TOTEM' : 'ASPORTO';
  const sconti = (o.sconti || []).map(x => `<div class="riga"><span>${esc(x.descrizione)}</span><span>−${eurS(x.importo)}</span></div>`).join('');
  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>Ordine ${o.numero}</title><style>${STAMPA_CSS}</style></head><body>
    <div class="c"><h1>${esc(pz.nome)}</h1><div class="num">#${o.numero}</div><div class="big">${tipo}</div>
      <div>${o.consegna ? 'Partenza' : tav ? 'Ordinato' : 'Ritiro'}: ${esc(quando)}</div></div><hr>
    <div class="big">${esc(o.nome_cliente || '')}</div>
    ${o.telefono ? `<div>Tel. ${esc(o.telefono)}</div>` : ''}
    ${o.consegna ? `<div class="big">${esc(ind.via || '')}${ind.cap ? ' · ' + esc(ind.cap) : ''}</div>${ind.citofono ? `<div>Citofono: ${esc(ind.citofono)}</div>` : ''}${ind.note ? `<div class="nota">${esc(ind.note)}</div>` : ''}` : ''}
    <hr>${o.righe_ordine.map(voceScontrino).join('')}<hr>
    ${sconti}${o.consegna ? `<div class="riga"><span>Consegna</span><span>${+o.costo_consegna ? eurS(o.costo_consegna) : 'gratis'}</span></div>` : ''}
    <div class="riga tot"><span>TOTALE</span><span>${eurS(o.totale)}</span></div>
    <div class="c big" style="margin-top:2mm">${o.pagato ? 'PAGATO CON CARTA' : 'DA PAGARE'}</div>
    <hr><div class="c nota">Stampato il ${new Date().toLocaleString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}<br>Non è un documento fiscale</div>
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
