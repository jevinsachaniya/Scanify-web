<template>
  <v-app>
    <NavbarHeader />
    <v-main>
      <HeroSection />
      <ToolsSuiteSection />
      <IdMergerSimulatorSection />
      <ArchitecturePrivacySection />
      <DownloadFooterSection />
    </v-main>
  </v-app>
</template>

<script setup>
import NavbarHeader from './components/NavbarHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ToolsSuiteSection from './components/ToolsSuiteSection.vue'
import IdMergerSimulatorSection from './components/IdMergerSimulatorSection.vue'
import ArchitecturePrivacySection from './components/ArchitecturePrivacySection.vue'
import DownloadFooterSection from './components/DownloadFooterSection.vue'
</script>
