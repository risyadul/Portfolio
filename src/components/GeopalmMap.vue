<script setup lang="ts">
import { computed, ref } from 'vue'

const layers = [
  { id: 'all', label: 'All points' },
  { id: 'road', label: 'Road survey' },
  { id: 'pest', label: 'Pest survey' },
  { id: 'hotspot', label: 'Fire hotspot' },
] as const
type Layer = (typeof layers)[number]['id']
const points = [
  {
    id: 'A12',
    layer: 'road',
    title: 'Access road',
    block: 'Block A12',
    x: 21,
    y: 31,
    note: 'Survey point on the access road between two plantation blocks.',
  },
  {
    id: 'B07',
    layer: 'pest',
    title: 'Pest observation',
    block: 'Block B07',
    x: 49,
    y: 27,
    note: 'Geotagged field observation for a follow-up pest survey.',
  },
  {
    id: 'C04',
    layer: 'hotspot',
    title: 'Hotspot to validate',
    block: 'Block C04',
    x: 77,
    y: 35,
    note: 'A flagged location for a field team to check. A hotspot is not a confirmed fire.',
  },
  {
    id: 'A19',
    layer: 'road',
    title: 'Road checkpoint',
    block: 'Block A19',
    x: 32,
    y: 73,
    note: 'A second road survey point near the south entrance.',
  },
  {
    id: 'B15',
    layer: 'pest',
    title: 'Follow-up plot',
    block: 'Block B15',
    x: 65,
    y: 71,
    note: 'Example location for checking a previous pest observation.',
  },
] as const
const layer = ref<Layer>('all')
const selected = ref<string>(points[0].id)
const visible = computed(() =>
  points.filter((p) => layer.value === 'all' || p.layer === layer.value),
)
const active = computed(() => visible.value.find((point) => point.id === selected.value))
function setLayer(id: Layer) {
  layer.value = id
  if (!active.value) selected.value = visible.value[0]?.id ?? ''
}
function label(id: Layer) {
  return layers.find((item) => item.id === id)?.label
}
</script>

<template>
  <article class="field-experiment" data-reveal id="geopalm" aria-labelledby="map-title">
    <div class="field-copy">
      <p class="eyebrow">GeoPalm Mobile · Field GIS</p>
      <h2 id="map-title">Every dot tells a story.</h2>
      <p>
        GeoPalm Mobile puts PTPN IV’s plantation surveys on a map. Explore sample points for roads,
        pests, and fire hotspot validation.
      </p>
      <a class="textlink" href="https://gpd.ptpn4.co.id/home">Explore the GeoPalm platform</a>
      <p class="map-caption">
        Illustrative map with sample data. No real coordinates or live alerts.
      </p>
    </div>
    <div class="field-console">
      <div class="map-filters" role="group" aria-label="Map layers">
        <button
          v-for="item in layers"
          :key="item.id"
          type="button"
          :aria-pressed="layer === item.id"
          @click="setLayer(item.id)"
        >
          {{ item.label }}
        </button>
      </div>
      <div class="map-canvas" role="group" aria-label="Sample survey points">
        <svg class="map-base" viewBox="0 0 600 360" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern
              id="orchards"
              width="15"
              height="15"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(20)"
            >
              <circle cx="7" cy="7" r="1.7" fill="#527748" opacity=".45" />
            </pattern>
          </defs>
          <rect width="600" height="360" fill="#dce9c0" />
          <g stroke="#7b975d" stroke-width="1.4">
            <path d="M0 0H189L209 168 0 129Z" fill="#b8d68d" />
            <path d="M200 0H418L385 157 217 169Z" fill="#c8de9a" />
            <path d="M430 0H600V160L401 157Z" fill="#afcd82" />
            <path d="M0 146 211 186 172 360H0Z" fill="#bfd499" />
            <path d="M225 183 390 173 420 360H185Z" fill="#bed777" />
            <path d="M403 171 600 185V360H434Z" fill="#c9db9b" />
          </g>
          <rect width="600" height="360" fill="url(#orchards)" />
          <g fill="none" stroke-linecap="round">
            <path
              d="M-20 343C58 345 64 254 98 195S170 69 154-20"
              stroke="#8dbbb4"
              stroke-width="18"
            />
            <path
              d="M-20 122 213 177 394 165 620 174M181-20 213 177 169 385M438-20 394 165 442 390"
              stroke="#738167"
              stroke-width="12"
            />
            <path
              d="M-20 122 213 177 394 165 620 174M181-20 213 177 169 385M438-20 394 165 442 390"
              stroke="#fbf7d9"
              stroke-width="8"
            />
          </g>
          <g fill="#344c2a" font-size="14" font-weight="700" font-family="monospace">
            <text x="18" y="24">SECTOR A</text>
            <text x="242" y="24">SECTOR B</text>
            <text x="465" y="24">SECTOR C</text>
          </g>
        </svg>
        <button
          v-for="point in visible"
          :key="point.id"
          class="map-point"
          :class="point.layer"
          type="button"
          :style="{ left: point.x + '%', top: point.y + '%' }"
          :aria-label="point.title + ', ' + point.block"
          :aria-pressed="selected === point.id"
          @click="selected = point.id"
        >
          <span aria-hidden="true">{{
            point.layer === 'road' ? 'R' : point.layer === 'pest' ? 'P' : 'H'
          }}</span>
        </button>
        <span class="map-north" aria-hidden="true">N</span>
      </div>
      <div class="point-detail" aria-live="polite" aria-atomic="true">
        <div v-if="active" :key="active.id" class="motion-feedback">
          <p class="eyebrow">{{ label(active.layer) }} · {{ active.block }}</p>
          <h3>{{ active.title }}</h3>
          <p>{{ active.note }}</p>
        </div>
      </div>
    </div>
  </article>
</template>
