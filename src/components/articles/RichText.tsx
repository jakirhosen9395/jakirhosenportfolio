import { Fragment } from 'react'

export default function RichText({ text }: { text: string }) {
  const segments = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)

  return (
    <>
      {segments.map((segment, index) => {
        if (segment.startsWith('`') && segment.endsWith('`') && segment.length >= 2) {
          return (
            <code
              key={index}
              className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[0.88em] text-primary"
            >
              {segment.slice(1, -1)}
            </code>
          )
        }

        if (segment.startsWith('**') && segment.endsWith('**') && segment.length >= 4) {
          return (
            <strong key={index} className="font-semibold text-text-main">
              {segment.slice(2, -2)}
            </strong>
          )
        }

        return <Fragment key={index}>{segment}</Fragment>
      })}
    </>
  )
}
