import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 't6d4agtm',
    dataset: 'production'
  },
  deployment: {
    appId: 'qbppoifk4neo0hegfyo3tw3b',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  }
})
