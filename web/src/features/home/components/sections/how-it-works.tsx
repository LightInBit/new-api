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
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { cn } from '@/lib/utils'

const CHANNEL_POOL = [
  {
    name: 'OpenAI · Enterprise US',
    models: 'gpt-5 · gpt-5-mini · responses',
    weight: '50%',
    latency: '142ms',
    dotClass: 'bg-primary',
  },
  {
    name: 'Anthropic · AWS Bedrock',
    models: 'claude-sonnet-4 · prompt-cache',
    weight: '30%',
    latency: '156ms',
    dotClass: 'bg-info',
  },
  {
    name: 'Google · Vertex AI Edge',
    models: 'gemini-2.5-pro · native-stream',
    weight: '20%',
    latency: '93ms',
    dotClass: 'bg-brand-gold',
  },
] as const

const AUDIT_STREAM = [
  {
    time: '13:14:09',
    model: 'gpt-5',
    channel: 'us-east',
    ttft: '138ms',
    tokens: '1,420',
    cost: '$0.0042',
    ttftClass: 'text-success',
  },
  {
    time: '13:14:07',
    model: 'claude-sonnet-4',
    channel: 'bedrock',
    ttft: '152ms',
    tokens: '3,180',
    cost: '$0.0095',
    ttftClass: 'text-success',
  },
  {
    time: '13:14:04',
    model: 'gemini-2.5-pro',
    channel: 'vertex',
    ttft: '91ms',
    tokens: '2,640',
    cost: '$0.0033',
    ttftClass: 'text-info',
  },
  {
    time: '13:14:01',
    model: 'deepseek-r1',
    channel: 'cn-edge',
    ttft: '84ms',
    tokens: '4,096',
    cost: '$0.0018',
    ttftClass: 'text-info',
  },
] as const

