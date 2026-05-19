<template>
  <div class="container mx-auto p-6">
    <div
      class="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4"
    >
      <b-title :model-value="$t('outbox.home.title')" />

      <div class="flex flex-col md:flex-row items-center gap-2">
        <Select
          :model-value="statusFilter ?? 'all'"
          @update:model-value="onStatusChange"
        >
          <SelectTrigger class="w-[160px]">
            <SelectValue
              :placeholder="$t('outbox.filters.allStatuses')"
            />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              {{ $t("outbox.filters.allStatuses") }}
            </SelectItem>
            <SelectItem
              v-for="opt in statusOptions"
              :key="opt.value"
              :value="opt.value"
            >
              {{ opt.label }}
            </SelectItem>
          </SelectContent>
        </Select>

        <Input
          v-model="eventTypeFilter"
          :placeholder="$t('outbox.filters.eventType')"
          class="max-w-sm"
        />

        <Input
          v-if="showTenantFilter"
          v-model="tenantFilter"
          :placeholder="$t('outbox.filters.tenant')"
          class="max-w-sm"
        />

        <Button
          variant="ghost"
          size="icon"
          :title="$t('outbox.refresh')"
          @click="reload"
        >
          <RefreshCw class="h-4 w-4" />
        </Button>
      </div>
    </div>

    <div class="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{{ $t("outbox.fields.status") }}</TableHead>
            <TableHead>{{
              $t("outbox.fields.eventType")
            }}</TableHead>
            <TableHead>{{
              $t("outbox.fields.targetUrl")
            }}</TableHead>
            <TableHead class="text-right">
              {{ $t("outbox.fields.attempts") }}
            </TableHead>
            <TableHead>{{
              $t("outbox.fields.lastError")
            }}</TableHead>
            <TableHead v-if="showTenantCol">
              {{ $t("outbox.fields.tenant") }}
            </TableHead>
            <TableHead>{{ $t("outbox.fields.created") }}</TableHead>
            <TableHead>{{
              $t("outbox.fields.nextRetry")
            }}</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          <template v-if="loading">
            <TableRow>
              <TableCell :colspan="totalColumns" class="text-center py-4">
                <div class="flex justify-center items-center">
                  <Loader2 class="h-6 w-6 animate-spin text-primary" />
                </div>
              </TableCell>
            </TableRow>
          </template>
          <template v-else-if="rows?.length">
            <TableRow v-for="row in rows" :key="row.id">
              <TableCell>
                <Badge :variant="statusVariant(row.status)">
                  {{ row.status }}
                </Badge>
              </TableCell>
              <TableCell class="text-sm">{{ row.event_type }}</TableCell>
              <TableCell
                class="text-sm max-w-[220px] truncate"
                :title="row.target_url"
              >
                {{ row.target_url }}
              </TableCell>
              <TableCell class="text-right">
                {{ row.attempts }} / {{ row.max_attempts }}
              </TableCell>
              <TableCell class="max-w-[200px]">
                <span
                  v-if="row.last_error"
                  class="text-destructive text-xs truncate block"
                  :title="row.last_error"
                >
                  {{ row.last_error }}
                </span>
                <span v-else class="text-muted-foreground">—</span>
              </TableCell>
              <TableCell v-if="showTenantCol" class="text-sm">
                {{ row.tenant_id ?? "—" }}
              </TableCell>
              <TableCell class="text-sm">
                {{ formatDate(row.created_at) }}
              </TableCell>
              <TableCell class="text-sm">
                <span v-if="row.status !== 'sent'">
                  {{ formatDate(row.next_retry_at) }}
                </span>
                <span v-else class="text-muted-foreground">—</span>
              </TableCell>
              <TableCell class="text-right">
                <Button
                  v-if="row.status !== 'sent'"
                  variant="ghost"
                  size="icon"
                  :disabled="retryingId === row.id"
                  :title="$t('outbox.actions.retry.label')"
                  @click.stop="retryMessage(row.id)"
                >
                  <Loader2
                    v-if="retryingId === row.id"
                    class="h-4 w-4 animate-spin"
                  />
                  <RotateCcw v-else class="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  :title="$t('outbox.actions.delete.label')"
                  @click.stop="deleteMessage(row.id, row.event_type)"
                >
                  <Trash2 class="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          </template>
          <template v-else>
            <TableRow>
              <TableCell
                :colspan="totalColumns"
                class="text-center py-8 text-muted-foreground"
              >
                {{ $t("outbox.empty") }}
              </TableCell>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </div>

    <BPagination v-model="pagination" @change="onPageChange" />
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import {
  DefaultService,
  type OutboxMessage,
  OutboxMessageStatus,
} from "../lib";
import { useUserStore } from "core-fe-lib/stores/user-store";
import { useUrl } from "core-fe-lib/composables/useUrl";
import { useQueryParams } from "core-fe-lib/composables/useQueryParams";
import { useErrors } from "core-fe-lib/components-shadcn/composables/useErrors";
import { useNotify } from "core-fe-lib/components-shadcn/composables/useNotify";
import { useDialog } from "core-fe-lib/components-shadcn/composables/useDialog";
import { Input } from "core-fe-lib/components-shadcn/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "core-fe-lib/components-shadcn/ui/table";
import { Badge } from "core-fe-lib/components-shadcn/ui/badge";
import { Button } from "core-fe-lib/components-shadcn/ui/button";
import BPagination from "core-fe-lib/components-shadcn/primitives/BPagination.vue";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "core-fe-lib/components-shadcn/ui/select";
import { Loader2, RefreshCw, RotateCcw, Trash2 } from "lucide-vue-next";

