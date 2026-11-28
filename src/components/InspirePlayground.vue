<script setup lang="ts">
import { computed, ref } from 'vue'
const scenarios = [
  {
    id: 'site',
    name: 'Site check',
    prompt: 'Choose site condition',
    options: ['Ready for work', 'Needs follow-up'],
  },
  {
    id: 'equipment',
    name: 'Equipment check',
    prompt: 'Choose equipment condition',
    options: ['Operational', 'Needs maintenance'],
  },
] as const
type Scenario = (typeof scenarios)[number]['id']
const selected = ref<Scenario>('site')
const condition = ref('')
const result = ref<{ name: string; condition: string }>()
const current = computed(() => (selected.value === 'site' ? scenarios[0] : scenarios[1]))
function setScenario(value: Scenario) {
  if (selected.value === value) return
  selected.value = value
  condition.value = ''
  result.value = undefined
}
function preview() {
  if (!condition.value) return
  result.value = { name: current.value.name, condition: condition.value }
}
</script>

<template>
  <section class="mini-lab inspire-lab" aria-labelledby="inspire-lab-title">
    <p class="eyebrow">Interactive demo · Sample form</p>
    <h4 id="inspire-lab-title">Try a monitoring form</h4>
    <p>Switch check types to see how the form changes.</p>
    <div class="scenario-picker" role="group" aria-label="Check type">
      <button
        v-for="scenario in scenarios"
        :key="scenario.id"
        type="button"
        :aria-pressed="scenario.id === selected"
        @click="setScenario(scenario.id)"
      >
        {{ scenario.name }}
      </button>
    </div>
    <form class="mock-form" @submit.prevent="preview">
      <label for="check-condition">{{ current.prompt }}</label>
      <select id="check-condition" v-model="condition" required @change="result = undefined">
        <option disabled value="">Select a condition</option>
        <option v-for="option in current.options" :key="option" :value="option">
          {{ option }}
        </option>
      </select>
      <button type="submit" :disabled="!condition">Preview record</button>
    </form>
    <div class="lab-output" aria-live="polite" aria-atomic="true">
      <div v-if="result" :key="result.name + result.condition" class="motion-feedback">
        <p class="eyebrow">Preview only · Nothing submitted</p>
        <strong>{{ result.name }}</strong>
        <p>{{ result.condition }}</p>
      </div>
      <p v-else>Choose a condition to preview the record. No data is sent.</p>
    </div>
  </section>
</template>
