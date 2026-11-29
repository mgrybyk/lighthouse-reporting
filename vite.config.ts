import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { alias, external, globals } from './vite.constants.ts'

export default defineConfig({
    plugins: [
        viteStaticCopy({
            targets: [
                {
                    src: 'src/lighthouse.html',
                    dest: '',
                    rename: { stripBase: 1 },
                },
            ],
        }),
    ],
    resolve: {
        alias,
    },
    build: {
        emptyOutDir: true,
        minify: false,
        lib: {
            entry: [
                './src/index.ts',
                './src/hooks.ts',
                './src/lighthouseReports.ts',
                './src/playwrightLighthouseTest.ts',
                './src/storybookPlaywright.ts',
            ],
            formats: ['cjs', 'es'],
        },
        rolldownOptions: {
            platform: 'node',
            external: [...external, 'get-port', /^node:/],
            output: {
                globals: {
                    ...globals,
                    'get-port': 'getPort',
                },
            },
        },
    },
})
