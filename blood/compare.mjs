import assert from 'node:assert/strict'
import * as blood from './text.ts'
import * as original from '../electron/shelfText.ts'

const cases = [
  '', '   ', '##', ' ##  \nnext', '\n\r\n   ###   First  line\nSecond',
  '# # spaced', 'A\t B\r\n C', '\ufeff#\u00a0வணக்கம் 👋', 'a\0b',
  '📚'.repeat(200), 'a'.repeat(79) + '🙂', 'a'.repeat(179) + '🙂',
  'a' + ' '.repeat(199998) + 'b', '漢'.repeat(200000), 'a\ud800b'
]
for (const fn of ['titleFromBody', 'previewOf']) {
  for (const text of cases) assert.equal(blood[fn](text), original[fn](text))
  console.log(fn, cases.length, 'cases passed')
}

if (process.argv.includes('--bench')) {
  const sample = '## Launch notes\n\n  Review the changelog.  '.repeat(20)
  for (const fn of ['titleFromBody', 'previewOf']) {
    for (const [label, implementation] of [['TypeScript', original], ['Blood + process startup', blood]]) {
      const times = []
      for (let i = 0; i < 105; i++) {
        const start = performance.now()
        implementation[fn](sample)
        if (i >= 5) times.push(performance.now() - start)
      }
      times.sort((a, b) => a - b)
      console.log(fn, label, 'median', times[49].toFixed(4), 'ms, p95', times[94].toFixed(4), 'ms')
    }
  }
}
