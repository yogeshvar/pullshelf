export function titleFromBody(body: string): string {
  const line = body
    .split('\n')
    .map((item) => item.trim())
    .find(Boolean)
  if (!line) return 'New note'
  return line.replace(/^#+\s*/, '').slice(0, 80) || 'New note'
}
export function previewOf(text: string): string {
  return text.replace(/\s+/g, ' ').trim().slice(0, 180)
}
