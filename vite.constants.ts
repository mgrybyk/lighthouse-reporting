import { fileURLToPath } from 'node:url'

export const globals = {
    path: 'path',
    net: 'net',
    os: 'os',
    url: 'url',
    'fs-extra': 'fse',
    '@playwright/test': '@playwright/test',
}
export const external = ['path', 'os', 'net', 'url', 'fs-extra', '@playwright/test']
export const alias = {
    'node:net': 'net',
    'node:os': 'os',
}
export const entry = fileURLToPath(new URL('./src/index.ts', import.meta.url))
