<script setup lang="ts">
import { ref } from 'vue'
import { experiences } from '../data/experience'

const expanded = ref(new Set<string>())
function toggle(id: string) {
  if (expanded.value.has(id)) expanded.value.delete(id)
  else expanded.value.add(id)
}
</script>

<template>
  <section class="career" id="experience" aria-labelledby="experience-title">
    <div class="section-title" data-reveal>
      <p class="eyebrow">Career timeline</p>
      <h2 id="experience-title">Work experience.</h2>
      <p class="lede">Open any role for contributions, projects, and tools.</p>
    </div>
    <ol class="career-list" data-reveal>
      <li
        v-for="(job, index) in experiences"
        :key="job.id"
        :id="job.id"
        class="career-row"
        :style="{ '--career-delay': index * 55 + 'ms' }"
        data-reveal
      >
        <div class="career-item" :class="{ 'is-open': expanded.has(job.id) }">
          <button
            class="career-toggle"
            type="button"
            :id="job.id + '-toggle'"
            :aria-expanded="expanded.has(job.id)"
            :aria-controls="job.id + '-detail'"
            @click="toggle(job.id)"
          >
            <span class="career-date"
              >{{ job.period }} <small v-if="job.location">{{ job.location }}</small></span
            >
            <span class="career-title"
              ><strong>{{ job.company }}</strong
              ><span>{{ job.role }}</span></span
            >
            <span class="career-icon" aria-hidden="true"></span>
          </button>
          <div class="career-panel" :id="job.id + '-detail'" :inert="!expanded.has(job.id)">
            <div class="career-clip">
              <div class="career-detail">
                <div v-for="group in job.groups" :key="group.title">
                  <h3>{{ group.title }}</h3>
                  <ul>
                    <li v-for="detail in group.details" :key="detail">{{ detail }}</li>
                  </ul>
                </div>
                <ul class="career-stack" aria-label="Technologies">
                  <li v-for="tech in job.stack" :key="tech">{{ tech }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>