const { t } = useI18n();
const userStore = useUserStore();
const { isTenantSubdomain } = useUrl();
const { handleError } = useErrors();
const { notify } = useNotify();
const { dialog } = useDialog();
const { pagination, setQueryParam } = useQueryParams();

const rows = ref<OutboxMessage[]>([]);
const loading = ref(false);
const retryingId = ref<string | null>(null);

const statusFilter = ref<OutboxMessageStatus | null>(null);
const eventTypeFilter = ref("");
const tenantFilter = ref("");

const statusOptions = [
  {
    label: t("automation.outbox.status.pending"),
    value: OutboxMessageStatus.PENDING,
  },
  {
    label: t("automation.outbox.status.sent"),
    value: OutboxMessageStatus.SENT,
  },
  {
    label: t("automation.outbox.status.failed"),
    value: OutboxMessageStatus.FAILED,
  },
  {
    label: t("automation.outbox.status.dead"),
    value: OutboxMessageStatus.DEAD,
  },
];

const showTenantFilter = computed(
  () => userStore.isSuperAdmin && !isTenantSubdomain()
);
const showTenantCol = computed(
  () => userStore.isSuperAdmin && !isTenantSubdomain()
);
const totalColumns = computed(() => (showTenantCol.value ? 9 : 8));

async function loadData() {
  loading.value = true;
  try {
    rows.value = await DefaultService.listOutboxMessages(
      statusFilter.value ?? undefined,
      eventTypeFilter.value || undefined,
      showTenantFilter.value ? tenantFilter.value || undefined : undefined,
      pagination.value.page,
      pagination.value.rowsPerPage
    );
  } catch (e) {
    handleError(e);
  } finally {
    loading.value = false;
  }
}

function reload() {
  void loadData();
}

function onPageChange() {
  setQueryParam("page", String(pagination.value.page));
  void loadData();
}

function onStatusChange(value: string | number | boolean | undefined) {
  statusFilter.value =
    value && value !== "all" ? (value as OutboxMessageStatus) : null;
  pagination.value.page = 1;
  setQueryParam("status", statusFilter.value ?? null);
  void loadData();
}

watch(eventTypeFilter, (v) => {
  setQueryParam("eventType", v || null);
  pagination.value.page = 1;
  void loadData();
});

watch(tenantFilter, (v) => {
  setQueryParam("tenant", v || null);
  pagination.value.page = 1;
  void loadData();
});

async function retryMessage(id: string) {
  retryingId.value = id;
  try {
    await DefaultService.retryOutboxMessage(id);
    await new Promise((r) => setTimeout(r, 1000));
    await loadData();
    notify({
      type: "positive",
      message: t("automation.outbox.actions.retry.success"),
    });
  } catch (e) {
    handleError(e);
  } finally {
    retryingId.value = null;
  }
}

async function deleteMessage(id: string, eventType: string) {
  const confirmed = await dialog({
    title: t("automation.outbox.actions.delete.title"),
    message: t("automation.outbox.actions.delete.confirm", { name: eventType }),
  });
  if (!confirmed) return;
  try {
    await DefaultService.deleteOutboxMessage(id);
    rows.value = rows.value.filter((r) => r.id !== id);
    notify({
      type: "positive",
      message: t("automation.outbox.actions.delete.success"),
    });
  } catch (e) {
    handleError(e);
  }
}

function statusVariant(
  status: string
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "sent":
      return "default";
    case "pending":
      return "secondary";
    case "failed":
      return "outline";
    case "dead":
      return "destructive";
    default:
      return "outline";
  }
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
}

let refreshTimer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  void loadData();
  refreshTimer = setInterval(reload, 15_000);
});

onUnmounted(() => {
  if (refreshTimer) clearInterval(refreshTimer);
});
</script>
