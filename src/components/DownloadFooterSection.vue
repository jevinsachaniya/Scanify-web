<template>
  <section
    id="download"
    class="py-14"
    style="
      background: radial-gradient(circle at 80% 30%, rgba(59, 130, 246, 0.2), transparent 50%), #070b14;
      border-top: 1px solid rgba(255,255,255,0.08);
    "
  >
    <v-container style="max-width: 1280px;">
      <v-card rounded="2xl" class="bento-card pa-6 pa-md-10">
        <v-row align="center" class="ga-y-6">
          <v-col cols="12" md="7">
            <div class="d-inline-flex align-center px-3 py-1 rounded-pill mb-4" style="background: rgba(16,185,129,0.14); border: 1px solid rgba(16,185,129,0.3); gap: 8px;">
              <v-icon icon="mdi-android" size="16" color="success" />
              <span class="font-weight-bold" style="font-size: 11.5px; color: #34d399;">
                INDUS APPSTORE PRODUCTION RELEASE
              </span>
            </div>

            <h2 class="font-display font-weight-black text-white mb-3" style="font-size: clamp(1.85rem, 3.2vw, 2.5rem); line-height: 1.15;">
              Download Scanify v{{ appMeta.version }}
            </h2>
            <p class="mb-6" style="color: #94a3b8; font-size: 1rem; max-width: 560px; line-height: 1.65;">
              Package <code class="text-white font-weight-bold">{{ appMeta.packageName }}</code> •
              Build {{ appMeta.buildNumber }} ({{ appMeta.releaseDate }}).
              Built by {{ appMeta.developer }} with zero ads and zero cloud uploads.
            </p>

            <div class="d-flex flex-wrap align-center" style="gap: 12px;">
              <v-btn
                color="primary"
                size="large"
                rounded="xl"
                variant="flat"
                class="font-weight-bold px-7"
                prepend-icon="mdi-web"
                :href="appMeta.website"
                target="_blank"
                style="height: 48px; box-shadow: 0 10px 26px rgba(59,130,246,0.35);"
              >
                Visit WeMakePDF.com
              </v-btn>

              <v-btn
                variant="outlined"
                color="white"
                size="large"
                rounded="xl"
                class="font-weight-bold px-6"
                prepend-icon="mdi-shield-account-outline"
                style="height: 48px; border-color: rgba(255,255,255,0.2);"
                @click="privacyDialog = true"
              >
                Privacy Policy
              </v-btn>
            </div>
          </v-col>

          <v-col cols="12" md="5">
            <div class="pa-5 rounded-2xl" style="background: rgba(6,10,19,0.75); border: 1px solid rgba(255,255,255,0.08);">
              <div class="d-flex align-center mb-4" style="gap: 12px;">
                <img src="/images/scanify-logo.png" alt="Scanify" class="rounded-xl" style="width: 48px; height: 48px;" />
                <div>
                  <div class="font-weight-black text-white text-subtitle-1">{{ appMeta.proName }}</div>
                  <div style="font-size: 12px; color: #38bdf8;">{{ appMeta.engine }}</div>
                </div>
              </div>
              <div class="d-flex flex-column" style="gap: 8px; font-size: 12.5px;">
                <div class="d-flex justify-space-between">
                  <span style="color: #64748b;">Version</span>
                  <span class="font-weight-bold text-white">v{{ appMeta.version }} (Build {{ appMeta.buildNumber }})</span>
                </div>
                <div class="d-flex justify-space-between">
                  <span style="color: #64748b;">Category</span>
                  <span class="font-weight-bold text-white">Productivity / Business / Tools</span>
                </div>
                <div class="d-flex justify-space-between">
                  <span style="color: #64748b;">Support</span>
                  <a :href="`mailto:${appMeta.supportEmail}`" class="font-weight-bold text-decoration-none" style="color: #60a5fa;">
                    {{ appMeta.supportEmail }}
                  </a>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-card>
    </v-container>
  </section>

  <footer class="py-6" style="background: #060a13; border-top: 1px solid rgba(255,255,255,0.08);">
    <v-container class="d-flex flex-column flex-sm-row align-center justify-space-between" style="max-width: 1280px; gap: 12px;">
      <div class="d-flex align-center" style="gap: 8px;">
        <img src="/images/scanify-logo.png" alt="Scanify" class="rounded" style="width: 24px; height: 24px;" />
        <span class="font-weight-bold text-white" style="font-size: 13.5px;">Scanify</span>
        <span style="color: #64748b; font-size: 13px;">• {{ appMeta.developer }}</span>
      </div>

      <div class="d-flex flex-wrap align-center" style="gap: 18px; font-size: 13px;">
        <a href="#tools" class="text-decoration-none font-weight-semibold" style="color: #94a3b8;">Tools Lab</a>
        <a href="#id-merger" class="text-decoration-none font-weight-semibold" style="color: #94a3b8;">ID Merger</a>
        <a :href="appMeta.website" target="_blank" class="text-decoration-none font-weight-semibold" style="color: #60a5fa;">WeMakePDF</a>

        <button
          type="button"
          class="d-inline-flex align-center px-3 py-1 rounded-pill border-0 cursor-pointer"
          style="
            background: rgba(59, 130, 246, 0.12);
            border: 1px solid rgba(96, 165, 250, 0.3) !important;
            gap: 6px;
            font-size: 12px;
            color: #93c5fd;
          "
          @click="webVersionDialog = true"
        >
          <v-icon icon="mdi-source-branch" size="14" color="primary" />
          <span class="font-weight-bold">Web v{{ webMeta.version }}</span>
          <span style="color: #64748b;">• {{ webMeta.updatedAt }}</span>
        </button>
      </div>
    </v-container>
  </footer>

  <!-- Website Version History Dialog -->
  <v-dialog v-model="webVersionDialog" max-width="560">
    <v-card rounded="2xl" class="bento-card pa-6">
      <div class="d-flex align-center justify-space-between mb-3">
        <div class="d-flex align-center" style="gap: 10px;">
          <v-icon icon="mdi-update" color="primary" size="24" />
          <div>
            <h3 class="font-weight-black text-h6 text-white" style="line-height: 1.2;">
              Website Version History
            </h3>
            <div style="font-size: 11.5px; color: #94a3b8;">
              Current Web Build: v{{ webMeta.version }} ({{ webMeta.build }})
            </div>
          </div>
        </div>
        <v-btn icon="mdi-close" variant="text" color="white" @click="webVersionDialog = false" />
      </div>

      <v-divider class="mb-4" style="border-color: rgba(255,255,255,0.1);" />

      <div class="d-flex flex-column" style="gap: 14px;">
        <div
          v-for="rel in webMeta.changelog"
          :key="rel.version"
          class="pa-4 rounded-xl"
          style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);"
        >
          <div class="d-flex align-center justify-space-between mb-2">
            <div class="d-flex align-center" style="gap: 8px;">
              <span class="font-weight-black text-white" style="font-size: 14px;">
                v{{ rel.version }}
              </span>
              <v-chip size="x-small" color="primary" variant="tonal" class="font-weight-bold">
                {{ rel.tag }}
              </v-chip>
            </div>
            <span style="font-size: 11.5px; color: #64748b;">{{ rel.date }}</span>
          </div>
          <ul class="pl-4 mb-0" style="color: #cbd5e1; font-size: 12.5px; line-height: 1.6;">
            <li v-for="(note, idx) in rel.notes" :key="idx">{{ note }}</li>
          </ul>
        </div>
      </div>

      <div class="d-flex justify-end mt-5">
        <v-btn color="primary" variant="flat" rounded="lg" @click="webVersionDialog = false">
          Close
        </v-btn>
      </div>
    </v-card>
  </v-dialog>

  <!-- Privacy Dialog -->
  <v-dialog v-model="privacyDialog" max-width="580">
    <v-card rounded="2xl" class="bento-card pa-6">
      <div class="d-flex align-center justify-space-between mb-3">
        <div class="d-flex align-center" style="gap: 10px;">
          <v-icon icon="mdi-shield-lock" color="success" size="26" />
          <h3 class="font-weight-black text-h6 text-white">Scanify Privacy Guarantee</h3>
        </div>
        <v-btn icon="mdi-close" variant="text" color="white" @click="privacyDialog = false" />
      </div>
      <v-divider class="mb-4" style="border-color: rgba(255,255,255,0.1);" />
      <div class="d-flex flex-column" style="gap: 12px; color: #cbd5e1; font-size: 0.92rem; line-height: 1.6;">
        <p class="mb-0">
          <strong class="text-white">1. 100% On-Device Processing:</strong> Powered by Google ML Kit offline models. Camera frames and documents are never uploaded to remote servers.
        </p>
        <p class="mb-0">
          <strong class="text-white">2. Encrypted Local Vault:</strong> Saved contacts and expense receipts stay inside your device’s encrypted local Hive database.
        </p>
        <p class="mb-0">
          <strong class="text-white">3. Zero Ads &amp; Zero Tracking:</strong> No ad SDKs, no trackers, and no monetization of user data.
        </p>
      </div>
      <div class="d-flex justify-end mt-5">
        <v-btn color="primary" variant="flat" rounded="lg" @click="privacyDialog = false">Got It</v-btn>
      </div>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { appMeta, webMeta } from '../data/scanifyData'

const privacyDialog = ref(false)
const webVersionDialog = ref(false)
</script>
