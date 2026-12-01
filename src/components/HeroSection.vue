<template>
  <section id="top" class="aurora-bg py-10 py-md-14">
    <v-container style="max-width: 1280px;">
      <!-- Row 1: Asymmetric 8 + 4 Bento -->
      <v-row class="mb-2">
        <!-- Main Hero Bento (8 Cols) -->
        <v-col cols="12" lg="8">
          <v-card rounded="2xl" class="bento-card pa-7 pa-md-10 h-100 d-flex flex-column justify-space-between">
            <div>
              <div class="d-inline-flex align-center px-3.5 py-1.5 rounded-pill glow-pill mb-6" style="gap: 8px;">
                <v-icon icon="mdi-shield-check" size="15" color="secondary" />
                <span class="font-weight-bold" style="font-size: 12px; color: #93c5fd;">
                  100% On-Device Google ML Kit • Zero Cloud Uploads
                </span>
              </div>

              <h1
                class="font-display font-weight-black mb-5"
                style="font-size: clamp(2.3rem, 4.4vw, 3.6rem); line-height: 1.07; letter-spacing: -0.035em;"
              >
                <span class="neon-gradient-text">Scan Anything.</span>
                <br />
                <span class="text-white">Keep It On Your Device.</span>
              </h1>

              <p
                class="mb-8"
                style="font-size: 1.06rem; line-height: 1.7; color: #94a3b8; max-width: 600px;"
              >
                Scanify is a 60fps Flutter visual intelligence suite: Dual-Side Visiting Card OCR,
                A4 ID Card PDF Merger, Custom Gradient QR Studio, GST Receipt Parser, and Food &amp;
                Product Truth Lab — stored safely inside an encrypted Hive vault.
              </p>
            </div>

            <div class="d-flex flex-wrap align-center justify-space-between" style="gap: 16px;">
              <div class="d-flex flex-wrap align-center" style="gap: 12px;">
                <v-btn
                  color="primary"
                  size="large"
                  rounded="xl"
                  variant="flat"
                  class="font-weight-bold px-7"
                  href="#tools"
                  prepend-icon="mdi-console"
                  style="height: 50px; box-shadow: 0 10px 28px rgba(59, 130, 246, 0.35);"
                >
                  Open 11-Tools Lab
                </v-btn>

                <v-btn
                  variant="outlined"
                  color="white"
                  size="large"
                  rounded="xl"
                  class="font-weight-bold px-6"
                  href="#id-merger"
                  prepend-icon="mdi-file-pdf-box"
                  style="height: 50px; border-color: rgba(255, 255, 255, 0.2);"
                >
                  A4 ID Simulator
                </v-btn>
              </div>

              <div class="d-flex align-center" style="gap: 18px;">
                <div>
                  <div class="font-display font-weight-black text-h5 text-white">11</div>
                  <div style="font-size: 11px; color: #64748b;">Active Tools</div>
                </div>
                <v-divider vertical style="height: 28px; border-color: rgba(255,255,255,0.12);" />
                <div>
                  <div class="font-display font-weight-black text-h5" style="color: #22d3ee;">60fps</div>
                  <div style="font-size: 11px; color: #64748b;">Flutter Engine</div>
                </div>
                <v-divider vertical style="height: 28px; border-color: rgba(255,255,255,0.12);" />
                <div>
                  <div class="font-display font-weight-black text-h5" style="color: #34d399;">0 MB</div>
                  <div style="font-size: 11px; color: #64748b;">Cloud Upload</div>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>

        <!-- Live Laser OCR Telemetry Bento (4 Cols) -->
        <v-col cols="12" lg="4">
          <v-card rounded="2xl" class="bento-card pa-6 h-100 d-flex flex-column justify-space-between">
            <div>
              <div class="d-flex align-center justify-space-between mb-4">
                <span class="font-weight-bold" style="font-size: 11.5px; color: #38bdf8; letter-spacing: 0.7px;">
                  LIVE VISION ENGINE
                </span>
                <v-chip size="x-small" color="success" variant="tonal" class="font-weight-bold">
                  OFFLINE READY
                </v-chip>
              </div>

              <!-- Laser Scan Stage -->
              <div
                class="rounded-xl p-4 mb-4 position-relative overflow-hidden"
                style="
                  background: rgba(6, 10, 19, 0.85);
                  border: 1px solid rgba(34, 211, 238, 0.25);
                  height: 146px;
                "
              >
                <div class="laser-line position-relative" style="z-index: 2;" />
                <div class="pa-3 pt-1">
                  <div class="font-weight-bold mb-1" style="font-size: 12px; color: #94a3b8;">
                    DETECTED VISITING CARD
                  </div>
                  <div class="font-weight-black text-white" style="font-size: 15px;">
                    Rohan Verma • Product Lead
                  </div>
                  <div style="font-size: 12px; color: #38bdf8;">
                    +91 98201 44510 • rohan@wemakepdf.com
                  </div>
                  <div class="mt-2 d-flex" style="gap: 6px;">
                    <span class="px-2 py-0.5 rounded" style="background: rgba(59,130,246,0.2); color: #93c5fd; font-size: 10px;">
                      Excel .xlsx
                    </span>
                    <span class="px-2 py-0.5 rounded" style="background: rgba(16,185,129,0.2); color: #6ee7b7; font-size: 10px;">
                      Hive Vault
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="pa-3 rounded-xl" style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255,255,255,0.07);">
              <div class="d-flex justify-space-between mb-1" style="font-size: 11.5px;">
                <span style="color: #94a3b8;">OCR Latency</span>
                <span class="font-weight-bold" style="color: #34d399;">~42ms (On-Device)</span>
              </div>
              <div class="d-flex justify-space-between" style="font-size: 11.5px;">
                <span style="color: #94a3b8;">Network Required</span>
                <span class="font-weight-bold text-white">None (100% Offline)</span>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Row 2: 3 Equal Bento Highlights -->
      <v-row>
        <v-col cols="12" md="4">
          <v-card rounded="2xl" class="bento-card pa-5 h-100">
            <div class="d-flex align-center justify-space-between mb-3">
              <div class="d-flex align-center justify-center rounded-xl" style="width: 42px; height: 42px; background: rgba(245, 158, 11, 0.15); color: #fbbf24;">
                <v-icon icon="mdi-layers-triple-outline" size="22" />
              </div>
              <span class="font-weight-bold" style="font-size: 11px; color: #fbbf24;">BATCH + DUAL OCR</span>
            </div>
            <h3 class="font-weight-black text-white mb-1" style="font-size: 1.05rem;">
              Cards, Receipts &amp; Expo Snaps
            </h3>
            <p class="mb-0" style="font-size: 0.86rem; color: #94a3b8; line-height: 1.55;">
              Capture front &amp; back visiting cards or GST bills and export straight to Excel (.xlsx) or WhatsApp.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card rounded="2xl" class="bento-card pa-5 h-100">
            <div class="d-flex align-center justify-space-between mb-3">
              <div class="d-flex align-center justify-center rounded-xl" style="width: 42px; height: 42px; background: rgba(244, 63, 94, 0.15); color: #fb7185;">
                <v-icon icon="mdi-flask-outline" size="22" />
              </div>
              <span class="font-weight-bold" style="font-size: 11px; color: #fb7185;">NUTRITION &amp; TRUTH LAB</span>
            </div>
            <h3 class="font-weight-black text-white mb-1" style="font-size: 1.05rem;">
              Food Impact &amp; Behind The Label
            </h3>
            <p class="mb-0" style="font-size: 0.86rem; color: #94a3b8; line-height: 1.55;">
              Scan packaged food labels to expose hidden sugars, sodium, E-numbers, and get healthier swaps.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card rounded="2xl" class="bento-card pa-3 h-100 d-flex flex-column justify-between">
            <div class="rounded-xl overflow-hidden mb-2" style="border: 1px solid rgba(255,255,255,0.1);">
              <img
                src="/images/scanify-feature.png"
                alt="Scanify Feature Graphic"
                style="width: 100%; height: 118px; object-fit: cover; display: block;"
              />
            </div>
            <div class="d-flex align-center justify-space-between px-2 pb-1">
              <span class="font-weight-bold text-white" style="font-size: 12.5px;">Indus Appstore Release</span>
              <span class="font-weight-bold" style="font-size: 11.5px; color: #38bdf8;">v1.0.3 (Build 4)</span>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>
