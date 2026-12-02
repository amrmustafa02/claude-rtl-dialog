import { expect, test } from 'claude-code/testing'
import { isolateLine, isolateQuestion, isolateText } from './register'

const RLI = '⁧'
const PDI = '⁩'

test('an Arabic line is wrapped right-to-left; English and code lines are not', () => {
  expect(isolateLine('تحب أسألك قبل أي قرار تكنيكال؟')).toBe(`${RLI}تحب أسألك قبل أي قرار تكنيكال؟${PDI}`)
  expect(isolateLine('const x = 1')).toBe('const x = 1')
  expect(isolateText('اسألني قبل أي قرار\nconst x = 1')).toBe(`${RLI}اسألني قبل أي قرار${PDI}\nconst x = 1`)
})

test('an already wrapped line is not wrapped twice', () => {
  const wrapped = `${RLI}سؤال؟${PDI}`
  expect(isolateLine(wrapped)).toBe(wrapped)
})

test('a question: every Arabic field is wrapped, a header over 12 characters is kept', () => {
  const q = isolateQuestion({
    question: 'نخزن الحرج فين؟',
    header: 'الاختيار الأفضل',
    multiSelect: false,
    options: [
      { label: 'Collection جديدة', description: 'document لكل job', preview: 'GET /x\nملاحظة' },
      { label: 'No', description: 'decide yourself' },
    ],
  })
  expect(q.question).toBe(`${RLI}نخزن الحرج فين؟${PDI}`)
  expect(q.header).toBe('الاختيار الأفضل')
  expect(q.options[0].label).toBe(`${RLI}Collection جديدة${PDI}`)
  expect(q.options[0].description).toBe(`${RLI}document لكل job${PDI}`)
  expect(q.options[0].preview).toBe(`GET /x\n${RLI}ملاحظة${PDI}`)
  expect(q.options[1]).toEqual({ label: 'No', description: 'decide yourself' })
  expect(isolateQuestion({ question: 'q', header: 'وضع', multiSelect: false, options: [] }).header).toBe(`${RLI}وضع${PDI}`)
})
