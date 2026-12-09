<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';

type Dataset = 'items' | 'npcs' | 'locs' | 'shops' | 'quests' | 'resources' | 'transport' | 'ground-items';
type Row = Record<string, unknown>;

const props = withDefaults(defineProps<{
  dataset: Dataset;
  title?: string;
  pageSize?: number;
}>(), {
  pageSize: 25
});

const rows = ref<Row[]>([]);
const loading = ref(true);
const error = ref('');
const query = ref('');
const page = ref(1);
const size = ref(props.pageSize);
const coordinates = ref('');
const coordinatesTitle = ref('');

const columns = computed<{ key: string; label: string; wrap?: boolean }[]>(() => {
  switch (props.dataset) {
    case 'items':
      return [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name', wrap: true },
        { key: 'identifier', label: 'Identifier', wrap: true },
        { key: 'stackable', label: 'Stackable' },
        { key: 'members', label: 'Members' },
        { key: 'cost', label: 'Cost' },
        { key: 'inventoryActions', label: 'Inventory actions', wrap: true }
      ];
    case 'npcs':
      return [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name', wrap: true },
        { key: 'identifier', label: 'Identifier', wrap: true },
        { key: 'combatLevel', label: 'Combat' },
        { key: 'hitpoints', label: 'HP' },
        { key: 'actions', label: 'Actions', wrap: true },
        { key: 'ownedShop', label: 'Shop', wrap: true },
        { key: 'spawnCount', label: 'Spawns' }
      ];
    case 'locs':
      return [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name', wrap: true },
        { key: 'identifier', label: 'Identifier', wrap: true },
        { key: 'actions', label: 'Actions', wrap: true },
        { key: 'category', label: 'Category', wrap: true },
        { key: 'spawnCount', label: 'Spawns' },
        { key: 'coords', label: 'Coords' }
      ];
    case 'shops':
      return [
        { key: 'id', label: 'ID' },
        { key: 'identifier', label: 'Identifier', wrap: true },
        { key: 'title', label: 'Title', wrap: true },
        { key: 'stock', label: 'Stock lines' },
        { key: 'keepers', label: 'Keepers', wrap: true }
      ];
    case 'quests':
      return [
        { key: 'identifier', label: 'Identifier', wrap: true },
        { key: 'name', label: 'Name', wrap: true },
        { key: 'startHint', label: 'Start hint', wrap: true },
        { key: 'requirements', label: 'Requirements', wrap: true }
      ];
    case 'resources':
      return [
        { key: 'skill', label: 'Skill' },
        { key: 'kind', label: 'Kind' },
        { key: 'level', label: 'Level' },
        { key: 'experience', label: 'XP' },
        { key: 'product', label: 'Product', wrap: true },
        { key: 'identifiers', label: 'Source objects', wrap: true },
        { key: 'spawnCount', label: 'Spawns' },
        { key: 'nearestBank', label: 'Nearest bank', wrap: true }
      ];
    case 'transport':
      return [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name', wrap: true },
        { key: 'identifier', label: 'Identifier', wrap: true },
        { key: 'actions', label: 'Actions', wrap: true },
        { key: 'nextStage', label: 'Next stage', wrap: true },
        { key: 'spawnCount', label: 'Spawns' }
      ];
    default:
      return [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name', wrap: true },
        { key: 'identifier', label: 'Identifier', wrap: true },
        { key: 'count', label: 'Count' }
      ];
  }
});

const filtered = computed(() => {
  const needle = query.value.trim().toLowerCase();
  if (!needle) return rows.value;
  return rows.value.filter(row => JSON.stringify(row).toLowerCase().includes(needle));
});

const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / size.value)));
const paged = computed(() => {
  const start = (page.value - 1) * size.value;
  return filtered.value.slice(start, start + size.value);
});

function cell(row: Row, key: string): string {
  const value = row[key];
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) {
    if (value.length === 0) return '';
    if (Array.isArray(value[0])) return `${value.length} spawns`;
    if (typeof value[0] === 'object') {
      return value.map(item => {
        if (typeof item === 'object' && item !== null && 'name' in item) return String((item as Row).name ?? '');
        return JSON.stringify(item);
      }).filter(Boolean).join(', ');
    }
    return value.join(', ');
  }
  if (typeof value === 'object') {
    if (key === 'nearestBank' && value !== null && 'name' in value && 'distance' in value) {
      const bank = value as Row;
      return `${bank.name} (${bank.distance} tiles)`;
    }
    return JSON.stringify(value);
  }
  return String(value);
}

async function showCoordinates(row: Row) {
  coordinatesTitle.value = `${row.name ?? row.identifier ?? row.id} (${row.id})`;
  coordinates.value = 'Loading...';
  try {
    const response = await fetch(withBase('/data/game/loc-locations.json'));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json() as { records: Record<string, string> };
    const coords = data.records[String(row.id)] ?? 'No stored coordinates for this object.';
    const list = coords.split(';').slice(0, 40);
    coordinates.value = `${list.join(' | ')}${coords.split(';').length > 40 ? ' ...' : ''}`;
  } catch (err) {
    coordinates.value = `Could not load coordinates: ${String(err)}`;
  }
}

onMounted(async () => {
  try {
    const response = await fetch(withBase(`/data/game/${props.dataset}.json`));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json() as { records: Row[] };
    rows.value = data.records ?? [];
  } catch (err) {
    error.value = String(err);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="game-explorer">
    <div class="game-explorer__bar">
      <input v-model="query" type="search" :placeholder="`Search ${title ?? dataset}...`" @input="page = 1" />
      <select v-model.number="size" @change="page = 1">
        <option :value="25">25 per page</option>
        <option :value="50">50 per page</option>
        <option :value="100">100 per page</option>
      </select>
      <span class="game-explorer__status">
        {{ loading ? 'Loading...' : error ? error : `${filtered.length.toLocaleString()} of ${rows.length.toLocaleString()} records` }}
      </span>
    </div>

    <div class="game-explorer__table-wrap">
      <table>
        <thead>
          <tr>
            <th v-for="column in columns" :key="column.key">{{ column.label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in paged" :key="String(row.id ?? row.identifier ?? index)">
            <td v-for="column in columns" :key="column.key" :class="{ wrap: column.wrap }">
              <button
                v-if="column.key === 'coords'"
                type="button"
                @click="showCoordinates(row)"
              >Show</button>
              <template v-else>{{ cell(row, column.key) }}</template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="coordinates" class="game-explorer__pager">
      <strong>{{ coordinatesTitle }} coords:</strong>
      <span class="game-explorer__coords">{{ coordinates }}</span>
      <button type="button" @click="coordinates = ''">Close</button>
    </div>

    <div class="game-explorer__pager">
      <button type="button" :disabled="page <= 1" @click="page--">Previous</button>
      <span>Page {{ page }} of {{ pageCount }}</span>
      <button type="button" :disabled="page >= pageCount" @click="page++">Next</button>
    </div>
  </div>
</template>

