// orval.config.ts
import { defineConfig } from 'orval';

export default defineConfig({
  backend: {
    input: './apps/citi-workshop-ui/src/schema/openapi.yaml', // your Flask OpenAPI URL
    output: {
      // choose where to generate code in your app
      target: 'apps/citi-workshop-ui/src/generated/',
      schemas: 'apps/citi-workshop-ui/src/generated/models',
      client: 'react-query',          // generates React Query hooks
      httpClient: 'fetch',            // use fetch instead of axios
      mode: 'tags-split',             // splits by OpenAPI tags
      mock: true,                     // generate MSW handlers + mock data
      clean: true,
      baseUrl: '${import.meta.env.VITE_API_BASE_URL}'
    },
    hooks: {
      // generate index files after Orval writes all files
      afterAllFilesWrite:
        'node tools/post-orval.js apps/citi-workshop-ui/src/generated apps/citi-workshop-ui/src/generated/models'
    },
  },
});