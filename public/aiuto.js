// Spiegazioni dell'app: usate dai "?" nell'area pizzeria e dal glossario della guida (guida.html).
// id = ancora nel glossario (guida.html#g-id); l = titoli o etichette dell'area pizzeria a cui si aggancia il "?";
// scheda = solo in quella scheda delle Impostazioni; sez = capitolo della guida dove se ne parla; d = spiegazione; es = esempio.
window.AIUTO = [
  // ---------- la serata ----------
  { id: 'coda-forno', t: 'Coda forno', l: ['Coda forno'], sez: 'serata',
    d: 'Tutti gli ordini da preparare, da qualsiasi canale arrivino, in ordine di orario: quello in alto è il prossimo. Si aggiorna da sola e suona quando arriva un ordine nuovo.',
    es: 'Alle 20:30 il cartellino di Giulia è in alto: il pizzaiolo tocca Inizia e poi il suo nome.' },
  { id: 'prossimi-60', t: 'Prossimi 60 minuti', l: ['Tutti i forni, prossimi 60 minuti'], sez: 'serata',
    d: 'Quanto è pieno il forno nella prossima ora, quarto d\'ora per quarto d\'ora. Serve per capire a colpo d\'occhio quando arriva il picco.' },
  { id: 'stati-ordine', t: 'Stati di un ordine', l: [], sez: 'serata',
    d: 'Ricevuto (in coda) → In preparazione (dopo Inizia) → Pronto (dopo Segna pronto) → Ritirato, Servito o Consegnato. Si avanza con un solo pulsante sul cartellino; il cliente vede ogni passaggio sul telefono.' },
  { id: 'ritardo', t: 'Siamo in ritardo', l: [], sez: 'serata',
    d: 'Avviso della Coda forno quando le pizze escono dopo l\'orario previsto. Gli orari dei nuovi clienti si allungano di conseguenza, e chi aveva già ordinato vede il nuovo orario sulla pagina del suo ordine.' },
  { id: 'comanda', t: 'Comanda e scontrino', l: [], sez: 'serata',
    d: 'Lo scontrino è l\'ordine intero con i prezzi. La comanda è il foglio per chi prepara, senza prezzi: una per reparto (forno, fritti, bevande).' },
  { id: 'copia', t: 'COPIA', l: [], sez: 'serata',
    d: 'Quando ristampi un ordine già stampato, il foglio porta la scritta *** COPIA ***: così in cucina nessuno lo prepara due volte.' },
  { id: 'nuovo-ordine', t: 'Nuovo ordine (banco e telefono)', l: [], sez: 'banco',
    d: 'Dalla Coda forno, + Nuovo ordine apre la pagina ordini in modalità banco: scegli Al banco o Al telefono, cerchi il cliente per cognome, nome o numero e inserisci le pizze. L\'ordine entra nella stessa coda di quelli online, al suo posto in fila.',
    es: '"Sono la signora Bianchi, le solite due": scrivi Bianchi, tocchi Anna Bianchi, aggiungi le 2 Capricciose famiglia, scegli le 20:30. Meno di 30 secondi.' },
  { id: 'cliente-salvato', t: 'Quando un cliente viene salvato', l: [], sez: 'banco',
    d: 'Un cliente entra nell\'elenco Clienti quando l\'ordine ha un numero di telefono. Da quel momento lo ritrovi con la ricerca, accumula timbri e riceve le offerte.' },

  // ---------- il cliente ----------
  { id: 'orario-ritiro', t: 'Orario di ritiro', l: [], sez: 'cliente',
    d: 'L\'app calcola l\'orario guardando il forno, i pizzaioli e gli ordini già confermati. Il cliente lo vede prima di confermare; dopo non cambia più, anche se ordinano altri clienti.' },
  { id: 'orario-scelto', t: 'Orario scelto dal cliente', l: [], sez: 'cliente',
    d: 'Se il cliente sceglie un\'ora più tardi di quella proposta, il suo posto nel forno a quell\'ora resta riservato. Se è già pieno, l\'app prova a infornare fino a 5 minuti prima; se non c\'è proprio posto, il cliente vede l\'ora vera prima di confermare.',
    es: 'L\'app propone le 20:30, Marta sceglie le 21:30: le sue pizze entrano in forno verso le 21:20, e chi ordina dopo non le prende il posto.' },
  { id: 'ordine-intero', t: 'Un ordine non si spezza', l: [], sez: 'cliente',
    d: 'Le pizze di uno stesso ordine vanno in forno una infornata dietro l\'altra, senza un altro ordine in mezzo. Se non entrano tutte prima di un ordine già prenotato, vanno tutte dopo.' },
  { id: 'turno', t: 'Turno in diretta', l: [], sez: 'cliente',
    d: 'Dopo l\'ordine il cliente segue sul telefono Ricevuto → In preparazione → Pronto (o In viaggio), con quante pizze ci sono davanti. Con "Avvisami" riceve una notifica quando è pronto.' },
  { id: 'meta-e-meta', t: 'Più gusti in una pizza', l: [], sez: 'cliente',
    d: 'Il cliente sceglie più gusti nella stessa pizza: fino a 2 nella normale (metà e metà) e fino a 4 nella famiglia, se lo imposti nei formati. Ogni gusto si può modificare a parte e il prezzo si calcola da solo.' },
  { id: 'crea-pizza', t: 'Crea la tua pizza', l: [], sez: 'cliente',
    d: 'Il cliente parte dalla base e sceglie gli ingredienti uno per uno, vedendo il prezzo che sale. Il prezzo della base si imposta in Listino → Pizza personalizzata.' },
  { id: 'conto-diviso', t: 'Conto diviso', l: [], sez: 'cliente',
    d: 'Con più pizze nel carrello compare Dividi il conto: in parti uguali o per nome, con quello che ognuno ha preso. È solo un calcolo per il gruppo: l\'ordine e il pagamento restano uno.' },
  { id: 'totem', t: 'Totem nel locale', l: ['Totem nel locale'], sez: 'impostazioni',
    d: 'Un tablet al banco dove il cliente ordina da solo, come dal telefono. Il link contiene una chiave segreta: aprilo solo sul tablet, non pubblicarlo.' },
  { id: 'link-ordini', t: 'Link della pagina ordini', l: ['Ordini online', 'Link da condividere'], sez: 'impostazioni',
    d: 'Il link (e il QR) della tua pagina ordini: mettilo su Instagram, Facebook, Google, sul volantino e sulla vetrina. Chi lo apre ordina senza scaricare app.' },

  // ---------- impostazioni: pizzeria ----------
  { id: 'dati-pizzeria', t: 'Dati della pizzeria', l: ['Dati della pizzeria'], sez: 'impostazioni',
    d: 'Nome, orari di apertura e chiusura, giorno di chiusura e fino a quanti giorni prima si può prenotare. Gli orari decidono quando il cliente può scegliere il ritiro.' },
  { id: 'orari', t: 'Apertura e chiusura', l: ['Apertura', 'Chiusura'], sez: 'impostazioni',
    d: 'Le ore in cui la pizzeria prepara le pizze. Il cliente può scegliere un orario solo in questa fascia.',
    es: 'Apertura 18:30, chiusura 23:00.' },
  { id: 'giorni-prenotazione', t: 'Prenotazioni fino a quanti giorni prima', l: ['Prenotazioni fino a quanti giorni prima'], sez: 'impostazioni',
    d: 'Quanto in anticipo un cliente può ordinare.', es: 'Con 2 il venerdì si può già ordinare per domenica.' },
  { id: 'giorno-chiusura', t: 'Giorno di chiusura settimanale', l: ['Giorno di chiusura settimanale'], sez: 'impostazioni',
    d: 'Il giorno in cui sei chiuso: quel giorno nessuno può scegliere un orario.' },
  { id: 'prenotazioni-bloccate', t: 'Prenotazioni bloccate', l: ['Prenotazioni bloccate'], sez: 'impostazioni',
    d: 'Chiudi una fascia oraria di un giorno preciso: in quella fascia nessuno può scegliere ritiro o consegna. Chi è seduto al tavolo ordina lo stesso.',
    es: 'Sabato dalle 20:00 alle 21:00, se hai la sala piena per una festa.' },

  // ---------- forni e formati ----------
  { id: 'forni', t: 'Forni', l: ['Forni'], sez: 'impostazioni',
    d: 'Ogni forno con i suoi posti e i suoi pizzaioli. Da qui l\'app capisce quante pizze puoi fare in ogni momento e calcola l\'orario di ogni ordine.' },
  { id: 'posti-forno', t: 'Posti del forno', l: ['Posti'], scheda: 'forno', sez: 'impostazioni',
    d: 'Quante pizze normali entrano insieme nel forno.', es: 'Un forno da 6 posti: 6 normali, oppure 3 famiglia se la famiglia occupa 2 posti.' },
  { id: 'pizzaioli-solito', t: 'Pizzaioli di solito', l: ['Pizzaioli di solito'], sez: 'impostazioni',
    d: 'Quante persone stendono e condiscono le pizze per quel forno. Più pizzaioli = più pizze preparate insieme sul bancone.' },
  { id: 'pizzaioli-ore', t: 'Pizzaioli in certe ore', l: ['Pizzaioli in certe ore'], sez: 'impostazioni',
    d: 'Se nelle ore di punta lavorano più pizzaioli, scrivilo qui: l\'app accetta più pizze in quella fascia.', es: '3 pizzaioli dalle 20:00 alle 21:30.' },
  { id: 'uso-forno', t: 'Prepara le pizze per', l: ['Prepara le pizze per'], sez: 'impostazioni',
    d: 'Se un forno lavora per tutti, solo per i tavoli in sala o solo per asporto e consegne.' },
  { id: 'margine', t: 'Margine di sicurezza', l: ['Margine', 'Margine di sicurezza (min)'], sez: 'impostazioni',
    d: 'Minuti che l\'app aggiunge a ogni orario promesso, per stare larghi con gli imprevisti.', es: 'Con 5 minuti, pizze che escono alle 20:25 si promettono per le 20:30.' },
  { id: 'formati', t: 'Formati', l: ['Formati'], sez: 'impostazioni',
    d: 'Le misure delle pizze (normale, famiglia, baby…), ognuna con i suoi tempi, i posti che occupa nel forno e quanti gusti si possono mettere.' },
  { id: 'preparazione', t: 'Preparazione (min)', l: ['Preparazione (min)'], sez: 'impostazioni',
    d: 'Minuti per stendere e condire una pizza di quel formato, prima di infornarla.', es: 'Normale 2 minuti, famiglia 3.' },
  { id: 'cottura', t: 'Cottura (min)', l: ['Cottura (min)'], sez: 'impostazioni',
    d: 'Minuti in forno per una pizza di quel formato.', es: 'Forno a legna: normale 2 minuti; forno elettrico: 6.' },
  { id: 'posti-formato', t: 'Posti nel forno', l: ['Posti nel forno'], sez: 'impostazioni',
    d: 'Quanti posti di pizza normale occupa questo formato nel forno.', es: 'Famiglia = 2: dove entrano 6 normali entrano 3 famiglia.' },
  { id: 'moltiplicatore', t: '× aggiunte', l: ['× aggiunte'], sez: 'impostazioni',
    d: 'Per quanto si moltiplica il prezzo di un ingrediente aggiunto su questo formato.', es: 'Prosciutto aggiunto 1,50 €: sulla famiglia con × 2 costa 3,00 €.' },
  { id: 'gusti-max', t: 'Gusti, fino a', l: ['Gusti, fino a'], sez: 'impostazioni',
    d: 'Quanti gusti il cliente può mettere in una pizza di questo formato: 1 = intera, 2 = metà e metà, 4 = fino a quattro gusti.' },
  { id: 'suppl-gusti', t: 'Supplemento più gusti', l: ['Suppl. più gusti €'], sez: 'impostazioni',
    d: 'Euro in più quando il cliente sceglie 2 o più gusti nella stessa pizza. Lo vede prima di ordinare. Lascia 0 se non lo fai pagare.' },

  // ---------- persone ----------
  { id: 'pizzaioli', t: 'Pizzaioli', l: ['Pizzaioli'], sez: 'impostazioni',
    d: 'I nomi di chi prepara. Quando un ordine inizia, il pizzaiolo tocca il suo nome: in Produttività vedi chi ha preparato cosa e in quanto tempo.' },
  { id: 'accessi', t: 'Accessi all\'area pizzeria', l: ['Accessi all\'area pizzeria', 'Ruolo'], sez: 'impostazioni',
    d: 'Chi può entrare nell\'area pizzeria. Il titolare vede tutto; un accesso Banco (tablet del forno, telefono del cameriere) vede la Coda forno e la Sala, senza incassi, clienti e impostazioni. La persona si registra prima con la sua email, poi la aggiungi qui.' },
  { id: 'due-passaggi', t: 'Verifica in due passaggi', l: ['Verifica in due passaggi'], sez: 'impostazioni',
    d: 'Dopo la password l\'app chiede un codice di 6 cifre generato dal telefono (Google Authenticator o simili). Consigliata per il titolare, che vede incassi e dati dei clienti.' },

  // ---------- sala ----------
  { id: 'ordini-tavolo', t: 'Ordini al tavolo', l: ['Ordini al tavolo', 'Accetta ordini dai tavoli'], sez: 'sala',
    d: 'Ogni tavolo ha un suo QR: chi è seduto lo inquadra e ordina dal telefono. L\'ordine entra nella coda del forno con il nome del tavolo e si paga alla cassa.' },
  { id: 'tavoli', t: 'Tavoli', l: ['Tavoli'], sez: 'sala',
    d: 'I tavoli del locale con nome, posti e forma. Nella scheda Sala li vedi sulla pianta e con "Sposta i tavoli" li metti dove sono davvero.' },
  { id: 'qr-tavolo', t: 'QR del tavolo', l: ['QR'], sez: 'sala',
    d: 'Il codice da stampare e mettere sul tavolo. Se togli la spunta Attivo a un tavolo, il suo QR smette di funzionare.' },
  { id: 'stati-tavolo', t: 'Colori dei tavoli', l: [], sez: 'sala',
    d: 'Verde libero, rosso occupato, blu prenotato, giallo conto chiesto, grigio da pulire. Il tavolo diventa occupato da solo quando arriva un ordine dal suo QR.' },
  { id: 'aspetta-cameriere', t: 'Da prendere l\'ordine', l: [], sez: 'sala',
    d: 'Un tavolo segnato Occupato che dopo 5 minuti non ha ancora ordinato lampeggia in arancione con i minuti di attesa. Si spegne appena arriva l\'ordine.' },
  { id: 'ordine-cameriere', t: 'Ordina per questo tavolo', l: [], sez: 'sala',
    d: 'Il cameriere tocca il tavolo nella Sala e poi + Ordina per questo tavolo: inserisce le pizze senza scrivere nomi e dopo l\'invio torna da solo alla pianta.' },

  // ---------- listino ----------
  { id: 'listino', t: 'Listino delle pizze', l: ['Listino delle pizze'], sez: 'impostazioni',
    d: 'Le pizze divise in categorie che si aprono con un tocco. Per ogni pizza: prezzo per formato, ingredienti, categoria. Se una pizza non si fa in un formato, lascia vuoto quel prezzo.' },
  { id: 'categorie', t: 'Categorie delle pizze', l: [], sez: 'impostazioni',
    d: 'I gruppi del listino come sul menu di carta (Classiche, Bianche, Piccanti…). Il cliente li vede nell\'ordine che scegli con le frecce. Eliminando una categoria le pizze restano, senza categoria.' },
  { id: 'pizza-pers', t: 'Pizza personalizzata', l: ['Pizza personalizzata', 'Base sempre inclusa'], sez: 'impostazioni',
    d: 'Il prezzo della base per ogni formato e cosa include (per esempio "pomodoro e fior di latte"). Il cliente poi aggiunge gli ingredienti che vuole, al loro prezzo.' },
  { id: 'prezzo-base', t: 'Prezzo base', l: ['Prezzo base normale (€)', 'Prezzo base famiglia (€)', 'Prezzo base baby (€)'], sez: 'impostazioni',
    d: 'Quanto costa la base della pizza personalizzata in quel formato, prima degli ingredienti scelti dal cliente.' },
  { id: 'allergeni-base', t: 'Allergeni della base', l: ['Allergeni della base'], sez: 'impostazioni',
    d: 'Gli allergeni sempre presenti nella base (per esempio glutine dell\'impasto, latte della mozzarella).' },
  { id: 'piu-gusti-prezzo', t: 'Prezzo della pizza a più gusti', l: ['Pizze a più gusti', 'Prezzo della pizza a più gusti'], sez: 'impostazioni',
    d: 'Come si calcola il prezzo di una pizza con più gusti: quello del gusto più caro, oppure la media dei gusti scelti.', es: 'Metà Margherita (6 €) e metà Diavola (7,50 €): 7,50 € col più caro, 6,75 € con la media.' },
  { id: 'ingredienti-tolti', t: 'Ingredienti tolti', l: ['Ingredienti tolti'], sez: 'impostazioni',
    d: 'Se attivo, quando il cliente toglie un ingrediente da una pizza del listino il prezzo scende del costo di quell\'ingrediente.' },

  // ---------- altro menu e reparti ----------
  { id: 'altro-menu', t: 'Altro menu', l: ['Altro menu'], sez: 'impostazioni',
    d: 'Bibite, fritti, dolci e tutto quello che non è pizza: categorie con icona, prodotti con prezzo e spunta Disponibile. Questi prodotti non occupano il forno.' },
  { id: 'reparti', t: 'Reparti e monitor della cucina', l: ['Reparti e monitor della cucina', 'Monitor'], sez: 'reparti',
    d: 'Se fritti o bevande li prepara un\'altra persona, crea un reparto e scegli quali categorie prepara. Il reparto ha un monitor (un link da aprire su un tablet) che dice a che ora iniziare ogni cosa per essere pronti insieme alle pizze.' },
  { id: 'minuti-reparto', t: 'Minuti di solito', l: ['Minuti di solito'], sez: 'reparti',
    d: 'Il tempo di preparazione usato per i prodotti di quel reparto che non hanno minuti propri.', es: 'Friggitoria: 6 minuti.' },
  { id: 'minuti-prodotto', t: 'Minuti del prodotto', l: ['Minuti'], sez: 'reparti',
    d: 'Il tempo per preparare quel prodotto nel suo reparto. Vuoto = i minuti del reparto.', es: 'Patatine 4, supplì 6: il monitor dice di iniziare i supplì 2 minuti prima.' },

  // ---------- ingredienti ----------
  { id: 'ingredienti', t: 'Ingredienti', l: ['Ingredienti'], scheda: 'ingredienti', sez: 'impostazioni',
    d: 'Gli ingredienti che il cliente può aggiungere o togliere, con prezzo e allergeni. Il prezzo vale su una pizza normale; sulla famiglia si moltiplica per "× aggiunte". Non cambia i prezzi del listino.' },
  { id: 'disponibile', t: 'Disponibile', l: ['Disponibile'], sez: 'impostazioni',
    d: 'Togli la spunta quando qualcosa finisce: sparisce dalle scelte del cliente e le pizze che lo usano risultano non disponibili finché non la rimetti.' },
  { id: 'allergeni', t: 'Allergeni', l: ['Allergeni'], sez: 'impostazioni',
    d: 'I 14 allergeni di legge. L\'app li propone dal nome dell\'ingrediente: controllali e poi tocca "Ho controllato: mostrali ai clienti". Prima di questa conferma i clienti non li vedono.' },
  { id: 'impasti', t: 'Impasti', l: ['Impasti', 'Sovrapprezzo €'], sez: 'impostazioni',
    d: 'Gli impasti che il cliente può scegliere (classico, integrale, ai cereali…) con l\'eventuale sovrapprezzo.', es: 'Integrale +1,00 €.' },

  // ---------- consegna ----------
  { id: 'consegna', t: 'Consegna a domicilio', l: ['Consegna attiva', 'Consegna a domicilio'], sez: 'consegna',
    d: 'Con la consegna attiva il cliente può chiedere le pizze a casa. Online paga con carta (serve Stripe); al telefono paga al rider.' },
  { id: 'costo-consegna', t: 'Costo di consegna', l: ['Costo', 'Costo di consegna (€)', 'Gratis da quante pizze', 'Gratis da un ordine di (€)'], sez: 'consegna',
    d: 'Quanto paga il cliente per la consegna, e da quante pizze o da quale spesa diventa gratis. Il cliente vede quanto gli manca.', es: '2 €, gratis da 3 pizze o da 30 €.' },
  { id: 'viaggio', t: 'Minuti di viaggio', l: ['Dove e quanto ci vuole', 'Minuti di viaggio (solo andata)'], sez: 'consegna',
    d: 'Quanto ci mette il rider ad arrivare dal cliente, solo andata. L\'app conta andata e ritorno per sapere quando il rider è di nuovo libero.' },
  { id: 'tra-consegne', t: 'Minuti tra una consegna e l\'altra', l: ['Minuti tra una consegna e l\'altra'], sez: 'consegna',
    d: 'Se il rider parte con più consegne insieme, il tempo medio tra una consegna e la successiva. Vuoto = 5 minuti.' },
  { id: 'cap', t: 'CAP in cui consegni', l: ['CAP in cui consegni'], sez: 'consegna',
    d: 'I codici postali serviti. Vuoto = qualsiasi indirizzo.' },
  { id: 'rider-numero', t: 'Rider di solito', l: ['Rider', 'Rider di solito', 'Rider in certe ore'], sez: 'consegna',
    d: 'Quanti rider lavorano, di solito e nelle ore di punta. L\'app non promette più consegne di quante i rider ne possono fare.' },
  { id: 'i-tuoi-rider', t: 'I tuoi rider', l: ['I tuoi rider'], sez: 'consegna',
    d: 'Ogni rider ha un link personale da aprire sul telefono, senza password: vede le sue consegne, tocca Parto e Consegnato e segna l\'incasso. Togliendo Attivo il suo link smette di funzionare.' },
  { id: 'assegna-solo', t: 'Assegna da solo', l: ['Assegna da solo'], sez: 'consegna',
    d: 'Ogni ordine pronto va al rider con meno consegne in corso. Senza spunta lo sceglie il banco, oppure il rider tocca "Prendo io".' },
  { id: 'rider-pos', t: 'I rider hanno il POS', l: ['I rider hanno il POS'], sez: 'consegna',
    d: 'Spunta solo se dai ai rider un POS portatile: chi non ha pagato online potrà pagare alla porta anche con carta. Senza spunta il rider vede solo "Pagato in contanti".' },
  { id: 'margine-consegna', t: 'Margine prima della partenza', l: ['Margine di sicurezza anche prima della partenza del rider'], sez: 'consegna',
    d: 'Con la spunta il rider parte qualche minuto dopo l\'uscita dal forno (il margine di sicurezza). Senza spunta parte appena le pizze escono: il cliente le riceve prima, ma senza margine per gli imprevisti.' },
  { id: 'tempi-veri', t: 'Tempi veri del rider', l: [], sez: 'consegna',
    d: 'Quando il rider usa la sua pagina, l\'app conta dall\'ora in cui tocca Parto e stima il ritorno con il tempo che ci ha messo ad arrivare. Più consegne partite insieme sono un solo giro.' },

  // ---------- stampa e pagamenti ----------
  { id: 'stampa', t: 'Stampa su questo dispositivo', l: ['Stampa su questo dispositivo', 'Stampa da sola ogni nuovo ordine', 'Cosa stampare'], sez: 'serata',
    d: 'Sul computer collegato alla stampante, attiva la stampa automatica: ogni ordine si stampa appena arriva (quelli online appena pagati). Scegli scontrino, comande per reparto o tutti e due. Se più dispositivi la hanno attiva, ogni ordine esce una volta sola.' },
  { id: 'ristampe', t: 'Ristampe', l: ['Ristampe'], sez: 'serata',
    d: 'Il pulsante Stampa sul cartellino ristampa quando vuoi; dalla seconda volta il foglio porta *** COPIA ***.' },
  { id: 'kiosk', t: 'Stampare senza conferma', l: ['Stampare senza la finestra di conferma'], sez: 'serata',
    d: 'Su Windows con Chrome: stampante termica predefinita, collegamento a Chrome con --kiosk-printing aggiunto in Destinazione, e Chrome aperto da quel collegamento. Se serve te lo sistemiamo noi.' },
  { id: 'pagamenti', t: 'Pagamenti online', l: ['Pagamenti online', 'Conto Stripe'], sez: 'impostazioni',
    d: 'Collega Stripe per far pagare con carta, Apple Pay, Google Pay o PayPal. I soldi arrivano direttamente sul conto della pizzeria. Senza Stripe si paga al ritiro.' },
  { id: 'modo-pagamento', t: 'Pagamento per gli ordini online', l: ['Pagamento per gli ordini online'], sez: 'impostazioni',
    d: 'Solo al ritiro (contanti o POS in pizzeria), il cliente sceglie, oppure sempre online: in quel caso l\'ordine entra in coda solo dopo il pagamento.' },
  { id: 'abbonamento', t: 'Abbonamento', l: ['Abbonamento a Prenota la Pizza'], sez: 'faq',
    d: 'Dopo i 15 giorni di prova l\'abbonamento è mensile con carta. Qui vedi lo stato, cambi la carta, scarichi le ricevute o disdici.' },

  // ---------- cassa, clienti, fedeltà ----------
  { id: 'cassa', t: 'Cassa', l: ['Cassa', 'Serata del'], sez: 'cassa',
    d: 'Quanto hai incassato nella serata (dalle 5 del mattino alle 5 del giorno dopo): contanti, POS e online, ordini senza incasso segnato, contanti dei rider, canali e più venduti. In fondo la chiusura di cassa e il file per il commercialista.' },
  { id: 'chiusura-cassa', t: 'Chiusura di cassa', l: [], sez: 'cassa',
    d: 'Conta i contanti nel cassetto senza il fondo cassa e scrivili in Contanti contati: l\'app mostra la differenza con quanto risulta incassato. Aggiungi una nota e salva. Non è un documento fiscale.' },
  { id: 'clienti', t: 'Clienti', l: ['Clienti'], sez: 'cassa',
    d: 'I clienti salvati con ordini, spesa, ultimo ordine e timbri. Filtri per consenso WhatsApp e per chi non ordina da un po\'; da ognuno apri WhatsApp con un messaggio già pronto.' },
  { id: 'timbri', t: 'Timbri', l: ['Timbri'], sez: 'cassa',
    d: 'I timbri della tessera fedeltà accumulati dal cliente: ogni pizza ordinata vale un timbro.' },
  { id: 'pizze-clienti', t: 'Le pizze dei clienti', l: ['Le pizze dei clienti', 'La pizza del cliente'], sez: 'cassa',
    d: 'Le pizze personalizzate ordinate più spesso. Con Metti in listino diventano una pizza del menu con il nome di chi l\'ha inventata.', es: '"La pizza di Marta".' },
  { id: 'produttivita', t: 'Produttività', l: ['Produttività', 'Per pizzaiolo'], sez: 'cassa',
    d: 'Quanti ordini ha preparato ogni pizzaiolo, il tempo medio da Inizia a Segna pronto e quanti ordini sono usciti dopo l\'orario promesso. Oggi, ieri, 7 o 30 giorni.' },
  { id: 'tempo-medio', t: 'Tempo medio per ordine', l: ['Tempo medio per ordine', 'tempo medio per ordine', 'Minuti per pizza'], sez: 'cassa',
    d: 'I minuti tra Inizia e Segna pronto, in media per ordine e per singola pizza.' },
  { id: 'in-ritardo', t: 'In ritardo', l: ['In ritardo', 'in ritardo'], sez: 'cassa',
    d: 'Gli ordini pronti dopo l\'orario promesso al cliente.' },
  { id: 'fedelta', t: 'Fedeltà e offerte', l: ['Fedeltà e offerte'], sez: 'cassa',
    d: 'Le offerte per far tornare i clienti: attivi solo quelle che vuoi. I clienti si riconoscono dal telefono; se un ordine ha diritto a più sconti si applica il più conveniente. Al tavolo non valgono.' },
  { id: 'tessera', t: 'Tessera a timbri', l: ['Tessera a timbri', 'Pizze per un omaggio'], sez: 'cassa',
    d: 'Ogni pizza ordinata vale un timbro; alla soglia il cliente ha in omaggio la pizza meno cara dell\'ordine.', es: 'Soglia 10: ogni 10 pizze una è gratis.' },
  { id: 'tessera-telefono', t: 'Tessera legata al telefono', l: ['Tessera legata al telefono'], sez: 'cassa',
    d: 'Timbri, premi e sconti valgono solo dal telefono con cui il cliente si è registrato. Un telefono nuovo si abilita ritirando di persona un ordine fatto da lì, o dalla pagina Clienti.' },
  { id: 'biometria', t: 'Face ID o impronta', l: ['Face ID o impronta'], sez: 'cassa',
    d: 'Per usare timbri e sconti il cliente conferma che è lui con Face ID o impronta del suo telefono. Volto e impronta restano sul telefono.' },
  { id: 'timbri-doppi', t: 'Timbri doppi', l: ['Timbri doppi nei giorni lenti'], sez: 'cassa',
    d: 'Nei giorni che scegli ogni pizza vale due timbri.', es: 'Il martedì, per riempire una sera lenta.' },
  { id: 'fasce-tranquille', t: 'Sconto nelle fasce tranquille', l: ['Sconto nelle fasce tranquille'], sez: 'cassa',
    d: 'Sconto a chi sceglie di ritirare quando il forno è meno pieno: sposta ordini dalle ore di punta.', es: '−10% dalle 18:00 alle 19:00.' },
  { id: 'porta-amico', t: 'Porta un amico', l: ['Porta un amico', 'Sconto e credito (€)'], sez: 'cassa',
    d: 'Ogni cliente ha un codice da condividere: l\'amico ha uno sconto sul primo ordine e chi l\'ha invitato riceve lo stesso credito.', es: '3 € a lui e 3 € a te.' },
  { id: 'ci-manchi', t: 'Ci manchi', l: ['Ci manchi', 'Dopo quanti giorni', 'Sconto %'], sez: 'cassa',
    d: 'Sconto automatico per chi non ordina da un certo numero di giorni.', es: '−15% dopo 30 giorni senza ordini.' },
  { id: 'codici-sconto', t: 'Codici sconto', l: ['Codici sconto', 'Codice', 'Usi massimi', 'Ordine minimo €', 'Scadenza'], sez: 'cassa',
    d: 'Codici da scrivere su volantini, social o per una serata, con valore, spesa minima, scadenza e numero massimo di usi.', es: 'PIZZA5: 5 € su almeno 25 €.' },
  { id: 'whatsapp', t: 'Messaggi WhatsApp', l: ['Messaggi WhatsApp', 'Offerta o novità'], sez: 'cassa',
    d: 'I testi pronti che si aprono in WhatsApp quando contatti un cliente dalla pagina Clienti. Solo ai clienti che hanno dato il consenso.' },

  // ---------- account ----------
  { id: 'prova', t: 'Prova gratuita', l: [], sez: 'inizia',
    d: '15 giorni gratis, senza carta di credito, con ordini veri. La attivi da prenota-pizza.onrender.com/gestione.html?prova=1.' },
  { id: 'sospeso', t: 'Area gestione pizzeria bloccata', l: [], sez: 'faq',
    d: 'Se l\'account è sospeso l\'area pizzeria mostra solo questa schermata e non arrivano ordini. Listino, clienti e impostazioni restano salvati: alla riattivazione ritrovi tutto.' }
];

