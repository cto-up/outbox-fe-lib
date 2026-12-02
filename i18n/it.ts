export default {
  home: {
    title: "Messaggi outbox",
  },
  empty: "Nessun messaggio outbox",
  refresh: "Aggiorna outbox",
  filters: {
    allStatuses: "Tutti gli stati",
    eventType: "Tipo di evento…",
    tenant: "ID organizzazione…",
  },
  status: {
    pending: "In attesa",
    sent: "Inviato",
    failed: "Non riuscito",
    dead: "Scartato",
  },
  fields: {
    status: "Stato",
    eventType: "Tipo di evento",
    targetUrl: "URL di destinazione",
    attempts: "Tentativi",
    lastError: "Ultimo errore",
    tenant: "Organizzazione",
    created: "Creato",
    nextRetry: "Prossimo tentativo",
  },
  actions: {
    retry: {
      label: "Riprova ora",
      success: "Nuovo tentativo avviato",
    },
    delete: {
      label: "Elimina",
      title: "Elimina messaggio outbox",
      confirm:
        'Eliminare "%{name}"? Questa operazione non può essere annullata.',
      success: "Messaggio eliminato",
    },
  },
};
