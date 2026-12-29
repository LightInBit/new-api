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
import { ArrowLeftRight, Database, ShieldCheck, Zap } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { cn } from '@/lib/utils'

interface FeaturesProps {
  className?: string
}

type TimeframeKey = '1h' | '24h' | '7d'

interface TimeframeData {
  metric: string
  deltaKey: string
  peakText: string
  peakY: number
  mainPath: string
  cyanPath: string
  goldPath: string
  mirrorPath: string
}

const TIMEFRAME_DATA: Record<TimeframeKey, TimeframeData> = {
  '1h': {
    metric: '114 ms',
    deltaKey: '-22% vs last hour',
    peakText: '154.6k req/min',
    peakY: 26,
    mainPath: 'M 48 112 C 140 112, 220 26, 320 26 C 420 26, 500 112, 612 112',
    cyanPath: 'M 48 112 C 155 112, 235 54, 320 54 C 405 54, 490 112, 612 112',
    goldPath: 'M 48 112 C 170 112, 245 78, 320 78 C 395 78, 480 112, 612 112',
    mirrorPath:
      'M 48 112 C 145 112, 220 176, 320 176 C 420 176, 500 112, 612 112',
  },
  '24h': {
    metric: '128 ms',
    deltaKey: '-18% vs yesterday',
    peakText: '148.2k req/min',
    peakY: 32,
    mainPath: 'M 48 112 C 150 112, 212 32, 320 32 C 428 32, 492 112, 612 112',
    cyanPath: 'M 48 112 C 160 112, 226 60, 320 60 C 414 60, 484 112, 612 112',
    goldPath: 'M 48 112 C 172 112, 238 84, 320 84 C 402 84, 476 112, 612 112',
    mirrorPath:
      'M 48 112 C 150 112, 216 184, 320 184 C 424 184, 496 112, 612 112',
  },
  '7d': {
    metric: '134 ms',
    deltaKey: '-14% vs last week',
    peakText: '139.0k req/min',
    peakY: 40,
    mainPath: 'M 48 112 C 155 112, 225 40, 320 40 C 415 40, 485 112, 612 112',
    cyanPath: 'M 48 112 C 165 112, 235 66, 320 66 C 405 66, 475 112, 612 112',
    goldPath: 'M 48 112 C 180 112, 245 88, 320 88 C 395 88, 465 112, 612 112',
    mirrorPath:
      'M 48 112 C 155 112, 225 168, 320 168 C 415 168, 485 112, 612 112',
  },
}

const EDGE_REGIONS = [
  { region: 'US-EAST', value: '142 ms · 99.9%', dotClass: 'bg-success' },
  { region: 'TOKYO', value: '89 ms · 99.9%', dotClass: 'bg-success' },
  { region: 'SINGAPORE', value: '93 ms · 100%', dotClass: 'bg-success' },
  { region: 'FRANKFURT', value: '156 ms · Standby', dotClass: 'bg-brand-gold' },
] as const

const LEDGER_ROWS = [
  {
    model: 'Claude Sonnet 4',
    tokens: '42,810,400',
    cost: '$616.51',
    dotClass: 'bg-primary',
  },
  {
    model: 'GPT-5 / Responses',
    tokens: '24,190,200',
    cost: '$359.63',
    dotClass: 'bg-info',
  },
  {
    model: 'Gemini 2.5 Pro',
    tokens: '19,440,800',
    cost: '$179.82',
    dotClass: 'bg-brand-gold',
  },
  {
    model: 'DeepSeek / Qwen',
    tokens: '51,204,100',
    cost: '$128.44',
    dotClass: 'bg-success',
  },
] as const

