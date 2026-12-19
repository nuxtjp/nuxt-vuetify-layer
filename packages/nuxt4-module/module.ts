import { defineNuxtModule, installModule } from '@nuxt/kit'
import { defu } from 'defu'
import vuetifyModule, { type ModuleOptions as UpstreamOptions } from 'vuetify-nuxt-module'

export interface ModuleOptions { japanese?: boolean }

export default defineNuxtModule<ModuleOptions>({
  meta: { name: '@nuxtjp/vuetify', configKey: 'nuxtjpVuetify', compatibility: { nuxt: '^4.7.1' } },
  defaults: { japanese: true },
  async setup(options, nuxt) {
    const upstream = (nuxt.options as typeof nuxt.options & { vuetify?: UpstreamOptions }).vuetify
    const opts = defu(upstream, { moduleOptions: { prefixComposables: true }, vuetifyOptions: {
      icons: { defaultSet: 'mdi-svg' },
      ...(options.japanese ? { locale: { locale: 'ja', fallback: 'en' }, localeMessages: ['ja'] } : {}),
    } })
    await installModule(vuetifyModule, opts, nuxt)
  },
})
