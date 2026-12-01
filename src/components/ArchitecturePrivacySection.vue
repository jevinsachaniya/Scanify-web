<template>
  <section id="architecture" class="py-14" style="background: #060a13; border-top: 1px solid rgba(255,255,255,0.06);">
    <v-container style="max-width: 1280px;">
      <div class="text-center mb-10">
        <div class="font-weight-bold mb-2" style="font-size: 12px; color: #34d399; letter-spacing: 0.8px;">
          ZERO-CLOUD ARCHITECTURE
        </div>
        <h2 class="font-display font-weight-black text-white mb-2" style="font-size: clamp(1.8rem, 3vw, 2.35rem); letter-spacing: -0.02em;">
          Built for Speed. Engineered for Privacy.
        </h2>
        <p class="mx-auto mb-0" style="color: #94a3b8; max-width: 620px; font-size: 0.98rem;">
          Every AI vision model runs locally on your phone — zero remote image uploads, zero ads, zero tracking.
        </p>
      </div>

      <v-row>
        <v-col v-for="item in techStackItems" :key="item.title" cols="12" sm="6" lg="3">
          <v-card rounded="2xl" class="bento-card pa-5 h-100">
            <div
              class="d-flex align-center justify-center rounded-xl mb-4"
              :style="{
                width: '46px',
                height: '46px',
                backgroundColor: `${item.color}22`,
                border: `1px solid ${item.color}45`,
                color: item.color,
              }"
            >
              <v-icon :icon="item.icon" size="24" />
            </div>

            <div class="font-weight-bold mb-1" :style="{ fontSize: '11px', color: item.color, textTransform: 'uppercase', letterSpacing: '0.6px' }">
              {{ item.subtitle }}
            </div>
            <h3 class="font-weight-black text-white mb-2" style="font-size: 1.05rem;">
              {{ item.title }}
            </h3>
            <p class="mb-0" style="font-size: 0.86rem; color: #94a3b8; line-height: 1.55;">
              {{ item.description }}
            </p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { techStackItems } from '../data/scanifyData'
</script>
