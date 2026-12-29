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
import { useTranslation } from 'react-i18next'

import { cn } from '@/lib/utils'

interface StatsProps {
  className?: string
}

const UPSTREAM_ITEMS = [
  'OpenAI · GPT-5',
  'Anthropic · Claude 4',
  'Google · Gemini 2.5',
  'DeepSeek · R1/V3',
  'Qwen · Max',
  'Doubao · Seed',
  'AWS Bedrock',
  'Vertex AI',
] as const

const CLIENT_ITEMS: ReadonlyArray<{ name: string; href?: string }> = [
  { name: 'Cherry Studio', href: 'https://cherry-ai.com' },
  { name: 'CC Switch', href: 'https://ccswitch.io' },
  { name: 'Cline / Roo' },
  { name: 'Dify Workflow' },
  { name: 'OpenWebUI' },
  { name: 'LobeHub' },
  { name: 'Cursor / Continue' },
  { name: 'LangChain / SDK' },
]

export function Stats(props: StatsProps) {
  const { t } = useTranslation()

  const metrics = [
    {
      value: '50',
      suffix: '+',
      tag: 'NODES',
      label: t('upstream services integrated'),
      accentText: 'text-primary',
      barClass: 'bg-primary',
      filledBars: 3,
    },
    {
      value: '100',
      suffix: '+',
      tag: 'MODELS',
      label: t('model billing support'),
      accentText: 'text-info',
      barClass: 'bg-info',
      filledBars: 4,
    },
    {
      value: '50',
      suffix: '+',
      tag: 'ROUTES',
      label: t('compatible API routes'),
      accentText: 'text-brand-gold',
      barClass: 'bg-brand-gold',
      filledBars: 3,
    },
    {
      value: '10',
      suffix: '+',
      tag: 'POLICIES',
      label: t('scheduling controls'),
      accentText: 'text-success',
      barClass: 'bg-success',
      filledBars: 2,
    },
  ]

  return (
    <section
      className={cn(
        'border-border/60 bg-card/50 relative z-10 border-y',
        props.className
      )}
    >
      <div className='mx-auto max-w-[1220px] px-6 py-12 md:py-14'>
        <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12'>
          {/* Left 5 Cols: Asymmetric 2x2 Precision Telemetry Cluster */}
          <div className='grid grid-cols-2 gap-x-8 gap-y-7 lg:col-span-5'>
            {metrics.map((metric) => (
              <div key={metric.tag}>
                <div className='flex items-baseline gap-1'>
                  <span className='text-foreground font-mono text-[30px] leading-none font-medium tracking-tight tabular-nums md:text-[34px]'>
                    {metric.value}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-lg font-medium',
                      metric.accentText
                    )}
                  >
                    {metric.suffix}
                  </span>
                  <span className='text-muted-foreground/70 ml-auto font-mono text-[10px]'>
                    {metric.tag}
                  </span>
                </div>
                <div className='mt-2.5 flex gap-1' aria-hidden='true'>
                  {[0, 1, 2, 3].map((seg) => (
                    <span
                      key={seg}
                      className={cn(
                        'h-1 flex-1 rounded-full',
                        metric.barClass,
                        seg < metric.filledBars ? 'opacity-100' : 'opacity-25'
                      )}
                    />
                  ))}
                </div>
                <div className='text-muted-foreground mt-2 text-xs'>
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Right 7 Cols: Dual-Track Ecosystem Stream */}
          <div className='border-border/60 min-w-0 border-t pt-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10'>
            <div className='mb-4 flex items-center justify-between font-mono text-[11px]'>
              <span className='text-muted-foreground'>
                {t('Connected Upstreams & Clients')}
              </span>
              <span className='text-success flex items-center gap-1.5'>
                <span className='bg-success size-1.5 rounded-full' />
                {t('Live Sync')}
              </span>
            </div>

            <div className='home-marquee-mask space-y-3 overflow-hidden'>
              {/* Row 1: Upstream AI Providers */}
              <div className='home-marquee-left gap-2.5'>
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1 || undefined}
                    className='flex items-center gap-2.5 pr-2.5 font-mono text-xs'
                  >
                    {UPSTREAM_ITEMS.map((item) => (
                      <span
                        key={`${dup}-${item}`}
                        className='border-border/60 bg-background/80 text-foreground rounded-lg border px-3 py-1.5 whitespace-nowrap'
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ))}
              </div>

              {/* Row 2: Ecosystem Clients */}
              <div className='home-marquee-right gap-2.5'>
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1 || undefined}
                    className='flex items-center gap-2.5 pr-2.5 text-xs'
                  >
                    {CLIENT_ITEMS.map((item) => {
                      if (item.href && dup === 0) {
                        return (
                          <a
                            key={`${dup}-${item.name}`}
                            href={item.href}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='border-border/60 bg-muted/40 text-muted-foreground hover:border-primary/40 hover:text-foreground rounded-lg border px-3 py-1.5 whitespace-nowrap transition-colors'
                          >
                            {item.name}
                          </a>
                        )
                      }
                      return (
                        <span
                          key={`${dup}-${item.name}`}
                          className='border-border/60 bg-muted/40 text-muted-foreground rounded-lg border px-3 py-1.5 whitespace-nowrap'
                        >
                          {item.name}
                        </span>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
