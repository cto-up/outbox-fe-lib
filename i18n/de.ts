export default {
  home: {
    title: "Outbox-Nachrichten",
  },
  empty: "Keine Outbox-Nachrichten",
  refresh: "Outbox aktualisieren",
  filters: {
    allStatuses: "Alle Status",
    eventType: "Ereignistyp…",
    tenant: "Organisations-ID…",
  },
  status: {
    pending: "Ausstehend",
    sent: "Gesendet",
    failed: "Fehlgeschlagen",
    dead: "Verworfen",
  },
  fields: {
    status: "Status",
    eventType: "Ereignistyp",
    targetUrl: "Ziel-URL",
    attempts: "Versuche",
    lastError: "Letzter Fehler",
    tenant: "Organisation",
    created: "Erstellt",
    nextRetry: "Nächster Versuch",
  },
  actions: {
    retry: {
      label: "Jetzt erneut versuchen",
      success: "Erneuter Versuch ausgelöst",
    },
    delete: {
      label: "Löschen",
      title: "Outbox-Nachricht löschen",
      confirm: '„%{name}" löschen? Dies kann nicht rückgängig gemacht werden.',
      success: "Nachricht gelöscht",
    },
  },
};
