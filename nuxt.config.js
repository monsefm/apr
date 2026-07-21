import colors from 'vuetify/es5/util/colors'

export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  baseUrl: process.env.BASE_URL,
  mode: "spa", 
  target: "server",
  head: {
    titleTemplate: 'SSR los Lagos',
    title: 'apr web',
    author: 'Montserrat F. Martínez',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Libre+Franklin:ital,wght@0,100..900;1,100..900&display=swap' },

      // { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/leaflet.css' },
      // { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet.draw/1.0.2/leaflet.draw.css' },
      // { rel: 'shortcut icon', type: 'image/png', href: 'https://cdn.jslibs.mapstore2.geo-solutions.it/leaflet/favicon.ico' }
    ],
    script: [
      // { src: 'https://maps.google.com/maps/api/js?v=3' },
      // // { src: 'https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.3.10/proj4.js' },
      // { src: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/leaflet.js' },
      // { src: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet.draw/1.0.2/leaflet.draw.js' },
      // {
      //   hid: 'ms2-api',
      //   src: 'http://localhost:8080/mapstore/dist/ms2-api.js?2023.01.00',
      //   defer: true // Opcional: carga el script de forma diferida (recomendado)
      // }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [
  ],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
               {src: "~/plugins/toastr", ssr: false},
               {src: "~/plugins/tangram.js", ssr: false},
               {src: "~/plugins/aos", ssr: false},
               { src: "~/plugins/vue2-leaflet-markercluster.js", mode: "client"},
               {src: "~/plugins/vue-tour.js", ssr: false},
              //  {src: "~/plugins/vue-html2pdf", mode: "client"}
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    '@nuxtjs/auth-next'    
  ],

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    // Workaround to avoid enforcing hard-coded localhost:3000: https://github.com/nuxt-community/axios-module/issues/308
    baseURL: process.env.BASE_URL_PROD, //conf dinamica oficial VM en var/www/html
    // baseURL: 'http://127.0.0.1:9000/api/', //dentro de la misma VM en var/www/html
    //  baseURL: "http://192.168.0.20:9000/api/",  //monse localmachine 
    // baseURL: 'http://192.168.192.10:9000/api/', // ISIDRO  VM
    headers: {
      common: {
        Accept: 'application/json, text/plain, */*'
      }
    } 
  },
  auth:{
    strategies:{
      local: {
        scheme: 'refresh',
        token: {
          property: 'access',
          global: false,
          bearer: true,
          maxAge: 18000,
        }, 
        refreshToken:{
          property: 'refresh',
          data: 'refresh',
          maxAge: 60 * 60 * 24 * 30
        },
        user: false,     
        endpoints: {
            login: {url: 'login/', method: 'post'},
            refresh: {url: 'token/refresh/',method: 'post'},
            user: false,
            logout: false
        },            
        clientId: false,
        grantType: false,
        autoLogout: false,
        watchLoggedIn: true,  
        redirect: {
          login: '/',
          logout: '/',
          home: '/'
        }
      }
    }
  }, 

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: {
    customVariables: ['~/assets/variables.scss'],
    theme: {
      // dark: true,
      // themes: {
      //   dark: {
      //     primary: colors.blue.darken2,
      //     accent: colors.grey.darken3,
      //     secondary: colors.amber.darken3,
      //     info: colors.teal.lighten1,
      //     warning: colors.amber.base,
      //     error: colors.deepOrange.accent4,
      //     success: colors.green.accent3
      //   }
      // },
    }
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    extend(config, ctx) {
      config.module.rules.push({
        test: /\.ya?ml$/,
        use: 'js-yaml-loader',
      })
    }
  },
  env: {
    baseUrl: process.env.NODE_ENV === 'production' ? process.env.BASE_URL_PROD : process.env.BASE_URL_DEV
  }
}
