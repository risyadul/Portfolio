<script setup lang="ts">
import { computed, ref } from 'vue'
const stages = [
  {
    title: 'Picked up',
    location: 'Origin',
    message: 'The courier has collected the parcel. Next stop: the sorting hub.',
  },
  {
    title: 'At the hub',
    location: 'Sorting hub',
    message: 'The parcel is being sorted for its next delivery route.',
  },
  {
    title: 'Out for delivery',
    location: 'Destination',
    message: 'The courier is on the final leg of the delivery.',
  },
  {
    title: 'Delivered',
    location: 'Recipient',
    message: 'The parcel has reached its recipient. This shipment is complete.',
  },
]
const selected = ref(0)
const current = computed(() => stages[selected.value]!)
</script>

<template>
  <section class="mini-lab parcel-lab" aria-labelledby="parcel-lab-title">
    <p class="eyebrow">Interactive demo · Sample shipment</p>
    <h4 id="parcel-lab-title">Track a parcel</h4>
    <p>Choose a stage to see how the shipment status changes.</p>
    <div
      class="parcel-track"
      role="group"
      aria-label="Shipment stages"
      :style="{ '--route-progress': selected / (stages.length - 1) }"
    >
      <button
        v-for="(stage, index) in stages"
        :key="stage.title"
        type="button"
        :aria-pressed="selected === index"
        @click="selected = index"
      >
        <span class="stage-dot" :class="{ passed: index <= selected }" aria-hidden="true"></span
        >{{ stage.title }}
      </button>
    </div>
    <div class="lab-output" aria-live="polite" aria-atomic="true">
      <div :key="current.title" class="motion-feedback">
        <p class="eyebrow">{{ current.location }}</p>
        <strong>{{ current.title }}</strong>
        <p>{{ current.message }}</p>
      </div>
    </div>
  </section>
</template>
