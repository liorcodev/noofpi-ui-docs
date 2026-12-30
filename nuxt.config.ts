import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/icon', '@nuxt/fonts'],
  ssr: false,
  nitro: {
    preset: 'github_pages'
  },
  app: {
    baseURL: '/noofpi-ui-docs/',
    buildAssetsDir: 'assets',
    head: {
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/noofpi-ui-docs/favicon.svg' }],
      // Applies the saved or system color mode before first paint, under the key of `useTheme`
      script: [
        {
          innerHTML:
            "(function(){var m;try{m=localStorage.getItem('user-color-mode')}catch(e){}if(m==='dark'||(m!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')})()"
        }
      ]
    }
  },
  fonts: {
    families: [
      { name: 'Inter', weights: [300, 400, 500, 600, 700, 800], styles: ['normal', 'italic'] },
      { name: 'JetBrains Mono', weights: [400, 500, 600] }
    ]
  },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  css: ['~/assets/css/main.css'],
  build: { transpile: ['noofpi-ui'] },
  content: {
    build: {
      markdown: {
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
          langs: [
            'ts',
            'typescript',
            'js',
            'javascript',
            'bash',
            'json',
            'vue',
            'html',
            'css',
            'yaml',
            'dockerfile'
          ]
        }
      }
    }
  },
  vite: {
    // `noofpi-ui/countries` imports this CommonJS package
    optimizeDeps: { include: ['i18n-iso-countries'] },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    plugins: [tailwindcss() as any]
  }
});
