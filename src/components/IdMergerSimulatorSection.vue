<template>
  <section id="id-merger" class="py-14" style="background: #070b14; border-top: 1px solid rgba(255,255,255,0.06);">
    <v-container style="max-width: 1280px;">
      <v-row align="center" class="ga-y-8">
        <!-- Left Controls -->
        <v-col cols="12" md="6">
          <div class="font-weight-bold mb-2" style="font-size: 12px; color: #22d3ee; letter-spacing: 0.8px;">
            A4 PDF MERGER SIMULATOR
          </div>
          <h2 class="font-display font-weight-black text-white mb-3" style="font-size: clamp(1.8rem, 3vw, 2.35rem); letter-spacing: -0.02em;">
            Front &amp; Back ID Cards on 1 Clean A4 PDF
          </h2>
          <p class="mb-6" style="color: #94a3b8; font-size: 0.98rem; line-height: 1.65;">
            In Scanify, merge Aadhaar, PAN, Voter ID, or Driving License into a single printable A4 PDF.
            Toggle off app watermarks &amp; headers for 100% clean official submissions.
          </p>

          <div class="font-weight-bold mb-2" style="font-size: 12.5px; color: #cbd5e1;">
            Select Document Type
          </div>
          <div class="d-flex flex-wrap mb-5" style="gap: 8px;">
            <v-chip
              v-for="doc in docTypes"
              :key="doc.id"
              :color="selectedDoc.id === doc.id ? 'secondary' : undefined"
              :variant="selectedDoc.id === doc.id ? 'flat' : 'tonal'"
              class="font-weight-bold"
              @click="selectedDoc = doc"
            >
              {{ doc.label }}
            </v-chip>
          </div>

          <v-card rounded="xl" class="bento-card pa-4 mb-4">
            <div class="d-flex align-center justify-space-between">
              <div>
                <div class="font-weight-bold text-white" style="font-size: 14px;">
                  Official Clean Mode (Remove Watermark)
                </div>
                <div style="font-size: 12px; color: #94a3b8;">
                  Hides Scanify header &amp; footer on the generated A4 PDF
                </div>
              </div>
              <v-switch v-model="cleanMode" color="secondary" hide-details inset />
            </div>
          </v-card>
        </v-col>

        <!-- Right Live A4 Sheet Preview -->
        <v-col cols="12" md="6" class="d-flex justify-center">
          <div class="a4-sheet pa-5 d-flex flex-column justify-between">
            <div>
              <div
                v-if="!cleanMode"
                class="d-flex align-center justify-space-between pb-2 mb-3"
                style="border-bottom: 1px solid #e2e8f0;"
              >
                <span class="font-weight-black" style="font-size: 9px; color: #2563eb;">
                  SCANIFY A4 MERGER
                </span>
                <span style="font-size: 8px; color: #64748b;">300 DPI</span>
              </div>
              <div v-else class="mb-3 text-center" style="font-size: 8.5px; color: #94a3b8;">
                (Clean Official Header)
              </div>

              <!-- Front Card -->
              <div
                class="rounded-lg pa-3 mb-3"
                :style="{ background: selectedDoc.frontBg, border: `1px solid ${selectedDoc.border}` }"
              >
                <div class="font-weight-black mb-1" :style="{ fontSize: '9px', color: selectedDoc.accent }">
                  {{ selectedDoc.label }} — FRONT
                </div>
                <div class="d-flex align-center" style="gap: 8px;">
                  <div class="rounded" style="width: 28px; height: 32px; background: rgba(15,23,42,0.12);" />
                  <div style="flex: 1;">
                    <div class="rounded mb-1" style="height: 6px; width: 75%; background: rgba(15,23,42,0.18);" />
                    <div class="rounded" style="height: 5px; width: 55%; background: rgba(15,23,42,0.12);" />
                  </div>
                </div>
              </div>

              <!-- Back Card -->
              <div
                class="rounded-lg pa-3"
                :style="{ background: selectedDoc.frontBg, border: `1px solid ${selectedDoc.border}` }"
              >
                <div class="font-weight-black mb-1" :style="{ fontSize: '9px', color: selectedDoc.accent }">
                  {{ selectedDoc.label }} — BACK
                </div>
                <div class="rounded mb-1" style="height: 5px; width: 90%; background: rgba(15,23,42,0.15);" />
                <div class="rounded mb-1" style="height: 5px; width: 70%; background: rgba(15,23,42,0.12);" />
                <div class="rounded" style="height: 14px; width: 45%; background: rgba(15,23,42,0.18);" />
              </div>
            </div>

            <div class="text-center pt-2" style="font-size: 8px; color: #94a3b8; border-top: 1px dashed #e2e8f0;">
              {{ cleanMode ? '100% Watermark-Free Official A4 Copy' : 'Generated with Scanify • wemakepdf.com' }}
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const docTypes = [
  { id: 'aadhaar', label: 'Aadhaar Card', frontBg: '#EFF6FF', border: '#BFDBFE', accent: '#1D4ED8' },
  { id: 'pan', label: 'PAN Card', frontBg: '#F0F9FF', border: '#BAE6FD', accent: '#0284C7' },
  { id: 'dl', label: 'Driving License', frontBg: '#ECFDF5', border: '#A7F3D0', accent: '#059669' },
]

const selectedDoc = ref(docTypes[0])
const cleanMode = ref(true)
</script>
