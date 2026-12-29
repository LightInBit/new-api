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
import { CherryStudio } from '@lobehub/icons'
import { Link } from '@tanstack/react-router'
import { ArrowRight, BookOpen } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useStatus } from '@/hooks/use-status'
import { cn } from '@/lib/utils'

import { HeroRoutingCanvas } from '../hero-routing-canvas'
import { HeroTerminalDemo } from '../hero-terminal-demo'

interface HeroProps {
  className?: string
  isAuthenticated?: boolean
}

const HUD_NODES = [
  {
    name: 'OpenAI',
    latency: '142ms',
    dotClass: 'bg-primary',
    borderClass: 'border-primary/40',
    posClass: 'right-[2%] top-[10%]',
  },
  {
    name: 'Claude',
    latency: '156ms',
    dotClass: 'bg-info',
    borderClass: 'border-info/40',
    posClass: 'right-0 top-[36%]',
  },
  {
    name: 'Gemini',
    latency: '93ms',
    dotClass: 'bg-brand-gold',
    borderClass: 'border-brand-gold/45',
    posClass: 'right-[2%] top-[62%]',
  },
  {
    name: 'DeepSeek',
    latency: '84ms',
    dotClass: 'bg-success',
    borderClass: 'border-success/40',
    posClass: 'right-[8%] bottom-[6%]',
  },
] as const