export function Features(props: FeaturesProps) {
  const { t } = useTranslation()
  const [timeframe, setTimeframe] = useState<TimeframeKey>('24h')
  const [cardTransform, setCardTransform] = useState(
    'perspective(700px) rotateY(0deg) rotateX(0deg)'
  )

  const tf = TIMEFRAME_DATA[timeframe]

  const handleCardMove = (event: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setCardTransform(
      `perspective(700px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 12).toFixed(2)}deg)`
    )
  }

  const handleCardLeave = () => {
    setCardTransform('perspective(700px) rotateY(0deg) rotateX(0deg)')
  }

  return (
    <div className={cn('relative z-10', props.className)}>
      {/* Capability 01: Multi-Protocol Routing Engine & Telemetry */}
      <section className='mx-auto max-w-[1220px] px-6 py-24 md:py-32'>
        <div className='grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14'>
          <AnimateInView className='lg:col-span-5'>
            <div className='text-info mb-3 font-mono text-xs font-medium'>
              01 // {t('Routing Engine')}
            </div>
            <h2 className='text-foreground text-[28px] leading-[1.2] font-semibold tracking-[-0.015em] md:text-[36px]'>
              {t('Multi-protocol smart routing,')}
              <br />
              {t('millisecond stability at scale')}
            </h2>
            <p className='text-muted-foreground mt-4 text-[15px] leading-[1.68]'>
              {t(
                'Translate OpenAI, Claude, and Gemini protocols at the gateway core with live upstream health probes. Automatic failover shifts traffic to healthy channels within milliseconds.'
              )}
            </p>

            <div className='mt-8 space-y-5'>
              <div className='flex items-start gap-3.5'>
                <div className='border-border/70 bg-card mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border'>
                  <ArrowLeftRight
                    className='text-primary size-4'
                    strokeWidth={1.6}
                  />
                </div>
                <div>
                  <h3 className='text-foreground text-sm font-medium'>
                    {t('Weighted Load Balancing & Auto Failover')}
                  </h3>
                  <p className='text-muted-foreground mt-1 text-[13px] leading-relaxed'>
                    {t(
                      'Dynamically distribute requests by channel weight, error rate, and TTFT latency.'
                    )}
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-3.5'>
                <div className='border-border/70 bg-card mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border'>
                  <Zap className='text-info size-4' strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className='text-foreground text-sm font-medium'>
                    {t('Native Go High-Concurrency Streaming')}
                  </h3>
                  <p className='text-muted-foreground mt-1 text-[13px] leading-relaxed'>
                    {t(
                      'Ultra-low proxy overhead with full support for SSE, tool calling, and multimodal streams.'
                    )}
                  </p>
                </div>
              </div>
            </div>
          </AnimateInView>

          <AnimateInView delay={100} className='lg:col-span-7'>
            <div className='border-border/80 bg-card relative overflow-hidden rounded-2xl border shadow-[0_24px_70px_-24px_rgba(15,23,42,0.14)] dark:border-white/[0.12] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]'>
              <span
                aria-hidden='true'
                className='home-hud-cross top-2.5 left-2.5'
              />
              <span
                aria-hidden='true'
                className='home-hud-cross top-2.5 right-2.5'
              />

              <div className='p-6'>
                <div className='flex flex-wrap items-center justify-between gap-4'>
                  <div>
                    <div className='text-muted-foreground font-mono text-[11px]'>
                      {t('Global Throughput & Latency')}
                    </div>
                    <div className='mt-1.5 flex items-baseline gap-3'>
                      <span className='text-foreground font-mono text-[30px] font-medium tracking-tight tabular-nums'>
                        {tf.metric}
                      </span>
                      <span className='bg-success/12 text-success rounded-md px-2 py-0.5 font-mono text-xs'>
                        {t(tf.deltaKey)}
                      </span>
                    </div>
                  </div>

                  <div
                    role='group'
                    aria-label={t('Telemetry time range')}
                    className='border-border/70 bg-muted/40 inline-flex rounded-lg border p-0.5 font-mono text-xs'
                  >
                    {(['1h', '24h', '7d'] as const).map((key) => {
                      const active = timeframe === key
                      return (
                        <button
                          key={key}
                          type='button'
                          aria-pressed={active}
                          onClick={() => setTimeframe(key)}
                          className={cn(
                            'rounded-md px-2.5 py-1 uppercase transition-colors',
                            active
                              ? 'bg-card text-foreground ring-primary/30 font-medium shadow-xs ring-1'
                              : 'text-muted-foreground hover:text-foreground'
                          )}
                        >
                          {key}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Luminous Mirrored Multi-Series Curve Chart */}
                <div className='mt-5 w-full overflow-x-auto'>
                  <svg
                    viewBox='0 0 640 230'
                    className='h-[215px] w-full min-w-[460px]'
                    role='img'
                    aria-label={t('Real-time request throughput and latency chart')}
                  >
                    <defs>
                      <linearGradient
                        id='home-accent-fill'
                        x1='0'
                        y1='0'
                        x2='0'
                        y2='1'
                      >
                        <stop
                          offset='0%'
                          stopColor='var(--primary)'
                          stopOpacity='0.3'
                        />
                        <stop
                          offset='100%'
                          stopColor='var(--primary)'
                          stopOpacity='0'
                        />
                      </linearGradient>
                      <linearGradient
                        id='home-info-fill'
                        x1='0'
                        y1='0'
                        x2='0'
                        y2='1'
                      >
                        <stop
                          offset='0%'
                          stopColor='var(--info)'
                          stopOpacity='0.18'
                        />
                        <stop
                          offset='100%'
                          stopColor='var(--info)'
                          stopOpacity='0'
                        />
                      </linearGradient>
                      <linearGradient
                        id='home-mirror-fill'
                        x1='0'
                        y1='0'
                        x2='0'
                        y2='1'
                      >
                        <stop
                          offset='0%'
                          stopColor='var(--muted-foreground)'
                          stopOpacity='0'
                        />
                        <stop
                          offset='100%'
                          stopColor='var(--muted-foreground)'
                          stopOpacity='0.14'
                        />
                      </linearGradient>
                    </defs>

                    <g stroke='var(--border)' strokeWidth='1'>
                      <line x1='40' y1='24' x2='624' y2='24' />
                      <line x1='40' y1='68' x2='624' y2='68' />
                      <line x1='40' y1='112' x2='624' y2='112' />
                      <line x1='40' y1='156' x2='624' y2='156' />
                      <line x1='40' y1='200' x2='624' y2='200' />
                    </g>

                    <g
                      fill='var(--muted-foreground)'
                      fontSize='11.5'
                      className='font-mono tabular-nums'
                    >
                      <text x='0' y='28'>
                        160k
                      </text>
                      <text x='6' y='72'>
                        80k
                      </text>
                      <text x='22' y='116'>
                        0
                      </text>
                      <text x='6' y='160'>
                        40k
                      </text>
                      <text x='6' y='204'>
                        80k
                      </text>
                    </g>

                    <path
                      d={`${tf.mirrorPath} Z`}
                      fill='url(#home-mirror-fill)'
                    />
                    <path
                      d={tf.mirrorPath}
                      fill='none'
                      stroke='var(--muted-foreground)'
                      strokeOpacity='0.45'
                      strokeWidth='1.5'
                    />
                    <path
                      d={`${tf.mainPath} Z`}
                      fill='url(#home-accent-fill)'
                    />
                    <path
                      d={`${tf.cyanPath} Z`}
                      fill='url(#home-info-fill)'
                    />
                    <path
                      d={tf.mainPath}
                      fill='none'
                      stroke='var(--primary)'
                      strokeWidth='2.4'
                    />
                    <path
                      d={tf.cyanPath}
                      fill='none'
                      stroke='var(--info)'
                      strokeWidth='1.8'
                    />
                    <path
                      d={tf.goldPath}
                      fill='none'
                      stroke='var(--brand-gold)'
                      strokeWidth='1.6'
                    />

                    <line
                      x1='320'
                      y1={tf.peakY}
                      x2='320'
                      y2='178'
                      stroke='var(--info)'
                      strokeOpacity='0.4'
                      strokeDasharray='3 3'
                    />
                    <circle
                      cx='320'
                      cy={tf.peakY}
                      r='4.5'
                      fill='var(--background)'
                      stroke='var(--primary)'
                      strokeWidth='2.5'
                    />
                    <g transform='translate(334, 14)'>
                      <rect
                        width='130'
                        height='26'
                        rx='6'
                        fill='var(--muted)'
                        stroke='var(--border)'
                      />
                      <text
                        x='10'
                        y='17'
                        fill='var(--foreground)'
                        fontSize='11.5'
                        className='font-mono tabular-nums'
                      >
                        {tf.peakText}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Live Edge Channel Health Strip */}
              <div className='border-border/60 bg-muted/25 divide-border/60 grid grid-cols-2 divide-x divide-y border-t font-mono text-xs sm:grid-cols-4 sm:divide-y-0 dark:bg-black/20'>
                {EDGE_REGIONS.map((item) => (
                  <div key={item.region} className='px-4 py-3'>
                    <div className='flex items-center justify-between'>
                      <span className='text-muted-foreground'>
                        {item.region}
                      </span>
                      <span
                        className={cn('size-1.5 rounded-full', item.dotClass)}
                      />
                    </div>
                    <div className='text-foreground mt-1 font-medium tabular-nums'>
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateInView>
        </div>
      </section>

      {/* Capability 02: Precision Billing Ledger & Hardware-Grade API Key Card */}
      <section className='border-border/60 border-t'>
        <div className='mx-auto max-w-[1220px] px-6 py-24 md:py-32'>
          <div className='grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14'>
            <AnimateInView
              delay={100}
              className='order-2 lg:order-1 lg:col-span-7'
            >
              <div className='border-border/80 bg-card relative overflow-hidden rounded-2xl border shadow-[0_24px_70px_-24px_rgba(15,23,42,0.14)] dark:border-white/[0.12] dark:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]'>
                <div className='border-border/60 relative flex flex-col justify-between gap-6 border-b px-6 py-6 sm:flex-row sm:items-center'>
                  <div>
                    <div className='text-muted-foreground font-mono text-[11px]'>
                      {t('Real-Time Billing Ledger')}
                    </div>
                    <div className='mt-1.5 flex items-baseline gap-2.5'>
                      <span className='text-foreground font-mono text-[32px] font-medium tracking-tight tabular-nums'>
                        $1,284.40
                      </span>
                    </div>
                    <div className='mt-2 flex items-center gap-2 font-mono text-xs tabular-nums'>
                      <span className='text-success'>
                        {t('35.8% budget remaining')}
                      </span>
                      <span className='text-muted-foreground/50'>·</span>
                      <span className='text-muted-foreground'>
                        {t('Quota $2,000.00')}
                      </span>
                    </div>
                  </div>

                  {/* Interactive 3D-Tilt Metallic API Key Card */}
                  <div
                    onMouseMove={handleCardMove}
                    onMouseLeave={handleCardLeave}
                    style={{ transform: cardTransform }}
                    className='home-key-card w-full shrink-0 cursor-default rounded-xl p-4 text-slate-100 sm:w-[244px]'
                  >
                    <div className='relative z-10 flex items-center justify-between'>
                      <div className='flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider'>
                        <svg
                          width='14'
                          height='14'
                          viewBox='0 0 24 24'
                          fill='none'
                          aria-hidden='true'
                        >
                          <path
                            d='M12 2.5L21 19.5H3L12 2.5Z'
                            stroke='#22d3ee'
                            strokeWidth='2'
                            strokeLinejoin='round'
                          />
                        </svg>
                        <span>API TOKEN</span>
                      </div>
                      <span className='rounded bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300'>
                        PROD
                      </span>
                    </div>
                    <div className='relative z-10 mt-4 flex items-center justify-between'>
                      <div
                        aria-hidden='true'
                        className='h-5 w-7 rounded-[4px] border border-amber-300/45'
                        style={{
                          background:
                            'linear-gradient(135deg, #f5d487 0%, #b88428 100%)',
                        }}
                      />
                      <span className='font-mono text-[11px] text-white/60'>
                        TIER · 1.0x
                      </span>
                    </div>
                    <div className='relative z-10 mt-4 flex items-center justify-between font-mono text-xs'>
                      <span className='tracking-wider text-white/90'>
                        sk-qy •••• 4821
                      </span>
                      <span className='text-[10px] text-emerald-400'>
                        ● ACTIVE
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stacked Share Bar */}
                <div className='px-6 pt-5 pb-2'>
                  <div className='bg-muted flex h-2 w-full overflow-hidden rounded-full'>
                    <div className='bg-primary w-[48%]' />
                    <div className='bg-info w-[28%]' />
                    <div className='bg-brand-gold w-[14%]' />
                    <div className='bg-success w-[10%]' />
                  </div>
                </div>

                {/* Ledger Rows */}
                <div className='px-6 py-4'>
                  <div className='border-border/60 text-muted-foreground grid grid-cols-12 border-b pb-2.5 font-mono text-[11px]'>
                    <span className='col-span-5'>{t('Model')}</span>
                    <span className='col-span-4 text-right'>{t('Tokens')}</span>
                    <span className='col-span-3 text-right'>{t('Cost')}</span>
                  </div>
                  <div className='divide-border/50 divide-y font-mono text-[13px] tabular-nums'>
                    {LEDGER_ROWS.map((row) => (
                      <div
                        key={row.model}
                        className='grid grid-cols-12 items-center py-3'
                      >
                        <span className='text-foreground col-span-5 flex items-center gap-2 font-sans text-sm'>
                          <span
                            className={cn(
                              'size-2 shrink-0 rounded-full',
                              row.dotClass
                            )}
                          />
                          <span className='truncate'>{row.model}</span>
                        </span>
                        <span className='text-muted-foreground col-span-4 text-right'>
                          {row.tokens}
                        </span>
                        <span className='text-foreground col-span-3 text-right font-medium'>
                          {row.cost}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimateInView>

            <AnimateInView className='order-1 lg:order-2 lg:col-span-5'>
              <div className='text-brand-gold mb-3 font-mono text-xs font-medium'>
                02 // {t('Precision Billing & Security')}
              </div>
              <h2 className='text-foreground text-[28px] leading-[1.2] font-semibold tracking-[-0.015em] md:text-[36px]'>
                {t('Token-level billing,')}
                <br />
                {t('enterprise security & audit')}
              </h2>
              <p className='text-muted-foreground mt-4 text-[15px] leading-[1.68]'>
                {t(
                  'Meter every request with group multipliers, tiered pricing, and prompt cache discounts. Issue scoped API tokens with quota caps and model allowlists for teams.'
                )}
              </p>

              <div className='mt-8 space-y-5'>
                <div className='flex items-start gap-3.5'>
                  <div className='border-border/70 bg-card mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border'>
                    <ShieldCheck
                      className='text-brand-gold size-4'
                      strokeWidth={1.6}
                    />
                  </div>
                  <div>
                    <h3 className='text-foreground text-sm font-medium'>
                      {t('Zero-Trust Auth & Fine-Grained Access')}
                    </h3>
                    <p className='text-muted-foreground mt-1 text-[13px] leading-relaxed'>
                      {t(
                        'Built-in Passkey, TOTP, OAuth/OIDC, IP allowlists, and role-based access control.'
                      )}
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3.5'>
                  <div className='border-border/70 bg-card mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border'>
                    <Database
                      className='text-success size-4'
                      strokeWidth={1.6}
                    />
                  </div>
                  <div>
                    <h3 className='text-foreground text-sm font-medium'>
                      {t('Open Source & Multi-Database Architecture')}
                    </h3>
                    <p className='text-muted-foreground mt-1 text-[13px] leading-relaxed'>
                      {t(
                        'Self-host with SQLite, MySQL, PostgreSQL, ClickHouse log storage, and Redis clusters.'
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </AnimateInView>
          </div>
        </div>
      </section>
    </div>
  )
}