// ---------- video della guida: uno per ogni scheda ----------
window.VIDEO = {
  coda: 'La Coda forno', banco: 'Ordini al banco e al telefono', sala: 'La Sala', cassa: 'La Cassa', clienti: 'I Clienti', prod: 'La Produttività',
  cliente: 'Come ordina il cliente', rider: 'La pagina del rider', monitor: 'Il monitor del reparto',
  imp_pizzeria: 'Impostazioni: Pizzeria', imp_forno: 'Impostazioni: Forni e formati', imp_persone: 'Impostazioni: Pizzaioli e accessi', imp_sala: 'Impostazioni: Sala e tavoli',
  imp_listino: 'Impostazioni: Listino', imp_menu: 'Impostazioni: Altro menu e reparti', imp_ingredienti: 'Impostazioni: Ingredienti e impasti',
  imp_consegna: 'Impostazioni: Consegna a domicilio', imp_stampa: 'Impostazioni: Stampa', imp_pagamenti: 'Impostazioni: Pagamenti',
  imp_abbonamento: 'Impostazioni: Abbonamento', imp_offerte: 'Impostazioni: Fedeltà e offerte', imp_whatsapp: 'Impostazioni: Messaggi WhatsApp'
};
window.videoSrc = id => (location.pathname.includes('/guida/') ? '' : 'guida/') + 'video/' + id + '.mp4';
window.apriVideo = function (id) {
  document.getElementById('video-pop')?.remove();
  const t = window.VIDEO[id]; if (!t) return;
  const prima = document.activeElement;
  const d = document.createElement('div'); d.id = 'video-pop'; d.className = 'video-ombra';
  d.innerHTML = `<div class="video-card" role="dialog" aria-modal="true" aria-label="Video: ${t.replace(/"/g, '&quot;')}">
    <div class="video-testa"><b>▶ ${t.replace(/</g, '&lt;')}</b><button type="button" class="video-x" aria-label="Chiudi il video">×</button></div>
    <video src="${window.videoSrc(id)}" controls autoplay playsinline preload="auto"></video></div>`;
  const chiudi = () => { d.querySelector('video')?.pause(); d.remove(); removeEventListener('keydown', tasto, true); prima?.focus?.(); };
  const tasto = e => { if (e.key === 'Escape') { e.stopPropagation(); chiudi(); } };
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.video-x')) chiudi(); });
  addEventListener('keydown', tasto, true);
  document.body.appendChild(d); d.querySelector('.video-x').focus();
};
(function () {
  const css = `.video-ombra{position:fixed;inset:0;z-index:9999;background:rgba(20,14,10,.72);display:flex;align-items:center;justify-content:center;padding:16px}
  .video-card{background:#fff;border-radius:14px;overflow:hidden;width:min(1000px,100%);box-shadow:0 20px 60px rgba(0,0,0,.4)}
  .video-testa{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;font:600 15px/1.3 system-ui,sans-serif;color:#2b1d14}
  .video-x{border:0;background:#f3ede6;color:#2b1d14;width:34px;height:34px;border-radius:50%;font-size:22px;line-height:1;cursor:pointer}
  .video-card video{display:block;width:100%;aspect-ratio:16/9;background:#000;max-height:calc(100vh - 90px)}
  .video-btn{display:inline-flex;align-items:center;gap:6px;border:1px solid #c9b8a6;background:#fff8ef;color:#8a2c14;border-radius:999px;padding:4px 12px;font:600 13px/1.4 system-ui,sans-serif;cursor:pointer;vertical-align:middle;white-space:nowrap}
  .video-btn:hover{background:#ffeed8}`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  document.addEventListener('click', e => { const b = e.target.closest('[data-video]'); if (b) { e.preventDefault(); window.apriVideo(b.dataset.video); } });
})();
