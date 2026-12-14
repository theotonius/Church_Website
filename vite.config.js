import { defineConfig } from 'vite'
import { resolve } from 'node:path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        missionVision: resolve(import.meta.dirname, 'mission-vision.html'),
        team: resolve(import.meta.dirname, 'team.html'),
        partner: resolve(import.meta.dirname, 'partner.html'),
        program: resolve(import.meta.dirname, 'program.html'),
      },
    },
  },
})
