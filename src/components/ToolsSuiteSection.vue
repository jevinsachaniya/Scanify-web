<template>
  <section id="tools" class="py-14" style="background: #070b14; border-top: 1px solid rgba(255,255,255,0.06);">
    <v-container style="max-width: 1280px;">
      <!-- Header -->
      <div class="d-flex flex-column flex-md-row align-md-end justify-space-between mb-8" style="gap: 16px;">
        <div>
          <div class="font-weight-bold mb-2" style="font-size: 12px; color: #38bdf8; letter-spacing: 0.8px;">
            INTERACTIVE TOOLS WORKBENCH
          </div>
          <h2 class="font-display font-weight-black text-white mb-1" style="font-size: clamp(1.8rem, 3vw, 2.4rem); letter-spacing: -0.02em;">
            Explore All 11 Scanify Tools
          </h2>
          <p class="mb-0" style="color: #94a3b8; font-size: 0.98rem;">
            Select any tool on the left to inspect its offline engine, workflow, and Flutter packages.
          </p>
        </div>

        <v-text-field
          v-model="searchQuery"
          variant="outlined"
          density="compact"
          rounded="pill"
          placeholder="Search 11 tools..."
          prepend-inner-icon="mdi-magnify"
          hide-details
          style="max-width: 280px; width: 100%;"
        />
      </div>

      <!-- Split Workbench -->
      <v-row>
        <!-- Left Tool List -->
        <v-col cols="12" md="5">
          <v-card rounded="2xl" class="bento-card pa-3" style="max-height: 540px; overflow-y: auto;">
            <div class="d-flex flex-column" style="gap: 6px;">
              <button
                v-for="tool in filteredTools"
                :key="tool.id"
                type="button"
                class="w-100 text-left pa-3.5 rounded-xl border-0 cursor-pointer d-flex align-center justify-space-between"
                :style="{
                  backgroundColor: selectedTool.id === tool.id ? 'rgba(59, 130, 246, 0.16)' : 'rgba(255, 255, 255, 0.02)',
                  border: selectedTool.id === tool.id ? '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.05)',
                  transition: 'all 0.18s ease',
                }"
                @click="selectedTool = tool"
              >
                <div class="d-flex align-center" style="gap: 12px;">
                  <div
                    class="d-flex align-center justify-center rounded-lg flex-shrink-0"
                    :style="{
                      width: '38px',
                      height: '38px',
                      backgroundColor: `${tool.accentColor}22`,
                      color: tool.accentColor,
                    }"
                  >
                    <v-icon :icon="tool.icon" size="20" />
                  </div>
                  <div>
                    <div class="font-weight-bold text-white" style="font-size: 13.5px;">
                      {{ tool.title }}
                    </div>
                    <div style="font-size: 11px; color: #94a3b8;">
                      {{ tool.badge }} • {{ tool.category }}
                    </div>
                  </div>
                </div>
                <v-icon
                  icon="mdi-chevron-right"
                  size="18"
                  :color="selectedTool.id === tool.id ? '#60A5FA' : '#475569'"
                />
              </button>

              <div v-if="filteredTools.length === 0" class="pa-6 text-center" style="color: #64748b; font-size: 13px;">
                No matching tool found for "{{ searchQuery }}".
              </div>
            </div>
          </v-card>
        </v-col>

        <!-- Right Inspector Stage -->
        <v-col cols="12" md="7">
          <v-card rounded="2xl" class="bento-card pa-6 pa-md-8 h-100 d-flex flex-column justify-space-between">
            <div>
              <div class="d-flex align-start justify-space-between mb-5" style="gap: 14px;">
                <div class="d-flex align-center" style="gap: 16px;">
                  <div
                    class="d-flex align-center justify-center rounded-2xl flex-shrink-0"
                    :style="{
                      width: '60px',
                      height: '60px',
                      backgroundColor: `${selectedTool.accentColor}24`,
                      border: `1px solid ${selectedTool.accentColor}60`,
                      color: selectedTool.accentColor,
                    }"
                  >
                    <v-icon :icon="selectedTool.icon" size="30" />
                  </div>
                  <div>
                    <span
                      class="font-weight-black text-uppercase"
                      :style="{ fontSize: '11px', color: selectedTool.accentColor, letterSpacing: '0.7px' }"
                    >
                      {{ selectedTool.badge }} • {{ selectedTool.category }}
                    </span>
                    <h3 class="font-display font-weight-black text-h5 text-white mt-0.5">
                      {{ selectedTool.title }}
                    </h3>
                  </div>
                </div>

                <v-chip size="small" color="success" variant="tonal" class="font-weight-bold">
                  Active in v1.0.3
                </v-chip>
              </div>

              <p class="mb-6" style="color: #cbd5e1; font-size: 1rem; line-height: 1.6;">
                {{ selectedTool.subtitle }}
              </p>

              <div class="font-weight-bold mb-3" style="font-size: 12.5px; color: #94a3b8; letter-spacing: 0.5px;">
                CAPABILITIES &amp; WORKFLOW
              </div>
              <div class="d-flex flex-column mb-6" style="gap: 10px;">
                <div
                  v-for="(item, idx) in selectedTool.highlights"
                  :key="idx"
                  class="d-flex align-start pa-3 rounded-xl"
                  style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.06); gap: 10px;"
                >
                  <v-icon icon="mdi-check-decagram" :color="selectedTool.accentColor" size="18" class="mt-0.5" />
                  <span style="font-size: 0.92rem; color: #e2e8f0; line-height: 1.45;">{{ item }}</span>
                </div>
              </div>
            </div>

            <div class="pt-4 d-flex flex-wrap align-center justify-space-between" style="border-top: 1px solid rgba(255,255,255,0.08); gap: 12px;">
              <div>
                <div class="mb-1.5" style="font-size: 11px; color: #64748b; font-weight: 700;">
                  FLUTTER PACKAGES USED
                </div>
                <div class="d-flex flex-wrap" style="gap: 6px;">
                  <v-chip
                    v-for="pkg in selectedTool.tech"
                    :key="pkg"
                    size="small"
                    variant="tonal"
                    color="primary"
                    class="font-weight-bold"
                  >
                    {{ pkg }}
                  </v-chip>
                </div>
              </div>

              <v-btn
                v-if="selectedTool.id === 'id-card-merger'"
                color="secondary"
                variant="flat"
                rounded="xl"
                href="#id-merger"
                prepend-icon="mdi-file-pdf-box"
                class="font-weight-bold"
              >
                Try A4 ID Simulator
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { scanifyTools } from '../data/scanifyData'

const searchQuery = ref('')
const selectedTool = ref(scanifyTools[0])

const filteredTools = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return scanifyTools
  return scanifyTools.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.subtitle.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.badge.toLowerCase().includes(q)
  )
})
</script>
