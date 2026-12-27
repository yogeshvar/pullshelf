/// <reference types="electron" />
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import * as baseline from '../electron/shelfText.ts'

// Packaged Electron puts the signed helper next to GestureHelper.
// Node tests and electron-vite preview use the local build.
function run(mode: 'title' | 'preview', input: string): string | null {
  if (/[^\u0000-\uD7FF\uE000-\u{10FFFF}]/u.test(input)) return null // unpaired UTF-16 surrogate
  const binary = process.resourcesPath && !process.defaultApp
    ? join(process.resourcesPath, 'ShelfText')
    : join(process.cwd(), 'native/bin/ShelfText')
  const result = spawnSync(binary, [mode, String(Buffer.byteLength(input))], { input, encoding: 'utf8', timeout: 500 })
  if (result.status !== 0 || !result.stdout?.endsWith('\n')) {
    if (!process.resourcesPath) throw result.error ?? new Error('ShelfText failed')
    console.warn('ShelfText failed, using built-in formatter')
    return null
  }
  return result.stdout.slice(0, -1)
}

// Match JS's UTF-16 length limits even for emoji.
export function titleFromBody(body: string): string {
  return run('title', body)?.slice(0, 80) ?? baseline.titleFromBody(body)
}

export function previewOf(text: string): string {
  return run('preview', text)?.slice(0, 180) ?? baseline.previewOf(text)
}
