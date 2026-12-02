// Verifica in due passaggi per l'area pizzeria e il pannello creatore:
// dopo la password serve il codice di 6 cifre dell'app di autenticazione sul telefono
// (Google Authenticator, Microsoft Authenticator, ecc.). Il database la fa rispettare: senza codice non si vede nulla.
const MFA = {
  async livello() {
    try { const { data } = await sb.auth.mfa.getAuthenticatorAssuranceLevel(); return data || {}; } catch (e) { return {}; }
  },
  // true se l'account ha la verifica attiva ma in questa sessione il codice non è ancora stato scritto
  async daChiedere() { const l = await this.livello(); return l.nextLevel === 'aal2' && l.currentLevel !== 'aal2'; },
  async attiva() { const { data } = await sb.auth.mfa.listFactors(); return (data?.totp || []).filter(f => f.status === 'verified'); },
  async verifica(codice) {
    const f = (await this.attiva())[0];
    if (!f) throw new Error('Verifica in due passaggi non trovata');
    const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: f.id, code: codice });
    if (error) throw error;
  },
  async inizia() {
    const { data } = await sb.auth.mfa.listFactors();
    for (const f of (data?.all || []).filter(f => f.status !== 'verified')) await sb.auth.mfa.unenroll({ factorId: f.id });
    const { data: e, error } = await sb.auth.mfa.enroll({ factorType: 'totp', issuer: 'Prenota la Pizza', friendlyName: 'Telefono ' + new Date().toISOString().slice(0, 16) });
    if (error) throw error;
    const qr = e.totp.qr_code || '';
    return { id: e.id, segreto: e.totp.secret, qr: qr.startsWith('data:') ? qr : 'data:image/svg+xml;utf-8,' + encodeURIComponent(qr) };
  },
  async conferma(id, codice) { const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: id, code: codice }); if (error) throw error; },
  async disattiva() {
    for (const f of await this.attiva()) { const { error } = await sb.auth.mfa.unenroll({ factorId: f.id }); if (error) throw error; }
    await sb.auth.refreshSession();
  },
  pulisci: c => String(c || '').replace(/\D/g, '').slice(0, 6),
  errore: e => /invalid|expired|challenge/i.test(e?.message || '') ? 'Codice non valido o scaduto: scrivi quello che vedi adesso nell\'app.' : msgErr(e),
};

const campoCodice = id => `<div class="field"><label class="label" for="${id}">Codice di 6 cifre</label>
  <input id="${id}" class="mfa-input" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="000000"></div>`;

function vChiediCodice(msg, busy) {
  return `<div class="auth panel"><h1 class="page-h" style="font-size:26px">Codice di verifica</h1>
    <p class="muted" style="margin:0">Apri l'app di autenticazione sul telefono e scrivi il codice di <b>Prenota la Pizza</b>. Cambia ogni 30 secondi.</p>
    <form id="mfa-form" class="auth-form">${campoCodice('mfa-codice')}
      ${msg ? `<span class="err-msg">${esc(msg)}</span>` : ''}
      <button class="primary" type="submit" ${busy ? 'disabled' : ''}>${busy ? 'Controllo…' : 'Entra'}</button></form>
    <button class="linkbtn" data-act="esci">Esci e accedi con un altro account</button></div>`;
}

function vAttivaCodice(en, msg, busy, obbligo) {
  return `<div class="mfa-setup">
    ${obbligo ? `<p>${esc(obbligo)}</p>` : ''}
    <ol class="mfa-passi">
      <li>Installa sul telefono un'app di autenticazione gratuita: <b>Google Authenticator</b> o <b>Microsoft Authenticator</b>.</li>
      <li>Nell'app tocca <b>+</b> e inquadra questo codice QR.
        <img class="mfa-qr" src="${esc(en.qr)}" alt="Codice QR da inquadrare con l'app di autenticazione" width="180" height="180">
        <span class="muted" style="font-size:13px">Non riesci a inquadrarlo? Scegli "Inserisci una chiave" e scrivi: <code class="sel">${esc(en.segreto)}</code></span></li>
      <li>Scrivi qui il codice di 6 cifre che compare nell'app.</li>
    </ol>
    <form id="mfa-form-attiva" class="auth-form">${campoCodice('mfa-nuovo')}
      ${msg ? `<span class="err-msg">${esc(msg)}</span>` : ''}
      <button class="primary" type="submit" ${busy ? 'disabled' : ''}>${busy ? 'Controllo…' : 'Attiva la verifica'}</button></form></div>`;
}

// limita il campo a 6 cifre mentre si scrive
document.addEventListener('input', e => { if (e.target.classList?.contains('mfa-input')) e.target.value = MFA.pulisci(e.target.value); });