export function Hero(props: HeroProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const [activeLane, setActiveLane] = useState(0)
  const [ccFaviconFailed, setCcFaviconFailed] = useState(false)

  const docsUrl =
    (status?.docs_link as string | undefined) || 'https://docs.newapi.pro'

  const renderDocsButton = () => {
    const isExternal = docsUrl.startsWith('http')
    if (isExternal) {
      return (
        <Button
          variant='outline'
          className='group border-border/70 bg-card/60 hover:border-primary/40 hover:bg-muted/60 inline-flex h-11 items-center gap-1.5 rounded-[10px] px-5 text-sm font-medium'
          render={
            <a href={docsUrl} target='_blank' rel='noopener noreferrer' />
          }
        >
          <BookOpen className='text-muted-foreground group-hover:text-foreground size-4 transition-colors' />
          <span>{t('Docs')}</span>
        </Button>
      )
    }
    return (
      <Button
        variant='outline'
        className='group border-border/70 bg-card/60 hover:border-primary/40 hover:bg-muted/60 inline-flex h-11 items-center gap-1.5 rounded-[10px] px-5 text-sm font-medium'
        render={<Link to={docsUrl} />}
      >
        <BookOpen className='text-muted-foreground group-hover:text-foreground size-4 transition-colors' />
        <span>{t('Docs')}</span>
      </Button>
    )
  }

  return (
    <section
      className={cn('relative z-10 overflow-hidden', props.className)}
    >
      {/* Precision dot-matrix & optical atmosphere */}
      <div
        aria-hidden='true'
        className='home-dot-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]'
      />
      <div
        aria-hidden='true'
        className='home-hero-atmosphere pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px]'
      />

      {/* Real-time fiber-optic gateway routing canvas */}
      <div
        aria-hidden='true'
        className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden'
      >
        <HeroRoutingCanvas activeLane={activeLane} />
        <div
          className='absolute inset-0'
          style={{
            background:
              'linear-gradient(180deg, transparent 60%, var(--background) 100%)',
          }}
        />
        <div
          className='absolute inset-0 hidden lg:block'
          style={{
            background:
              'linear-gradient(90deg, var(--background) 0%, var(--background) 33%, transparent 56%)',
          }}
        />
      </div>

      {/* Hero Upper Content */}
      <div className='mx-auto max-w-[1220px] px-6 pt-20 pb-10 md:pt-28 md:pb-14'>
        <div className='grid grid-cols-1 items-center gap-10 lg:grid-cols-12'>
          {/* Left 6 Cols: Technical Eyebrow, Headline, Actions, Supported Apps */}
          <div className='flex flex-col items-start text-left lg:col-span-6'>
            <div className='landing-animate-fade-up mb-5 flex items-center gap-2.5 font-mono text-xs'>
              <span
                aria-hidden='true'
                className='bg-info size-1.5 rounded-full'
              />
              <span className='text-info font-medium'>
                {t('AI Application Infrastructure Foundation')}
              </span>
              <span className='text-muted-foreground/50' aria-hidden='true'>
                ·
              </span>
              <span className='text-muted-foreground'>TLS 1.3 · SSE</span>
            </div>

            <h1
              className='landing-animate-fade-up text-foreground text-[clamp(2.35rem,4.6vw,3.5rem)] leading-[1.13] font-semibold tracking-[-0.02em]'
              style={{ animationDelay: '50ms' }}
            >
              {t('Unified API Gateway for')}
              <br />
              {t('Vast Range of AI Models')}
            </h1>

            <p
              className='landing-animate-fade-up text-muted-foreground mt-5 max-w-[470px] text-base leading-[1.68] opacity-0'
              style={{ animationDelay: '100ms' }}
            >
              {t(
                'Access a vast selection of models via a standard, unified API protocol. Power AI applications, manage digital assets, and connect the Future.'
              )}
            </p>

            {/* Primary & Secondary Actions (preserving Docs button) */}
            <div
              className='landing-animate-fade-up mt-8 flex flex-wrap items-center gap-3 opacity-0'
              style={{ animationDelay: '150ms' }}
            >
              {props.isAuthenticated ? (
                <>
                  <Button
                    className='group h-11 rounded-[10px] px-6 text-sm font-medium shadow-[0_8px_24px_-6px_color-mix(in_oklch,var(--primary)_45%,transparent)]'
                    render={<Link to='/dashboard' />}
                  >
                    {t('Go to Dashboard')}
                    <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
                  </Button>
                  {renderDocsButton()}
                </>
              ) : (
                <>
                  <Button
                    className='group h-11 rounded-[10px] px-6 text-sm font-medium shadow-[0_8px_24px_-6px_color-mix(in_oklch,var(--primary)_45%,transparent)]'
                    render={<Link to='/sign-up' />}
                  >
                    {t('Get Started')}
                    <ArrowRight className='ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5' />
                  </Button>
                  <Button
                    variant='outline'
                    className='border-border/70 bg-card/60 hover:border-primary/40 hover:bg-muted/60 h-11 rounded-[10px] px-5 text-sm font-medium'
                    render={<Link to='/pricing' />}
                  >
                    {t('View Pricing')}
                  </Button>
                  {renderDocsButton()}
                </>
              )}
            </div>

            {/* Preserved Supported Applications Strip (Cherry Studio & CC Switch external links) */}
            <div
              className='landing-animate-fade-up border-border/60 mt-8 flex w-full max-w-[470px] flex-wrap items-center gap-2.5 border-t pt-5 opacity-0'
              style={{ animationDelay: '200ms' }}
            >
              <span className='text-muted-foreground mr-1 text-xs font-medium'>
                {t('Supported Applications')}:
              </span>
              <a
                href='https://cherry-ai.com'
                target='_blank'
                rel='noopener noreferrer'
                className='border-border/60 bg-card/70 text-foreground/85 hover:border-primary/40 hover:text-foreground inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors'
              >
                <CherryStudio.Color size={16} className='shrink-0' />
                <span>Cherry Studio</span>
              </a>
              <a
                href='https://ccswitch.io'
                target='_blank'
                rel='noopener noreferrer'
                className='border-border/60 bg-card/70 text-foreground/85 hover:border-primary/40 hover:text-foreground inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors'
              >
                {ccFaviconFailed ? (
                  <span className='bg-primary/12 text-primary flex size-4 shrink-0 items-center justify-center rounded text-[9px] font-bold'>
                    CC
                  </span>
                ) : (
                  <img
                    src='https://ccswitch.io/favicon.png'
                    alt='CC Switch'
                    className='size-4 shrink-0 rounded object-contain'
                    onError={() => setCcFaviconFailed(true)}
                  />
                )}
                <span>CC Switch</span>
              </a>
              <span className='text-muted-foreground text-xs'>
                {t('More Apps')}
              </span>
            </div>
          </div>

          {/* Right 6 Cols: Live HUD Telemetry Pins aligned to Fiber Routing Canvas */}
          <div
            className='relative hidden h-[360px] lg:col-span-6 lg:block'
            aria-hidden='true'
          >
            {/* Core Hub Label */}
            <div className='border-primary/45 bg-card/90 absolute top-[41%] left-[34%] flex flex-col items-center rounded-xl border px-3.5 py-2 text-center shadow-lg backdrop-blur-md'>
              <span className='text-info font-mono text-[10px] font-medium'>
                CORE ROUTER
              </span>
              <span className='text-foreground mt-0.5 text-xs font-semibold'>
                {t('Gateway Core')}
              </span>
              <span className='text-success mt-0.5 font-mono text-[11px] tabular-nums'>
                14.8k req/s
              </span>
            </div>

            {HUD_NODES.map((node, idx) => (
              <div
                key={node.name}
                className={cn(
                  'bg-card/90 absolute flex items-center gap-2.5 rounded-lg border px-3 py-1.5 font-mono text-xs shadow-md backdrop-blur-md transition-opacity',
                  node.borderClass,
                  node.posClass,
                  idx === activeLane ? 'opacity-100' : 'opacity-80'
                )}
              >
                <span className={cn('size-2 rounded-full', node.dotClass)} />
                <span className='text-foreground font-medium'>{node.name}</span>
                <span className='text-muted-foreground tabular-nums'>
                  {node.latency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rising Full-Width Interactive Multi-Protocol Gateway Console */}
      <div className='mx-auto max-w-[1220px] px-4 pb-20 sm:px-6 md:pb-24'>
        <div
          className='landing-animate-fade-up opacity-0'
          style={{ animationDelay: '220ms' }}
        >
          <HeroTerminalDemo
            activeIndex={activeLane}
            onActiveIndexChange={setActiveLane}
          />
        </div>
      </div>
    </section>
  )
}
