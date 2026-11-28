<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { profile } from './data/profile'
import { cases } from './data/cases'
import GeopalmMap from './components/GeopalmMap.vue'
import ParcelPlayground from './components/ParcelPlayground.vue'
import InspirePlayground from './components/InspirePlayground.vue'
import WorkExperience from './components/WorkExperience.vue'

const showBounds = ref(false)
const source = cases.find((project) => project.id === 'lionscope')?.link?.href
const highlights = cases.filter(
  (project) => project.id === 'lion-parcel' || project.id === 'inspire',
)

let revealObserver: IntersectionObserver | undefined

onMounted(async () => {
  await nextTick()
  const id = location.hash.slice(1)
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })

  if (!('IntersectionObserver' in window)) return
  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -20px 0px', threshold: 0.01 },
  )
  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver?.observe(el))
})
onBeforeUnmount(() => revealObserver?.disconnect())
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <header class="mast wrap">
    <a class="identity" href="#main">{{ profile.name }}<span>.</span></a>
    <nav aria-label="Page sections">
      <a href="#work">Featured work</a>
      <a href="#geopalm">Map demo</a>
      <a href="#experience">Experience</a>
      <a href="#contact">Get in touch</a>
    </nav>
  </header>
  <main class="wrap play-main" id="main">
    <section class="play-hero bounds" id="lionscope" :class="{ visible: showBounds }">
      <div class="hero-copy">
        <p class="eyebrow">Mobile engineering · Jakarta</p>
        <h1>Go ahead.<br /><em>Press stuff.</em></h1>
        <p class="lede">
          I’m {{ profile.name }}. I build mobile apps and open-source tools for understanding what
          happens behind the screen.
        </p>
        <button
          class="switch"
          type="button"
          :aria-pressed="showBounds"
          @click="showBounds = !showBounds"
        >
          <span class="switch-track" aria-hidden="true"></span>Show layout bounds
        </button>
        <p class="note hero-note">Toggle to inspect the sample screen.</p>
      </div>
      <figure class="hero-demo">
        <div class="sticker" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <path
              d="M50 5v90M5 50h90M18 18l64 64m-64 0 64-64"
              fill="none"
              stroke="currentColor"
              stroke-width="9"
              stroke-linecap="round"
            /></svg
          ><span>Hands on</span>
        </div>
        <div class="phone" role="img" aria-label="Illustrative survey app screen">
          <div class="phone-top">9:41 <b>●●●</b></div>
          <div class="phone-inner">
            <span class="unit node" data-node="header"
              >FIELD NOTES<br /><strong>Survey overview</strong></span
            >
            <div class="map unit node" data-node="map">
              <svg viewBox="0 0 240 132" aria-hidden="true">
                <defs>
                  <pattern id="p" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M0 20V0h20" fill="none" stroke="currentColor" opacity=".2" />
                  </pattern>
                </defs>
                <rect width="240" height="132" fill="url(#p)" />
                <g fill="none" stroke="currentColor">
                  <path
                    d="M-10 82Q50 10 90 47T170 51T250 34M-10 98Q50 28 90 62T170 69T250 51M-10 113Q52 46 90 79T170 87T250 68M-10 130Q52 64 90 96T170 105T250 86"
                    opacity=".48"
                  />
                  <path
                    d="M36 91 73 51 126 70 179 40 208 70"
                    stroke-width="3"
                    stroke-dasharray="5 4"
                  />
                </g>
                <circle cx="126" cy="70" r="8" fill="currentColor" />
                <circle cx="126" cy="70" r="3" fill="#fff" />
              </svg>
            </div>
            <div class="unit node phone-list" data-node="list">
              <b>Block A-14</b><span>Observation saved locally</span>
            </div>
          </div>
          <div class="homebar"></div>
        </div>
        <figcaption class="note">Lionscope · Illustrative demo</figcaption>
      </figure>
    </section>
    <section class="featured" id="work" aria-labelledby="featured-title">
      <div class="section-title" data-reveal>
        <p class="eyebrow">Selected mobile projects</p>
        <h2 id="featured-title">Built for everyday work.</h2>
      </div>
      <div class="highlight-grid">
        <article
          v-for="project in highlights"
          :key="project.id"
          :id="project.id"
          class="highlight"
          data-reveal
          :class="project.id"
        >
          <div class="highlight-art" aria-hidden="true">
            <template v-if="project.id === 'lion-parcel'">
              <span class="art-kicker">DELIVERY / ANDROID</span>
              <svg viewBox="0 0 240 90" fill="none">
                <path
                  d="M20 70q30 0 48-42t60 12 50 15 42-37"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-dasharray="5 6"
                />
                <circle cx="20" cy="70" r="8" fill="currentColor" />
                <path
                  d="m207 13 13-7 13 7v15l-13 7-13-7zm0 0 13 7 13-7m-13 7v15"
                  stroke="currentColor"
                  stroke-width="2.6"
                />
              </svg>
            </template>
            <template v-else>
              <span class="art-kicker">EMPLOYEE SELF-SERVICE</span>
              <svg viewBox="0 0 240 90" fill="none">
                <rect
                  x="58"
                  y="8"
                  width="124"
                  height="74"
                  rx="12"
                  stroke="currentColor"
                  stroke-width="2.8"
                />
                <circle cx="83" cy="35" r="10" stroke="currentColor" stroke-width="2.8" />
                <path
                  d="M105 29h45m-45 13h54M74 61h90"
                  stroke="currentColor"
                  stroke-width="2.8"
                  stroke-linecap="round"
                />
                <path
                  d="m164 64 7 7 15-16"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </template>
          </div>
          <div class="highlight-body">
            <p class="eyebrow">{{ project.type }}</p>
            <h3>{{ project.name }}</h3>
            <p>{{ project.summary }}</p>
            <ul>
              <li v-for="contribution in project.contributions" :key="contribution">
                {{ contribution }}
              </li>
            </ul>
            <a v-if="project.link" class="textlink" :href="project.link.href">{{
              project.link.label
            }}</a>
            <ParcelPlayground v-if="project.id === 'lion-parcel'" />
            <InspirePlayground v-else />
          </div>
        </article>
      </div>
    </section>
    <GeopalmMap />
    <section class="scope-note" data-reveal id="approach" aria-labelledby="scope-title">
      <div>
        <p class="eyebrow">Lionscope · Open source</p>
        <h2 id="scope-title">See what’s there.</h2>
      </div>
      <div>
        <p>
          Lionscope is an Android profiler and Layout Inspector in the browser. It uses ADB to
          inspect an app and can collect further detail with an optional debug SDK.
        </p>
        <a v-if="source" class="textlink" :href="source">Explore Lionscope on GitHub</a>
      </div>
    </section>
    <WorkExperience />
  </main>
  <footer class="wrap foot" id="contact">
    <span>{{ profile.name }} · Mobile &amp; developer tools</span>
    <div>
      <a :href="profile.github">GitHub</a><a :href="profile.linkedin">LinkedIn</a
      ><a :href="'mailto:' + profile.email">Email</a>
    </div>
  </footer>
</template>
