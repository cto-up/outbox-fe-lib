export default {
  home: {
    title: "Mensajes de bandeja de salida",
  },
  empty: "No hay mensajes en la bandeja de salida",
  refresh: "Actualizar bandeja de salida",
  filters: {
    allStatuses: "Todos los estados",
    eventType: "Tipo de evento…",
    tenant: "ID de organización…",
  },
  status: {
    pending: "Pendiente",
    sent: "Enviado",
    failed: "Fallido",
    dead: "Descartado",
  },
  fields: {
    status: "Estado",
    eventType: "Tipo de evento",
    targetUrl: "URL de destino",
    attempts: "Intentos",
    lastError: "Último error",
    tenant: "Organización",
    created: "Creado",
    nextRetry: "Próximo reintento",
  },
  actions: {
    retry: {
      label: "Reintentar ahora",
      success: "Reintento activado",
    },
    delete: {
      label: "Eliminar",
      title: "Eliminar mensaje de la bandeja de salida",
      confirm: '¿Eliminar "%{name}"? Esta acción no se puede deshacer.',
      success: "Mensaje eliminado",
    },
  },
};
