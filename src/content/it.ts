import type { Content } from './types';

// Fonte: Docuimentazione md/CV_Claudio_Carchietti_Frontend.md, CV_Claudio_Carchietti_Full_Stack.md
// e la sezione Informazioni di LinkedIn (tradotta) in Profilo_Master_Claudio_Carchietti.md.

export const it: Content = {
  locale: 'it',
  meta: {
    title: 'Claudio Carchietti — Senior Frontend Developer',
    description:
      'Senior Frontend Developer a Milano, specializzato in Vue 3 e TypeScript su piattaforme SaaS enterprise di AI generativa, con esperienza full stack in Nuxt, NestJS e PostgreSQL.',
    ogAlt: 'Claudio Carchietti, Senior Frontend Developer',
  },
  ui: {
    skipToContent: 'Vai al contenuto',
    mainNav: 'Navigazione principale',
    languageSwitch: 'Lingua',
    switchTo: 'English',
    nav: {
      about: 'Chi sono',
      experience: 'Esperienza',
      caseStudies: 'Case study',
      skills: 'Competenze',
      cv: 'CV',
      contact: 'Contatti',
    },
    present: 'oggi',
    stack: 'Stack',
    readCaseStudy: 'Leggi il case study',
    backToHome: 'Torna alla home',
    role: 'Ruolo',
    period: 'Periodo',
    download: 'Scarica',
    pdf: 'PDF',
    photoAlt: 'Ritratto di Claudio Carchietti',
    externalLink: 'si apre in una nuova scheda',
    notFoundTitle: 'Pagina non trovata',
    notFoundText: 'La pagina che cerchi non esiste.',
    footer: 'Realizzato con Next.js e TypeScript.',
    privacy: 'Nessun cookie, nessun tracciamento.',
    privacyWithAnalytics: 'Nessun cookie: solo conteggi anonimi delle visite, con GoatCounter.',
  },
  hero: {
    title: 'Senior Frontend Developer',
    tagline: 'Vue 3, Nuxt, TypeScript · SaaS di AI generativa · Full stack con NestJS e PostgreSQL',
    profile:
      'Senior Frontend Developer specializzato in Vue 3 e TypeScript su piattaforme SaaS enterprise di AI generativa. In Contents sono il riferimento frontend del team. Ho creato da zero un gestionale full stack in Nuxt e NestJS, oggi in adozione presso Reconcilia ADR.',
    location: 'Milano',
  },
  about: {
    heading: 'Chi sono',
    paragraphs: [
      'Sviluppatore frontend focalizzato su Vue 3 e TypeScript, con la passione per i prodotti veloci, affidabili e piacevoli da usare.',
      "In Contents.com sono il riferimento frontend di una piattaforma SaaS B2B/Enterprise che genera e orchestra contenuti con l'AI generativa. Lavoro su tutto il frontend: l'architettura in un monorepo Nx con 16 domini, lo stato server con TanStack Query e Pinia, gli aggiornamenti in tempo reale via WebSocket, editor avanzati basati su Tiptap e CodeMirror e funzionalità AI come una chat con agente in streaming e un tool builder. Guido anche il nostro design system, trasformando i design Figma in componenti riutilizzabili documentati in Storybook. Il prodotto è disponibile in sette lingue, arabo da destra a sinistra compreso.",
      'Tengo alla qualità che si può verificare. Lavoro in test-driven development con Vitest, MSW, Cypress e Playwright, contribuisco a definire gli standard di sviluppo del team e partecipo attivamente a code review e mentoring.',
      "Costruisco anche prodotti full stack dall'inizio alla fine con Nuxt, NestJS e PostgreSQL, dai requisiti e dall'architettura fino al deploy.",
      "Negli ultimi tempi sto approfondendo lo sviluppo assistito dall'AI, con flussi di lavoro in cui agenti specializzati aiutano a pianificare, scrivere e rivedere il codice senza abbassare l'asticella.",
      'Mi guida la curiosità: mi piace capire come funzionano le cose, imparare di continuo e condividere quello che imparo con il team.',
    ],
  },
  experience: {
    heading: 'Esperienza',
    items: [
      {
        role: 'Frontend Developer',
        company: 'Contents',
        caseStudy: 'generative-ai-saas-frontend',
        period: '11/2022 – oggi',
        start: '2022-11',
        description:
          'Piattaforma SaaS B2B/Enterprise di generazione e orchestrazione di contenuti con AI generativa, con clienti enterprise nei settori moda, retail, elettrodomestici e bancario.',
        stack: ['Vue 3', 'TypeScript', 'Nx', 'Vite', 'TanStack Vue Query', 'Pinia', 'Vitest', 'Storybook'],
        bullets: [
          {
            title: 'Rinnovamento della piattaforma',
            text: 'dopo la manutenzione della versione in Vue 2, nel team dedicato al rinnovamento completo fin dal suo avvio: nuovo monorepo Nx, design system, architettura multi-organizzazione.',
          },
          {
            title: 'Architettura e data layer',
            text: 'monorepo Nx con 16 domini e confini di dipendenza espliciti; ho condotto il refactor multi-organizzazione e multi-workspace con TanStack Vue Query v5.',
          },
          {
            title: 'Prestazioni',
            text: "JavaScript iniziale dell'app principale ridotto del 37% (gzip) e chunk principale del 28%, suddividendo il bundle Vite e spostando l'editor fuori dal primo caricamento.",
          },
          {
            title: 'Funzionalità AI e real-time',
            text: 'Agent Chat in streaming, Tool Builder con generazione asincrona e auto-riparazione degli errori, Vector Knowledge Base via WebSocket, connettori di pubblicazione.',
          },
          {
            title: 'Design System e lingue',
            text: 'theming a token con light mode, migrazione al Design System 2.0 e DataGrid riprogettato in Storybook 9; interfaccia in 7 lingue, arabo RTL compreso.',
          },
          {
            title: 'Qualità',
            text: 'test con Vitest, MSW e Cypress, copertura dei test, CHANGELOG e gestione dei rilasci.',
          },
          {
            title: 'Leadership tecnica',
            text: 'standard di sviluppo frontend del team, code review continue e un anno di mentoring; riferimento per backend, design e prodotto.',
          },
        ],
      },
      {
        role: 'Full Stack Developer',
        company: 'Reconcilia ADR (collaborazione)',
        caseStudy: 'legaltech-case-management',
        period: '07/2026 – oggi',
        start: '2026-07',
        description: 'Gestionale web e sito pubblico per un organismo di mediazione civile.',
        stack: ['Nuxt 4', 'Vue 3', 'TypeScript', 'NestJS', 'PostgreSQL', 'Nx'],
        bullets: [
          {
            title: 'Prodotto da zero',
            text: 'analisi, sviluppo e deploy da solo: PEC, firma digitale dei verbali, incassi.',
          },
          {
            title: 'Frontend e architettura',
            text: 'SPA Nuxt con componenti in Storybook, autorizzazione in un core TypeScript condiviso con il backend, oltre 440 file di test e CI su GitHub Actions.',
          },
          {
            title: 'Sito pubblico',
            text: 'audit SEO tecnico, dati strutturati JSON-LD e nuova grafica.',
          },
        ],
      },
      {
        role: 'Full Stack Web Developer',
        company: 'Gecko Developers',
        period: '05/2022 – 10/2022',
        start: '2022-05',
        end: '2022-10',
        bullets: [
          {
            title: 'Lato tecnico',
            text: 'in un piccolo gruppo di freelance, impostazione dello stack e del flusso di lavoro; siti web per i clienti dal frontend al backend.',
          },
        ],
      },
      {
        role: 'Junior Frontend Developer',
        company: 'Nicemilk',
        period: '09/2021 – 04/2022',
        start: '2021-09',
        end: '2022-04',
        bullets: [
          {
            title: 'Siti web per i clienti',
            text: 'sviluppo in JavaScript con Nunjucks e gestione dei database.',
          },
        ],
      },
    ],
  },
  caseStudies: {
    heading: 'Case study',
    intro:
      'Due progetti più nel dettaglio: il frontend su cui lavoro ogni giorno e un prodotto full stack che ho costruito da solo.',
    items: [
      {
        slug: 'generative-ai-saas-frontend',
        title: 'Il frontend di una piattaforma SaaS di AI generativa',
        summary:
          "Il rinnovamento del frontend di Contents, piattaforma SaaS B2B/Enterprise che genera e orchestra contenuti con l'AI generativa.",
        period: '11/2022 – oggi',
        role: "Frontend Developer, nel team del rinnovamento fin dall'inizio",
        stack: [
          'Vue 3',
          'TypeScript',
          'Nx',
          'Vite',
          'TanStack Vue Query v5',
          'Pinia',
          'WebSocket',
          'Storybook 9',
          'Vitest',
          'MSW',
          'Cypress',
        ],
        highlights: ['Monorepo Nx con 16 domini', '7 lingue, arabo RTL compreso', 'Funzionalità AI in streaming'],
        sections: [
          {
            heading: 'Contesto',
            paragraphs: [
              'Contents è una piattaforma SaaS B2B/Enterprise di generazione e orchestrazione di contenuti con AI generativa, con clienti enterprise nei settori moda, retail, elettrodomestici e bancario.',
              "Ho lavorato sulla versione in Vue 2 della piattaforma e ho fatto parte fin dall'inizio del team che l'ha rinnovata: nuovo monorepo Nx, design system e architettura multi-organizzazione.",
            ],
          },
          {
            heading: 'Architettura',
            bullets: [
              {
                title: 'Monorepo Nx',
                text: '16 domini con confini di dipendenza espliciti, così ogni area del prodotto può evolvere senza invadere le altre.',
              },
              {
                title: 'Data layer',
                text: 'primo contributore del data layer con TanStack Vue Query; ho condotto il refactor multi-organizzazione e multi-workspace. Lo stato server è in TanStack Query, quello client in Pinia.',
              },
              {
                title: 'Tempo reale',
                text: 'aggiornamenti via WebSocket, usati per esempio dalla Vector Knowledge Base.',
              },
            ],
          },
          {
            heading: 'Un primo caricamento più leggero',
            paragraphs: [
              {
                lead: 'Ridurre il JavaScript iniziale senza eliminare codice.',
                text: "L'editor di testo (Tiptap) faceva parte del primo caricamento dell'app principale. Ho suddiviso il bundle Vite e spostato l'editor fuori dal caricamento iniziale: il JavaScript iniziale è sceso del 37% (gzip) e il chunk principale del 28%. Il JavaScript totale resta lo stesso; cambia quello che il browser deve scaricare prima che l'app sia utilizzabile.",
              },
              'Non ogni suddivisione serve: spostare i grafici in un chunk separato non cambiava nulla, perché la libreria dei grafici era già caricata su richiesta. Misurare ogni modifica su una build di produzione è ciò che distingue i due casi.',
            ],
          },
          {
            heading: 'Design system e lingue',
            bullets: [
              {
                title: 'Design system',
                text: 'primo contributore del design system e del suo DataGrid: theming a token con light mode, migrazione al Design System 2.0 e DataGrid riprogettato; i design Figma diventano componenti riutilizzabili documentati in Storybook 9.',
              },
              {
                title: 'Sette lingue',
                text: "l'interfaccia è in 7 lingue, arabo RTL compreso; ho portato il supporto da destra a sinistra nei componenti base: bottoni, chip, tab, campi di testo e icone.",
              },
            ],
          },
          {
            heading: 'Funzionalità AI',
            bullets: [
              { title: 'Agent Chat', text: "risposte dell'agente AI in streaming." },
              {
                title: 'Tool Builder',
                text: 'generazione asincrona con auto-riparazione degli errori.',
              },
              {
                title: 'Vector Knowledge Base',
                text: 'aggiornata in tempo reale via WebSocket.',
              },
              {
                title: 'Editor e pubblicazione',
                text: 'editor avanzati basati su Tiptap e CodeMirror e connettori di pubblicazione.',
              },
            ],
          },
          {
            heading: 'Qualità e team',
            bullets: [
              {
                title: 'Test',
                text: 'Vitest, MSW e Cypress, copertura dei test, CHANGELOG e gestione dei rilasci.',
              },
              {
                title: 'Leadership',
                text: 'standard di sviluppo frontend del team, code review continue, un anno di mentoring; sono il riferimento frontend per backend, design e prodotto.',
              },
            ],
          },
        ],
      },
      {
        slug: 'legaltech-case-management',
        title: 'Gestionale LegalTech per la mediazione civile',
        summary:
          "Un gestionale multi-tenant per Reconcilia ADR, organismo di mediazione civile, progettato e sviluppato dall'inizio alla fine come unico sviluppatore.",
        period: '07/2026 – oggi',
        role: 'Unico sviluppatore: requisiti, architettura, sviluppo e deploy',
        stack: ['NestJS', 'PostgreSQL', 'Nuxt 4', 'Vue 3', 'TypeScript', 'Nx', 'Docker', 'GitHub Actions'],
        highlights: [
          '27 decisioni architetturali documentate',
          'Oltre 440 file di test',
          'Multi-tenancy con Row Level Security',
        ],
        sections: [
          {
            heading: 'Contesto',
            paragraphs: [
              "Un gestionale web per Reconcilia ADR, organismo di mediazione civile, oggi in adozione presso l'organismo. Analisi dei requisiti, architettura, sviluppo e deploy li ho curati da solo.",
            ],
          },
          {
            heading: 'Problema e risultato',
            paragraphs: [
              {
                lead: 'Il problema.',
                text: 'Reconcilia ADR gestiva le pratiche con un software di terze parti e con strumenti fatti in casa. Le operazioni con valore legale (inviti via PEC, ricevute, verbali da far firmare a parti, avvocati e mediatore) richiedevano passaggi manuali tra programmi diversi.',
              },
              {
                lead: 'Il risultato.',
                text: 'Un gestionale unico, oggi in fase di adozione, che parte da ciò che serviva per primo alla segreteria: invio delle PEC con abbinamento automatico delle ricevute e verbali firmati digitalmente. Pratiche, anagrafiche, agenda degli incontri e incassi sono pronti come moduli da attivare passo per passo, fino a sostituire il software attuale.',
              },
            ],
          },
          {
            heading: 'Architettura',
            bullets: [
              {
                title: 'Monolite modulare',
                text: 'backend NestJS e frontend Nuxt in un monorepo Nx, attorno a un core di dominio indipendente dai framework.',
              },
              {
                title: 'Autorizzazione condivisa',
                text: 'la logica di autorizzazione è in un core TypeScript condiviso tra backend e interfaccia.',
              },
              {
                title: 'Multi-tenancy',
                text: "separazione dei dati per organismo garantita dalla Row Level Security di PostgreSQL, oltre che dal codice. Il sistema serve oggi un organismo ed è progettato per servirne più d'uno senza modifiche allo schema.",
              },
              {
                title: 'Decisioni documentate',
                text: '27 decisioni architetturali documentate (ADR).',
              },
            ],
          },
          {
            heading: 'Sicurezza e integrazioni con valore legale',
            bullets: [
              {
                title: 'Sicurezza',
                text: 'autenticazione a due fattori obbligatoria e registro attività non alterabile.',
              },
              {
                title: 'PEC',
                text: 'ricevute abbinate automaticamente via IMAP.',
              },
              {
                title: 'Firma digitale',
                text: 'verbali firmati tramite link monouso.',
              },
              {
                title: 'Job in background',
                text: 'basati su advisory lock di PostgreSQL e pattern outbox; gestione degli incassi compresa.',
              },
            ],
          },
          {
            heading: 'Una decisione difficile',
            paragraphs: [
              {
                lead: "Abbinare le ricevute PEC quando il gestore cambia l'identificativo.",
                text: "Ogni PEC inviata genera ricevute di accettazione e di consegna che hanno valore legale e vanno ricollegate alla comunicazione giusta. Il modo ovvio è confrontare il Message-ID del messaggio. Esaminando una PEC reale ho però scoperto che il gestore lo riscrive: quello originale sopravvive solo nell'intestazione X-Riferimento-Message-ID e nel file daticert.xml allegato alla ricevuta. L'abbinamento usa quindi questi due campi.",
              },
              'Una ricevuta non riconosciuta non viene scartata: finisce in una coda di "non abbinate" che la segreteria può controllare a mano. La casella è condivisa con il software attuale, quindi il sistema non può dare per scontato che ogni ricevuta sia sua.',
            ],
          },
          {
            heading: 'Qualità e operations',
            bullets: [
              { title: 'Frontend', text: 'SPA Nuxt con componenti documentati in Storybook.' },
              { title: 'Test', text: 'oltre 440 file di test, con CI su GitHub Actions.' },
              {
                title: 'Deploy',
                text: 'Docker su VPS in UE, con backup cifrati.',
              },
            ],
          },
          {
            heading: 'Metodo di lavoro',
            paragraphs: [
              'Ho sviluppato il progetto con Claude Code e una pipeline di agenti specializzati: pianificazione, implementazione divisa per livello (core di dominio, backend, frontend), test, revisione rispetto agli standard del progetto, documentazione e chiusura con CI locale e changelog. Le regole che gli agenti devono rispettare stanno in ADR e standard scritti, non nei prompt. Ogni modifica passa dagli stessi controlli automatici, e ogni decisione e ogni rilascio restano sotto la mia revisione.',
            ],
          },
          {
            heading: 'Il sito pubblico',
            paragraphs: [
              "Prima del gestionale ho curato il sito pubblico dell'organismo, reconcilia.it, rimasto su IONOS MyWebsite per non aggiungere costi e lasciare alla segreteria un pannello che già conosce.",
            ],
            bullets: [
              {
                title: 'Audit e ottimizzazione SEO',
                text: 'titoli e meta description su 14 pagine, un solo H1 per pagina, testi alternativi delle immagini.',
              },
              {
                title: 'Dati strutturati',
                text: "schema LegalService in JSON-LD, inserito via script perché l'editor della piattaforma corrompeva i blocchi ld+json.",
              },
              {
                title: 'Pulizia del tracciamento',
                text: 'eliminati un Google Tag Manager duplicato e due tag Universal Analytics obsoleti.',
              },
              { title: 'Google Search Console', text: 'proprietà attivata e intestata al cliente.' },
              { title: 'Nuova grafica e revisione dei contenuti', text: 'online dal 27/10/2026.' },
            ],
          },
        ],
      },
    ],
  },
  skills: {
    heading: 'Competenze',
    intro:
      'Frontend prima di tutto, con TypeScript end-to-end: Vue e Nuxt sul frontend, Node.js, NestJS e PostgreSQL sul backend.',
    groups: [
      { title: 'Frontend', items: 'Vue 3, TypeScript, Nuxt, Pinia, TanStack Query, Vite, Nx.' },
      {
        title: 'UI e test',
        items: 'Design System, Storybook, SCSS, RTL e i18n, accessibilità; Vitest, Playwright, Cypress.',
      },
      {
        title: 'Backend',
        items: 'Node.js, NestJS, PostgreSQL, TypeORM, API REST, OIDC e passkey; PHP, Laravel.',
      },
      {
        title: 'DevOps e AI',
        items: 'Docker, GitHub Actions, nginx, AWS; interfacce agentiche, Claude Code.',
      },
    ],
    educationHeading: 'Formazione',
    education: [{ title: 'Bootcamp Full Stack Web Developer', text: 'Boolean Careers · 2021' }],
    languagesHeading: 'Lingue',
    languages: 'Italiano madrelingua e Inglese B2',
  },
  cv: {
    heading: 'Scarica il CV',
    intro: 'Due versioni, ciascuna in italiano e in inglese.',
    frontend: 'CV Frontend',
    fullstack: 'CV Full Stack',
  },
  contact: {
    heading: 'Contatti',
    intro: 'Il modo più rapido per contattarmi è la email. Mi trovi anche su LinkedIn e GitHub.',
    email: 'Email',
  },
};
