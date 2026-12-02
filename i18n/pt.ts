export default {
  home: {
    title: "Mensagens da caixa de saída",
  },
  empty: "Sem mensagens na caixa de saída",
  refresh: "Atualizar caixa de saída",
  filters: {
    allStatuses: "Todos os estados",
    eventType: "Tipo de evento…",
    tenant: "ID da organização…",
  },
  status: {
    pending: "Pendente",
    sent: "Enviada",
    failed: "Falhou",
    dead: "Morta",
  },
  fields: {
    status: "Estado",
    eventType: "Tipo de evento",
    targetUrl: "URL de destino",
    attempts: "Tentativas",
    lastError: "Último erro",
    tenant: "Organização",
    created: "Criada",
    nextRetry: "Próxima tentativa",
  },
  actions: {
    retry: {
      label: "Tentar agora",
      success: "Nova tentativa iniciada",
    },
    delete: {
      label: "Eliminar",
      title: "Eliminar mensagem da caixa de saída",
      confirm: 'Eliminar "%{name}"? Esta ação não pode ser anulada.',
      success: "Mensagem eliminada",
    },
  },
};
