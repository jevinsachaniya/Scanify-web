import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'scanifyDark',
    themes: {
      scanifyDark: {
        dark: true,
        colors: {
          primary: '#3B82F6',
          secondary: '#06B6D4',
          accent: '#8B5CF6',
          background: '#060A13',
          surface: '#0D1424',
          'surface-variant': '#131D33',
          'on-surface': '#F8FAFC',
          'on-background': '#F8FAFC',
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#06B6D4',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      style: 'text-transform: none; letter-spacing: -0.01em;',
    },
    VCard: {
      elevation: 0,
    },
  },
})