export function HowItWorks() {
  const { t } = useTranslation()
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      id: 'configure',
      tag: 'STEP 01 // CHANNELS',
      meta: '~ 30s',
      accentClass: 'text-info',
      title: t('Configure'),
      desc: t(
        'Add your API keys, set up channels and configure access permissions'
      ),
      stageTitle: 'channel-pool.config',
      stageBadge: t('Active Cluster'),
    },
    {
      id: 'connect',
      tag: 'STEP 02 // DROP-IN DIFF',
      meta: '2 LINES',
      accentClass: 'text-primary',
      title: t('Connect'),
      desc: t(
        'Connect through OpenAI, Claude, Gemini, and other compatible API routes'
      ),
      stageTitle: 'sdk/client.ts · git diff',
      stageBadge: t('2 Lines Changed'),
    },
    {
      id: 'monitor',
      tag: 'STEP 03 // OBSERVABILITY',
      meta: 'REAL-TIME',
      accentClass: 'text-success',
      title: t('Monitor'),
      desc: t('Track usage, costs and performance with real-time analytics'),
      stageTitle: 'audit-logs.stream',
      stageBadge: t('Live Telemetry'),
    },
  ]

  return (
    <section className='border-border/60 relative z-10 border-t px-6 py-24 md:py-28'>
      <div className='mx-auto max-w-[1220px]'>
        <AnimateInView className='mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end'>
          <div>
            <div className='text-info mb-2 font-mono text-xs font-medium'>
              03 // {t('How It Works')}
            </div>
            <h2 className='text-foreground text-[28px] leading-[1.2] font-semibold tracking-[-0.015em] md:text-[36px]'>
              {t('Three steps to get started')}
            </h2>
          </div>
          <p className='text-muted-foreground max-w-md text-sm'>
            {t(
              'Select a step to preview channel provisioning, two-line SDK migration, and live request auditing.'
            )}
          </p>
        </AnimateInView>

        <div className='grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12'>
          {/* Left 5 Cols: Interactive Vertical Step Rail */}
          <div
            role='tablist'
            aria-label={t('Three steps to get started')}
            className='flex flex-col justify-between gap-2 lg:col-span-5'
          >
            {steps.map((step, index) => {
              const isActive = index === activeStep
              return (
                <button
                  key={step.id}
                  type='button'
                  role='tab'
                  id={`home-step-tab-${step.id}`}
                  aria-selected={isActive}
                  aria-controls={`home-step-panel-${step.id}`}
                  onClick={() => setActiveStep(index)}
                  className={cn(
                    'w-full rounded-r-xl border-l-2 px-5 py-5 text-left transition-colors',
                    isActive
                      ? 'border-l-info bg-primary/8'
                      : 'border-l-border hover:bg-muted/40'
                  )}
                >
                  <div className='flex items-center justify-between font-mono text-xs'>
                    <span className={cn('font-medium', step.accentClass)}>
                      {step.tag}
                    </span>
                    <span className='text-muted-foreground text-[11px]'>
                      {step.meta}
                    </span>
                  </div>
                  <h3 className='text-foreground mt-2 text-base font-semibold'>
                    {step.title}
                  </h3>
                  <p className='text-muted-foreground mt-1.5 text-sm leading-relaxed'>
                    {step.desc}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Share a desktop grid cell so the tallest preview sets the row height. */}
          {steps.map((step, index) => (
            <div
              key={step.id}
              role='tabpanel'
              id={`home-step-panel-${step.id}`}
              aria-labelledby={`home-step-tab-${step.id}`}
              aria-hidden={index !== activeStep}
              className={cn(
                'border-border/80 bg-card flex-col overflow-hidden rounded-2xl border shadow-[0_24px_70px_-24px_rgba(15,23,42,0.14)] lg:col-span-7 lg:col-start-6 lg:row-start-1 dark:border-white/[0.12] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]',
                index === activeStep ? 'flex' : 'hidden lg:invisible lg:flex'
              )}
            >
              <div
                aria-hidden='true'
                className='h-px w-full'
                style={{
                  background:
                    'linear-gradient(90deg, var(--primary), var(--info), transparent)',
                }}
              />
              <div className='border-border/60 flex items-center justify-between border-b px-5 py-3 font-mono text-xs'>
                <span className='text-foreground font-medium'>
                  {step.stageTitle}
                </span>
                <span className='bg-info/12 text-info rounded px-2 py-0.5'>
                  {step.stageBadge}
                </span>
              </div>

              {step.id === 'configure' && (
                <div className='bg-muted/25 flex-1 p-5 font-mono text-xs dark:bg-black/25'>
                  <div className='mb-4 flex flex-wrap items-center justify-between gap-2'>
                    <span className='text-muted-foreground'>
                      ROUTING GROUP:{' '}
                      <strong className='text-foreground'>
                        production-default
                      </strong>
                    </span>
                    <span className='text-success'>
                      ● {t('Auto-Failover Enabled')}
                    </span>
                  </div>
                  <div className='bg-card divide-border/50 divide-y rounded-xl'>
                    {CHANNEL_POOL.map((channel) => (
                      <div
                        key={channel.name}
                        className='flex items-center justify-between px-4 py-3'
                      >
                        <div className='flex items-center gap-3'>
                          <span
                            className={cn(
                              'size-2 shrink-0 rounded-full',
                              channel.dotClass
                            )}
                          />
                          <div>
                            <div className='text-foreground font-sans text-sm font-medium'>
                              {channel.name}
                            </div>
                            <div className='text-muted-foreground mt-0.5 text-[11px]'>
                              {channel.models}
                            </div>
                          </div>
                        </div>
                        <div className='text-right tabular-nums'>
                          <div className='text-foreground font-medium'>
                            {t('Weight')} {channel.weight}
                          </div>
                          <div className='text-success mt-0.5 text-[11px]'>
                            {channel.latency} · {t('Healthy')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step.id === 'connect' && (
                <div className='bg-muted/25 flex-1 p-5 font-mono text-[12.5px] leading-[1.75] dark:bg-black/25'>
                  <div className='mb-3 flex items-center justify-between text-xs'>
                    <span className='text-muted-foreground'>
                      {t('Only 2 lines changed to switch gateway')}
                    </span>
                    <span className='text-success'>+2 -2</span>
                  </div>
                  <div className='bg-card overflow-x-auto rounded-xl p-4'>
                    <div className='text-muted-foreground'>
                      {"  import OpenAI from 'openai'"}
                    </div>
                    <div className='text-foreground/80 mt-2'>
                      {'  const client = new OpenAI({'}
                    </div>
                    <div className='bg-destructive/10 text-destructive -mx-4 px-4'>
                      - baseURL: &apos;https://api.openai.com/v1&apos;,
                    </div>
                    <div className='bg-success/12 text-success -mx-4 px-4'>
                      + baseURL: &apos;https://your-gateway.example/v1&apos;,
                    </div>
                    <div className='bg-destructive/10 text-destructive -mx-4 px-4'>
                      - apiKey: process.env.OPENAI_API_KEY,
                    </div>
                    <div className='bg-success/12 text-success -mx-4 px-4'>
                      + apiKey: process.env.GATEWAY_API_KEY,
                    </div>
                    <div className='text-foreground/80'>{'  })'}</div>
                    <div className='text-muted-foreground mt-3'>
                      {`  // ${t('Switch across any configured upstream model without changing SDK')}`}
                    </div>
                    <div className='text-foreground/80'>
                      {'  await client.chat.completions.create({'}
                    </div>
                    <div className='text-foreground/80'>
                      {"    model: 'claude-sonnet-4',"}
                    </div>
                    <div className='text-foreground/80'>
                      {"    messages: [{ role: 'user', content: '...' }],"}
                    </div>
                    <div className='text-foreground/80'>{'  })'}</div>
                  </div>
                </div>
              )}

              {step.id === 'monitor' && (
                <div className='bg-muted/25 flex-1 p-5 font-mono text-xs dark:bg-black/25'>
                  <div className='mb-4 flex items-center justify-between'>
                    <span className='text-muted-foreground'>
                      LIVE AUDIT STREAM
                    </span>
                    <span className='text-success'>
                      ● 99.98% SLA · 0 ERRORS
                    </span>
                  </div>
                  <div className='bg-card overflow-hidden rounded-xl'>
                    <div className='border-border/60 text-muted-foreground grid grid-cols-12 border-b px-4 py-2 text-[11px]'>
                      <span className='col-span-2'>{t('Time')}</span>
                      <span className='col-span-4'>{t('Model')}</span>
                      <span className='col-span-2 text-right'>TTFT</span>
                      <span className='col-span-2 text-right'>
                        {t('Tokens')}
                      </span>
                      <span className='col-span-2 text-right'>{t('Cost')}</span>
                    </div>
                    <div className='divide-border/50 divide-y tabular-nums'>
                      {AUDIT_STREAM.map((row) => (
                        <div
                          key={`${row.time}-${row.model}`}
                          className='grid grid-cols-12 items-center px-4 py-2.5'
                        >
                          <span className='text-muted-foreground col-span-2'>
                            {row.time}
                          </span>
                          <span className='text-foreground col-span-4 truncate'>
                            {row.model}{' '}
                            <span className='text-muted-foreground'>
                              · {row.channel}
                            </span>
                          </span>
                          <span
                            className={cn(
                              'col-span-2 text-right',
                              row.ttftClass
                            )}
                          >
                            {row.ttft}
                          </span>
                          <span className='text-muted-foreground col-span-2 text-right'>
                            {row.tokens}
                          </span>
                          <span className='text-brand-gold col-span-2 text-right'>
                            {row.cost}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
