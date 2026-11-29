import { defineConfig } from 'vite'
import { alias, entry, external, globals } from './vite.constants.ts'

export default defineConfig({
    define: {
        'import.meta.url': 'moduleUrl',
    },
    resolve: {
        alias,
    },
    build: {
        emptyOutDir: false,
        minify: false,
        lib: {
            entry,
            name: 'lh_rep',
            formats: ['umd'],
        },
        rolldownOptions: {
            external,
            output: {
                format: 'umd',
                globals,
                intro: "const moduleUrl = require('url').pathToFileURL(__filename).href",
            },
        },
    },
})
