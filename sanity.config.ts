import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {studioPopup} from 'sanity-plugin-studio-popup'
import {studioBanner} from 'sanity-plugin-studio-banner'

export default defineConfig({
  name: 'default',
  title: 'Studio-banner',

  projectId: 'a2dd2cmv',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    // This sandbox only has a production dataset, so show the dataset banner everywhere to see it.
    studioBanner({datasetBanner: {hideFor: []}}),
    studioPopup(),
  ],

  schema: {
    types: schemaTypes,
  },

  document: {
    comments: {
      enabled: (context) => {
        return context.documentType !== 'studioBannerSettings'
      }
    }
  }
})
