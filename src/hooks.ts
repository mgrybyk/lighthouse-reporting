import os from 'os'
import path from 'path'
import fse from 'fs-extra'
import { fileURLToPath } from 'url'
import { INDEX_HTML, LH_OUT_DIR, PW_TMP_DIR } from './constants'

const reportDir = path.join(process.cwd(), process.env.LH_REPORT_DIR || LH_OUT_DIR)
const htmlTemplatePath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'lighthouse.html')

export async function lighthouseSetup() {
    await fse.ensureDir(reportDir)
    await fse.copyFile(htmlTemplatePath, path.join(reportDir, INDEX_HTML))
}

export async function lighthousePlaywrightTeardown() {
    await fse.remove(path.join(os.tmpdir(), PW_TMP_DIR))
}
