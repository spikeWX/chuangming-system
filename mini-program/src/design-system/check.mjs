import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const root = resolve(process.cwd())
const required = [
  'src/design-system/tokens/colors.ts',
  'src/design-system/tokens/typography.ts',
  'src/design-system/tokens/spacing.ts',
  'src/design-system/tokens/motion.ts',
  'src/design-system/components/CmGlass.vue',
  'src/design-system/components/CmButton.vue',
  'src/design-system/components/CmCard.vue',
  'src/design-system/components/CmBentoGrid.vue',
  'src/design-system/components/CmSearchBar.vue',
  'src/design-system/components/CmBadge.vue',
  'src/design-system/components/CmTabBar.vue',
  'src/design-system/components/CmTopBar.vue',
  'src/pages/showcase/index.vue',
  'src/design-system/README.md',
]

for (const file of required) {
  assert.equal(existsSync(resolve(root, file)), true, `${file} should exist`)
}

const colors = readFileSync(resolve(root, 'src/design-system/tokens/colors.ts'), 'utf8')
for (const hex of ['#2563EB', '#153B75', '#06B6D4', '#F3F6FA', '#FFFFFF']) {
  assert.equal(colors.includes(hex), true, `brand color ${hex} must be preserved`)
}

const pages = JSON.parse(readFileSync(resolve(root, 'src/pages.json'), 'utf8'))
assert.equal(pages.pages[0].path, 'pages/projects/index')
assert.equal(pages.pages.some((page) => page.path === 'pages/showcase/index'), true)

const app = readFileSync(resolve(root, 'src/App.vue'), 'utf8')
assert.equal(app.includes('design-system'), false, 'design system must not take over global business styles')

const glass = readFileSync(resolve(root, 'src/design-system/styles/glass.scss'), 'utf8')
assert.equal(glass.includes('backdrop-filter: blur('), true)
assert.equal(glass.includes('cm-glass--fallback'), true)
assert.equal(glass.includes('cm-glass--low'), true)

console.log(`CM Glass checks passed: ${required.length} files`)
