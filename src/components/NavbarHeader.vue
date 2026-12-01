<template>
  <v-app-bar
    app
    flat
    height="72"
    style="
      background: rgba(6, 10, 19, 0.78);
      backdrop-filter: blur(18px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    "
  >
    <v-container class="d-flex align-center justify-space-between py-0" style="max-width: 1280px;">
      <!-- Brand -->
      <a href="#top" class="d-flex align-center text-decoration-none" style="gap: 12px;">
        <div
          class="d-flex align-center justify-center rounded-xl overflow-hidden"
          style="
            width: 40px;
            height: 40px;
            border: 1px solid rgba(96, 165, 250, 0.4);
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.35);
          "
        >
          <img
            src="/images/scanify-logo.png"
            alt="Scanify"
            style="width: 100%; height: 100%; object-fit: cover;"
          />
        </div>
        <div>
          <div class="font-display font-weight-black text-h6 text-white" style="line-height: 1.1; letter-spacing: -0.02em;">
            Scanify
          </div>
          <div style="font-size: 11px; color: #38bdf8; font-weight: 600;">
            Offline Intelligence Suite
          </div>
        </div>
      </a>

      <!-- Center Pill Nav -->
      <div
        class="d-none d-md-flex align-center px-2 py-1 rounded-pill"
        style="background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); gap: 4px;"
      >
        <v-btn variant="text" size="small" rounded="pill" color="white" href="#top" class="font-weight-semibold px-4">
          Overview
        </v-btn>
        <v-btn variant="text" size="small" rounded="pill" color="white" href="#tools" class="font-weight-semibold px-4">
          Tools Lab
        </v-btn>
        <v-btn variant="text" size="small" rounded="pill" color="white" href="#id-merger" class="font-weight-semibold px-4">
          ID Merger
        </v-btn>
        <v-btn variant="text" size="small" rounded="pill" color="white" href="#download" class="font-weight-semibold px-4">
          Release
        </v-btn>
      </div>

      <!-- Right CTA -->
      <div class="d-flex align-center" style="gap: 10px;">
        <div
          class="d-none d-sm-flex align-center px-3 py-1 rounded-pill"
          style="background: rgba(16, 185, 129, 0.12); border: 1px solid rgba(16, 185, 129, 0.3); gap: 6px;"
        >
          <span class="rounded-circle" style="width: 7px; height: 7px; background: #10b981; display: inline-block;" />
          <span class="font-weight-bold" style="font-size: 11px; color: #34d399;">v1.0.3 • OFFLINE</span>
        </div>

        <v-btn
          color="primary"
          variant="flat"
          rounded="pill"
          class="font-weight-bold px-5"
          href="#download"
          prepend-icon="mdi-download"
          style="box-shadow: 0 0 24px rgba(59, 130, 246, 0.4);"
        >
          Get App
        </v-btn>
      </div>
    </v-container>
  </v-app-bar>
</template>
