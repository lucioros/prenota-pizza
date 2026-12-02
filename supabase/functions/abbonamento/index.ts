// Abbonamento mensile della pizzeria all'app: pagina di pagamento Stripe e area per gestire carta e fatture.
// I soldi arrivano sul conto Stripe di chi ha creato l'app (non su quello della pizzeria).
import { admin, CORS, json, SITE_URL, stripe, utenteDa } from '../_shared/comune.ts';

const ATTIVI = ['active', 'trialing', 'past_due'];

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json({ error: 'Metodo non consentito' }, 405);
  try {
    const u = await utenteDa(req);
    if (!u.user) return json({ error: u.errore }, u.stato);
    const { azione, pizzeria } = await req.json();
    if (typeof pizzeria !== 'string' || !/^[0-9a-f-]{36}$/i.test(pizzeria)) return json({ error: 'Pizzeria non valida' }, 400);
    const { data: st } = await admin.from('staff').select('ruolo').eq('pizzeria_id', pizzeria).eq('user_id', u.user.id).maybeSingle();
    if (st?.ruolo !== 'gestore') return json({ error: 'Solo il titolare può gestire l\'abbonamento' }, 403);
    const { data: a } = await admin.from('abbonamenti').select('*').eq('pizzeria_id', pizzeria).single();
    const { data: pz } = await admin.from('pizzerie').select('nome, slug').eq('id', pizzeria).single();
    if (!a || !pz) return json({ error: 'Pizzeria non trovata' }, 404);
    if (a.modo === 'bloccato') return json({ error: 'L\'account è sospeso: contatta chi ti ha fornito l\'app' }, 403);
    const torna = (esito: string) => `${SITE_URL}/gestione.html?p=${encodeURIComponent(pz.slug)}&abbonamento=${esito}`;

    let customer = a.stripe_customer as string | null;
    if (!customer) {
      const c = await stripe('POST', '/v1/customers', { email: u.user.email, name: pz.nome, metadata: { pizzeria_id: pizzeria } });
      customer = c.id as string;
      await admin.from('abbonamenti').update({ stripe_customer: customer }).eq('pizzeria_id', pizzeria);
    }
    // abbonamento non pagato: si paga la fattura scaduta e lo stesso abbonamento riparte (Stripe avvisa il webhook, l'app si riattiva)
    if ((azione === 'paga' || azione === 'checkout') && a.stripe_subscription && ['past_due', 'unpaid', 'incomplete'].includes(a.stripe_stato)) {
      const sub = await stripe('GET', `/v1/subscriptions/${a.stripe_subscription}`, { expand: { 0: 'latest_invoice' } });
      const inv = sub.latest_invoice;
      if (inv && inv.status === 'open' && inv.hosted_invoice_url) return json({ url: inv.hosted_invoice_url });
      if (azione === 'paga') {
        const s = await stripe('POST', '/v1/billing_portal/sessions', { customer, return_url: torna('portale'), locale: 'it' });
        return json({ url: s.url });
      }
    }
    // area di Stripe per cambiare carta, vedere le fatture o disdire
    if (azione === 'portale' || azione === 'paga' || (azione === 'checkout' && ATTIVI.includes(a.stripe_stato))) {
      const s = await stripe('POST', '/v1/billing_portal/sessions', { customer, return_url: torna('portale'), locale: 'it' });
      return json({ url: s.url });
    }
    if (azione === 'checkout') {
      const price = Deno.env.get('STRIPE_PRICE_ABBONAMENTO');
      if (!price) return json({ error: 'L\'abbonamento online non è ancora configurato: contatta chi ti ha fornito l\'app' }, 409);
      // durante la prova la carta si inserisce subito, ma il primo addebito parte quando la prova finisce
      // deno-lint-ignore no-explicit-any
      const sub: Record<string, any> = { metadata: { pizzeria_id: pizzeria } };
      const resta = a.modo === 'prova' && a.prova_fino ? new Date(a.prova_fino).getTime() - Date.now() : 0;
      if (resta > 49 * 3600e3) sub.trial_end = Math.floor(new Date(a.prova_fino).getTime() / 1000);
      else if (resta > 0) sub.trial_period_days = 1;   // Stripe vuole almeno 48 ore di anticipo: negli ultimi 2 giorni la prova Stripe dura un giorno
      const s = await stripe('POST', '/v1/checkout/sessions', {
        mode: 'subscription', customer, locale: 'it', client_reference_id: pizzeria,
        line_items: { 0: { price, quantity: 1 } },
        subscription_data: sub, metadata: { pizzeria_id: pizzeria },
        success_url: torna('ok'), cancel_url: torna('annullato'),
      });
      return json({ url: s.url });
    }
    return json({ error: 'Azione sconosciuta' }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: (e as Error).message || 'Errore' }, 500);
  }
});
