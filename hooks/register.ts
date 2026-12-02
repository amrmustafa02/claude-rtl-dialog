import type { Register } from 'claude-code'

// The question dialog lays every line out left-to-right. An Arabic line with
// English words in it then comes out with its words in the wrong order. Each
// line that holds Arabic is wrapped in a right-to-left isolate (RLI … PDI):
// invisible characters that make that line read right-to-left, with its English
// words kept in place. Lines without Arabic (code, English) are left alone.
// The rewrite only changes what the dialog draws, not what the model asked.

const ARABIC = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/
const RLI = '⁧'
const PDI = '⁩'
// The tool's schema caps a header chip at 12 characters.
const HEADER_MAX = 12

export const isolateLine = (line: string): string =>
  ARABIC.test(line) && !line.startsWith(RLI) ? `${RLI}${line}${PDI}` : line

// An isolate ends at a line break, so each line gets its own.
export const isolateText = (text: string): string =>
  text.split('\n').map(isolateLine).join('\n')

type Option = { label: string; description: string; preview?: string }
type Question = { question: string; header: string; options: Option[]; multiSelect: boolean }

const isQuestion = (q: unknown): q is Question =>
  typeof q === 'object' && q !== null &&
  typeof (q as Question).question === 'string' &&
  typeof (q as Question).header === 'string' &&
  Array.isArray((q as Question).options)

export const isolateQuestion = (q: Question): Question => {
  const header = isolateText(q.header)
  return {
    ...q,
    question: isolateText(q.question),
    header: header.length <= HEADER_MAX ? header : q.header,
    options: q.options.map(o => ({
      ...o,
      label: isolateText(o.label),
      description: isolateText(o.description),
      ...(typeof o.preview === 'string' ? { preview: isolateText(o.preview) } : {}),
    })),
  }
}

export const register: Register = on => {
  on('ui.render', { component: 'AskUserQuestion' }, ($, e, next) => {
    const questions = e.props.questions
    if (!questions.every(isQuestion)) return next(e)
    return next({ ...e, props: { ...e.props, questions: questions.map(isolateQuestion) } })
  })
}
