'use client'

import { Check, Copy, FileCode2 } from 'lucide-react'
import { useState } from 'react'

type Token = {
  text: string
  className: string
}

const BASH_KEYWORDS = new Set([
  'if',
  'then',
  'else',
  'fi',
  'for',
  'do',
  'done',
  'set',
  'mkdir',
  'chmod',
  'rm',
  'export',
  'vault',
  'aws',
  'gpg',
  'trivy',
  'sonar-scanner',
])

const HCL_YAML_KEYWORDS = new Set([
  'true',
  'false',
  'null',
  'storage',
  'listener',
  'path',
  'capabilities',
  'ui',
  'disable_mlock',
  'api_addr',
  'cluster_addr',
  'services',
  'image',
  'environment',
  'volumes',
  'networks',
  'ports',
  'depends_on',
  'stages',
  'stage',
  'script',
  'rules',
  'needs',
])

function tokenizeLine(line: string, language: string): Token[] {
  const lang = language.toLowerCase()
  const trimmed = line.trimStart()

  if (trimmed.startsWith('#') || trimmed.startsWith('//')) {
    return [{ text: line, className: 'text-slate-500 italic' }]
  }

  if (lang === 'xml') {
    const xmlComment = trimmed.startsWith('<!--')
    if (xmlComment) {
      return [{ text: line, className: 'text-slate-500 italic' }]
    }
    const parts: Token[] = []
    const regex = /(<\/?[a-zA-Z0-9_-]+|\/?>|[a-zA-Z0-9_-]+(?==)|"[^"]*")/g
    let lastIndex = 0
    let match: RegExpExecArray | null

    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ text: line.slice(lastIndex, match.index), className: 'text-slate-200' })
      }
      const value = match[0]
      if (value.startsWith('<') || value === '>' || value === '/>') {
        parts.push({ text: value, className: 'text-sky-300' })
      } else if (value.startsWith('"')) {
        parts.push({ text: value, className: 'text-emerald-300' })
      } else {
        parts.push({ text: value, className: 'text-amber-300' })
      }
      lastIndex = regex.lastIndex
    }
    if (lastIndex < line.length) {
      parts.push({ text: line.slice(lastIndex), className: 'text-slate-200' })
    }
    return parts.length ? parts : [{ text: line, className: 'text-slate-200' }]
  }

  const tokens: Token[] = []
  const tokenRegex = /("[^"]*"|'[^']*'|\$\{?[A-Za-z0-9_]+\}?|--?[a-zA-Z0-9_-]+|[a-zA-Z0-9_.-]+(?=\s*:)|[a-zA-Z0-9_-]+|\b\d+\b)/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, match.index), className: 'text-slate-400' })
    }
    const value = match[0]
    if (value.startsWith('"') || value.startsWith("'")) {
      tokens.push({ text: value, className: 'text-emerald-300' })
    } else if (value.startsWith('$')) {
      tokens.push({ text: value, className: 'text-amber-300' })
    } else if (value.startsWith('-')) {
      tokens.push({ text: value, className: 'text-cyan-300' })
    } else if (line.slice(match.index + value.length).trimStart().startsWith(':')) {
      tokens.push({ text: value, className: 'text-sky-300' })
    } else if (BASH_KEYWORDS.has(value) || HCL_YAML_KEYWORDS.has(value)) {
      tokens.push({ text: value, className: 'text-teal-300 font-medium' })
    } else if (/^\d+$/.test(value)) {
      tokens.push({ text: value, className: 'text-amber-300' })
    } else {
      tokens.push({ text: value, className: 'text-slate-200' })
    }
    lastIndex = tokenRegex.lastIndex
  }

  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), className: 'text-slate-400' })
  }

  return tokens.length ? tokens : [{ text: line, className: 'text-slate-200' }]
}

export default function CodeBlock({
  code,
  language = 'bash',
  filename,
}: {
  code: string
  language?: string
  filename?: string
}) {
  const [copied, setCopied] = useState(false)
  const lines = code.replace(/\n$/, '').split('\n')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border bg-[#0F172A] shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <FileCode2 className="h-4 w-4 shrink-0 text-primary" />
          <span className="truncate font-mono text-xs font-semibold text-text-main">
            {filename || `${language.toLowerCase()} snippet`}
          </span>
          <span className="hidden rounded border border-border bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-text-muted sm:inline-block">
            {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-text-muted shadow-2xs transition hover:border-electric hover:text-primary"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-primary" />
              <span className="text-primary">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto p-4 font-mono text-[13px] leading-6">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, lineIndex) => (
              <tr key={`${lineIndex}-${line.slice(0, 12)}`} className="hover:bg-surface/60">
                <td
                  aria-hidden="true"
                  className="w-9 select-none pr-4 text-right align-top text-xs text-slate-500"
                >
                  {lineIndex + 1}
                </td>
                <td className="whitespace-pre align-top">
                  {line.length === 0
                    ? ' '
                    : tokenizeLine(line, language).map((token, tokenIdx) => (
                        <span key={tokenIdx} className={token.className}>
                          {token.text}
                        </span>
                      ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
