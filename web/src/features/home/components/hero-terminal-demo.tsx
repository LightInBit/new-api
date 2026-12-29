/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Play } from 'lucide-react'
import { useState, useEffect, useRef, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { CopyButton } from '@/components/copy-button'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type AccentTone = 'primary' | 'gold' | 'info' | 'success'

interface ApiDemoConfig {
  id: string
  label: string
  providerTag: string
  upstream: string
  method: 'POST'
  endpoint: string
  headers: string[]
  request: string[]
  responseTemplate: (text: string, tokens: number) => string[]
  streamText: string
  rawCurl: string
  tokens: number
  latency: number
  accent: AccentTone
}

const DOT_CLASSES: Record<AccentTone, string> = {
  primary: 'bg-primary',
  gold: 'bg-brand-gold',
  info: 'bg-info',
  success: 'bg-success',
}

const ACCENT_TEXT_CLASSES: Record<AccentTone, string> = {
  primary: 'text-primary',
  gold: 'text-brand-gold',
  info: 'text-info',
  success: 'text-success',
}

const API_DEMOS: ApiDemoConfig[] = [
  {
    id: 'gpt-chat',
    label: 'Chat Completions',
    providerTag: 'OpenAI',
    upstream: 'OpenAI · US-East',
    method: 'POST',
    endpoint: '/v1/chat/completions',
    headers: ['"Authorization: Bearer sk-••••"'],
    request: [
      '"model": "gpt-5",',
      '"stream": true,',
      '"messages": [',
      '  { "role": "user", "content": "..." }',
      ']',
    ],
    responseTemplate: (text, tokens) => [
      '{',
      `  "choices": [{ "delta": { "content": "${text}" } }],`,
      `  "usage": { "total_tokens": ${tokens} }`,
      '}',
    ],
    streamText: 'Chat request routed cleanly via US-East.',
    rawCurl:
      'curl -X POST "/v1/chat/completions" -H "Authorization: Bearer sk-••••" -d \'{"model":"gpt-5","stream":true,"messages":[{"role":"user","content":"..."}]}\'',
    tokens: 27,
    latency: 142,
    accent: 'primary',
  },
  {
    id: 'responses',
    label: 'Responses API',
    providerTag: 'OpenAI',
    upstream: 'OpenAI · Responses',
    method: 'POST',
    endpoint: '/v1/responses',
    headers: ['"Authorization: Bearer sk-••••"'],
    request: ['"model": "gpt-5-mini",', '"input": "Analyze routing latency"'],
    responseTemplate: (text, tokens) => [
      '{',
      `  "output": [{ "type": "output_text", "text": "${text}" }],`,
      `  "usage": { "total_tokens": ${tokens} }`,
      '}',
    ],
    streamText: 'Response workflow ready with tool state.',
    rawCurl:
      'curl -X POST "/v1/responses" -H "Authorization: Bearer sk-••••" -d \'{"model":"gpt-5-mini","input":"Analyze routing latency"}\'',
    tokens: 31,
    latency: 168,
    accent: 'gold',
  },
  {
    id: 'claude',
    label: 'Messages',
    providerTag: 'Claude',
    upstream: 'Anthropic · Bedrock',
    method: 'POST',
    endpoint: '/v1/messages',
    headers: ['"x-api-key: sk-••••"', '"anthropic-version: 2023-06-01"'],
    request: [
      '"model": "claude-sonnet-4",',
      '"max_tokens": 1024,',
      '"messages": [{ "role": "user", "content": "..." }]',
    ],
    responseTemplate: (text, tokens) => [
      '{',
      `  "content": [{ "type": "text", "text": "${text}" }],`,
      `  "usage": { "output_tokens": ${tokens} }`,
      '}',
    ],
    streamText: 'Claude message routed with prompt cache.',
    rawCurl:
      'curl -X POST "/v1/messages" -H "x-api-key: sk-••••" -H "anthropic-version: 2023-06-01" -d \'{"model":"claude-sonnet-4","max_tokens":1024}\'',
    tokens: 29,
    latency: 156,
    accent: 'info',
  },
  {
    id: 'gemini',
    label: 'GenerateContent',
    providerTag: 'Gemini',
    upstream: 'Google · Vertex AI',
    method: 'POST',
    endpoint: '/v1beta/models/{model}:generateContent',
    headers: ['"x-goog-api-key: sk-••••"'],
    request: [
      '"contents": [',
      '  { "role": "user", "parts": [{ "text": "..." }] }',
      ']',
    ],
    responseTemplate: (text, tokens) => [
      '{',
      `  "candidates": [{ "content": { "parts": [{ "text": "${text}" }] } }],`,
      `  "usageMetadata": { "totalTokenCount": ${tokens} }`,
      '}',
    ],
    streamText: 'Gemini 2.5 Pro served via Vertex edge.',
    rawCurl:
      'curl -X POST "/v1beta/models/gemini-2.5-pro:generateContent" -H "x-goog-api-key: sk-••••" -d \'{"contents":[{"role":"user","parts":[{"text":"..."}]}]}\'',
    tokens: 25,
    latency: 93,
    accent: 'success',
  },
]

interface HeroTerminalDemoProps {
  className?: string
  activeIndex?: number
  onActiveIndexChange?: (index: number) => void
}

export function HeroTerminalDemo(props: HeroTerminalDemoProps) {
  const { t } = useTranslation()
  const [internalIndex, setInternalIndex] = useState(0)
  const [streamState, setStreamState] = useState<'idle' | 'streaming' | 'done'>(
    'idle'
  )
  const [streamCursor, setStreamCursor] = useState<number | null>(null)
  const streamTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const activeIndex = props.activeIndex ?? internalIndex
  const demo = API_DEMOS[activeIndex] ?? API_DEMOS[0]

  const clearStream = () => {
    if (streamTimerRef.current) {
      clearInterval(streamTimerRef.current)
      streamTimerRef.current = null
    }
  }

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) {
        clearInterval(streamTimerRef.current)
      }
    }
  }, [])

  const handleSelect = (index: number) => {
    if (index === activeIndex) return
    clearStream()
    setStreamState('idle')
    setStreamCursor(null)
    if (props.onActiveIndexChange) {
      props.onActiveIndexChange(index)
    } else {
      setInternalIndex(index)
    }
  }

  const handleRunTest = () => {
    clearStream()
    const fullText = demo.streamText
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) {
      setStreamCursor(fullText.length)
      setStreamState('done')
      return
    }

    setStreamState('streaming')
    setStreamCursor(0)
    let cursor = 0
    streamTimerRef.current = setInterval(() => {
      cursor += 3
      if (cursor >= fullText.length) {
        clearStream()
        setStreamCursor(fullText.length)
        setStreamState('done')
      } else {
        setStreamCursor(cursor)
      }
    }, 35)
  }

  let displayedText = demo.streamText
  if (streamCursor !== null && streamState === 'streaming') {
    displayedText = `${demo.streamText.slice(0, streamCursor)}▌`
  }

  const displayedTokens =
    streamCursor === null
      ? demo.tokens
      : Math.max(
          1,
          Math.round(
            (Math.min(streamCursor, demo.streamText.length) /
              demo.streamText.length) *
              demo.tokens
          )
        )

  const responseLines = demo.responseTemplate(displayedText, displayedTokens)

  let statusLabel = t('Ready')
  if (streamState === 'streaming') {
    statusLabel = t('Streaming')
  } else if (streamState === 'done') {
    statusLabel = t('200 Done')
  }

  let runButtonLabel = t('Run test request')
  if (streamState === 'streaming') {
    runButtonLabel = t('Streaming...')
  } else if (streamState === 'done') {
    runButtonLabel = t('Run again')
  }

  return (
    <div className={cn('w-full', props.className)}>
      <div className='border-border/80 bg-card relative overflow-hidden rounded-2xl border shadow-[0_28px_75px_-24px_rgba(15,23,42,0.16)] dark:border-white/[0.12] dark:shadow-[0_36px_96px_-24px_rgba(0,0,0,0.88)]'>
        {/* Optical top rim highlight */}
        <div
          aria-hidden='true'
          className='h-px w-full'
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, var(--primary) 30%, var(--info) 55%, var(--brand-gold) 80%, transparent 96%)',
          }}
        />

        {/* Window chrome bar */}
        <div className='border-border/60 flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3'>
          <div className='flex items-center gap-4'>
            <div className='flex items-center gap-1.5' aria-hidden='true'>
              <span className='bg-foreground/15 size-2.5 rounded-full' />
              <span className='bg-foreground/15 size-2.5 rounded-full' />
              <span className='bg-foreground/15 size-2.5 rounded-full' />
            </div>
            <div className='flex items-center gap-2 font-mono text-xs'>
              <span className='text-info font-medium'>CONSOLE</span>
              <span className='text-muted-foreground/50'>/</span>
              <span className='text-foreground font-sans font-medium'>
                {t('Multi-Protocol Live Console')}
              </span>
            </div>
          </div>

          <div className='flex items-center gap-3'>
            <div className='border-border/60 bg-muted/40 hidden items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-xs md:flex'>
              <span className='text-muted-foreground'>Client</span>
              <span className='text-muted-foreground/50'>──</span>
              <span className='bg-success size-1.5 rounded-full' />
              <span className='text-foreground'>{t('Gateway')}</span>
              <span className='text-muted-foreground/50'>──▶</span>
              <span className={cn('font-medium', ACCENT_TEXT_CLASSES[demo.accent])}>
                {demo.upstream}
              </span>
            </div>

            <Button
              type='button'
              variant='outline'
              size='sm'
              onClick={handleRunTest}
              disabled={streamState === 'streaming'}
              className='border-primary/35 bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary h-7 gap-1.5 rounded-md px-2.5 font-mono text-xs'
            >
              <Play className='size-3 fill-current' />
              <span>{runButtonLabel}</span>
            </Button>
          </div>
        </div>

        {/* 3-Column Console Body */}
        <div className='grid grid-cols-1 lg:grid-cols-12'>
          {/* Left Sidebar: Endpoints + Telemetry */}
          <div className='border-border/60 border-b p-4 lg:col-span-3 lg:border-r lg:border-b-0'>
            <div className='text-muted-foreground mb-2 px-2.5 font-mono text-[11px]'>
              {t('Endpoints')}
            </div>
            <div
              role='tablist'
              aria-label={t('API protocol routes')}
              className='-m-1 flex scroll-px-1 flex-row gap-1 overflow-x-auto p-1 lg:flex-col'
            >
              {API_DEMOS.map((item, index) => {
                const isActive = index === activeIndex
                return (
                  <button
                    key={item.id}
                    type='button'
                    role='tab'
                    aria-selected={isActive}
                    onClick={() => handleSelect(index)}
                    className={cn(
                      'flex h-9 items-center justify-between rounded-lg px-2.5 text-left text-[13px] whitespace-nowrap transition-colors',
                      isActive
                        ? 'bg-muted text-foreground ring-primary/30 font-medium ring-1'
                        : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                    )}
                  >
                    <span className='flex items-center gap-2'>
                      <span
                        className={cn('size-1.5 rounded-full', DOT_CLASSES[item.accent])}
                      />
                      <span>{item.label}</span>
                    </span>
                    <span className='text-muted-foreground/70 ml-3 hidden font-mono text-[11px] lg:inline'>
                      {item.providerTag}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className='border-border/60 mt-6 hidden border-t pt-5 lg:block'>
              <div className='text-muted-foreground mb-3 px-2.5 font-mono text-[11px]'>
                {t('Telemetry')}
              </div>
              <div className='space-y-2.5 px-2.5 font-mono text-xs tabular-nums'>
                <div className='flex items-center justify-between'>
                  <span className='text-muted-foreground'>{t('HTTP Status')}</span>
                  <span className='bg-success/12 text-success rounded px-1.5 py-0.5'>
                    200 OK
                  </span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-muted-foreground'>{t('TTFT Latency')}</span>
                  <span className='text-foreground font-medium'>
                    {demo.latency} ms
                  </span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-muted-foreground'>{t('Tokens')}</span>
                  <span className='text-info font-medium'>{displayedTokens}</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-muted-foreground'>{t('Est. Cost')}</span>
                  <span className='text-brand-gold font-medium'>
                    ${(displayedTokens * 0.00003).toFixed(5)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Main Code Stage */}
          <div className='bg-muted/25 flex flex-col justify-between p-5 lg:col-span-9 dark:bg-black/25'>
            <div className='border-border/60 mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3 font-mono text-xs'>
              <div className='flex min-w-0 items-center gap-2.5'>
                <span className='bg-primary/12 text-primary rounded px-1.5 py-0.5 font-semibold'>
                  {demo.method}
                </span>
                <code className='text-foreground truncate'>{demo.endpoint}</code>
              </div>
              <div className='flex items-center gap-2.5'>
                <span className='text-muted-foreground'>stream · sse</span>
                <CopyButton
                  value={demo.rawCurl}
                  variant='outline'
                  size='sm'
                  className='h-7 gap-1.5 rounded-md px-2 text-[11px]'
                  iconClassName='size-3'
                  aria-label={t('Copy cURL command')}
                >
                  <span>{t('Copy cURL')}</span>
                </CopyButton>
              </div>
            </div>

            <div className='grid min-h-[210px] grid-cols-1 gap-6 md:grid-cols-12'>
              {/* Request Payload */}
              <div className='md:col-span-7'>
                <div className='text-muted-foreground mb-2 font-mono text-[11px]'>
                  {t('Request Payload')}
                </div>
                <div className='overflow-x-auto font-mono text-[12.5px] leading-[1.68]'>
                  <CodeLine>
                    <Command>curl</Command> <Flag>-X</Flag> <Flag>POST</Flag>{' '}
                    <StringText>&quot;{demo.endpoint}&quot;</StringText>{' '}
                    <Muted>{'\\'}</Muted>
                  </CodeLine>
                  {demo.headers.map((header) => (
                    <CodeLine key={header} indent={2}>
                      <Flag>-H</Flag> <StringText>{header}</StringText>{' '}
                      <Muted>{'\\'}</Muted>
                    </CodeLine>
                  ))}
                  <CodeLine indent={2}>
                    <Flag>-d</Flag> <StringText>&apos;{'{'}</StringText>
                  </CodeLine>
                  {demo.request.map((line) => (
                    <CodeLine key={`${demo.id}-req-${line}`} indent={4}>
                      {tokenize(line)}
                    </CodeLine>
                  ))}
                  <CodeLine indent={2}>
                    <StringText>{'}'}&apos;</StringText>
                  </CodeLine>
                </div>
              </div>

              {/* Response Stream */}
              <div className='border-border/60 border-t pt-4 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-6'>
                <div className='text-muted-foreground mb-2 flex items-center justify-between font-mono text-[11px]'>
                  <span>{t('Response Stream')}</span>
                  <span className='text-success flex items-center gap-1.5'>
                    <span className='bg-success size-1.5 rounded-full' />
                    {statusLabel}
                  </span>
                </div>
                <div className='overflow-x-auto font-mono text-[12.5px] leading-[1.68]'>
                  {responseLines.map((line) => (
                    <CodeLine key={`${demo.id}-res-${line}`}>
                      {tokenize(line)}
                    </CodeLine>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile Telemetry Row */}
            <div className='border-border/60 mt-5 flex flex-wrap items-center gap-4 border-t pt-3 font-mono text-xs tabular-nums lg:hidden'>
              <span className='text-success'>200 OK</span>
              <span className='text-muted-foreground'>{demo.latency} ms</span>
              <span className='text-info'>{displayedTokens} tokens</span>
              <span className='text-brand-gold'>
                ${(displayedTokens * 0.00003).toFixed(5)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const STRING_RE = /"[^"]*"/g

function tokenize(input: string): ReactNode {
  const segments: ReactNode[] = []
  let cursor = 0
  const matches = [...input.matchAll(STRING_RE)]

  matches.forEach((match) => {
    const start = match.index ?? 0
    if (start > cursor) {
      segments.push(
        <Muted key={`m-${start}`}>{input.slice(cursor, start)}</Muted>
      )
    }
    const text = match[0]
    const after = input.slice(start + text.length).trimStart()
    const isKey = after.startsWith(':')
    if (isKey) {
      segments.push(<Key key={`k-${start}`}>{text}</Key>)
    } else {
      segments.push(<StringText key={`s-${start}`}>{text}</StringText>)
    }
    cursor = start + text.length
  })

  if (cursor < input.length) {
    segments.push(<Muted key='tail'>{input.slice(cursor)}</Muted>)
  }

  return segments
}

function CodeLine(props: { children: ReactNode; indent?: number }) {
  return (
    <div className='break-words whitespace-pre-wrap'>
      {props.indent ? (
        <span
          aria-hidden='true'
          className='inline-block'
          style={{ width: `${props.indent}ch` }}
        />
      ) : null}
      {props.children}
    </div>
  )
}

function Command(props: { children: ReactNode }) {
  return (
    <span className='font-medium text-emerald-600 dark:text-emerald-400'>
      {props.children}
    </span>
  )
}

function Flag(props: { children: ReactNode }) {
  return (
    <span className='text-blue-600 dark:text-blue-400'>{props.children}</span>
  )
}

function Key(props: { children: ReactNode }) {
  return (
    <span className='text-sky-700 dark:text-sky-300'>{props.children}</span>
  )
}

function StringText(props: { children: ReactNode }) {
  return (
    <span className='text-amber-700 dark:text-amber-300'>{props.children}</span>
  )
}

function Muted(props: { children: ReactNode }) {
  return <span className='text-foreground/55'>{props.children}</span>
}
