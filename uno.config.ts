import { defineConfig, presetWind3 } from 'unocss'

export default defineConfig({
    presets: [
        presetWind3()
    ],
    theme: {
        spacing: {
            DEFAULT: '0.25rem'
        }
    }

})