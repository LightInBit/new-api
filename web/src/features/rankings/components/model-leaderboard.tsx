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
import { ChevronDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { getLobeIcon } from '@/lib/lobe-icon'
import { cn } from '@/lib/utils'

import { formatShare, formatTokens } from '../lib/format'
import type { ModelRanking, VendorRanking } from '../types'
import { ModelLink, VendorLink } from './entity-links'
import { GrowthText } from './growth-text'

type LeaderboardEntry = ModelRanking | VendorRanking

type ModelLeaderboardProps = (
  | { kind: 'models'; rows: ModelRanking[] }
  | { kind: 'vendors'; rows: VendorRanking[] }
) & {
  description: string
  metric: string
  colors: Record<string, string>
  children: ReactNode
}

const PREVIEW_SIZE = 5

export function ModelLeaderboard(props: ModelLeaderboardProps) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)
  const models = props.kind === 'models'
  const title = models ? t('Top Models') : t('Market Share')
  const listTitle = models ? t('LLM Leaderboard') : t('By model author')
  const rows = props.rows.map((row) => {
    const name = 'model_name' in row ? row.model_name : row.vendor
    return <RankingRow key={name} row={row} color={props.colors[name]} />
  })

  return (
    <Card className='border-border/80 gap-0 rounded-2xl border py-0 shadow-[0_24px_70px_-24px_rgba(15,23,42,0.14)] ring-0 dark:shadow-[0_24px_70px_-24px_rgba(0,0,0,0.65)]'>
      <div className='divide-border/70 grid grid-cols-1 divide-y lg:grid-cols-2 lg:divide-x lg:divide-y-0'>
        <section className='flex min-w-0 flex-col gap-5 p-4 sm:p-6'>
          <header>
            <h2 className='flex items-center gap-2.5 text-lg font-semibold tracking-tight'>
              <span
                aria-hidden
                className={cn(
                  'font-mono text-xs font-medium',
                  models ? 'text-primary' : 'text-brand-gold'
                )}
              >
                {models ? '01 //' : '02 //'}
              </span>
              {title}
            </h2>
            <p className='text-muted-foreground mt-1 text-[13px] leading-relaxed'>
              {props.description}
            </p>
          </header>
          <div className='flex items-baseline gap-2 font-mono'>
            <span className='text-3xl font-medium tracking-tight tabular-nums'>
              {props.metric}
            </span>
            <span className='text-muted-foreground text-xs'>
              {models ? t('tokens') : t('Vendors')}
            </span>
          </div>
          <div className='mt-auto h-48 sm:h-60'>{props.children}</div>
        </section>
        <section className='min-w-0 px-4 py-3 sm:px-6 sm:py-4'>
          <header className='border-border/70 flex items-center justify-between gap-3 border-b py-2.5'>
            <h3 className='font-semibold'>{listTitle}</h3>
            <span className='text-muted-foreground text-right font-mono text-xs'>
              {t('Tokens')} / {models ? t('Growth') : t('Share')}
            </span>
          </header>
          {rows.length ? (
            <ol aria-label={listTitle} className='divide-border/60 divide-y'>
              {rows.slice(0, PREVIEW_SIZE)}
            </ol>
          ) : (
            <EmptyState
              className='min-h-48'
              title={
                models ? t('No models found') : t('No vendor data available')
              }
            />
          )}
        </section>
      </div>
      {rows.length > PREVIEW_SIZE && (
        <Collapsible open={expanded} onOpenChange={setExpanded}>
          <CollapsibleTrigger
            render={
              <Button
                variant='ghost'
                className='border-border/70 bg-muted/25 text-muted-foreground h-11 w-full rounded-none border-x-0 border-t border-b-0 text-xs'
              />
            }
          >
            {expanded ? t('Collapse') : t('Show All')} · {rows.length}
            <ChevronDown
              aria-hidden
              className={cn(
                'size-3.5 transition-transform',
                expanded && 'rotate-180'
              )}
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ol
              start={PREVIEW_SIZE + 1}
              aria-label={listTitle}
              className='border-border/60 grid grid-cols-1 gap-x-12 border-t px-4 pb-3 sm:px-6 lg:grid-cols-2'
            >
              {rows.slice(PREVIEW_SIZE)}
            </ol>
          </CollapsibleContent>
        </Collapsible>
      )}
    </Card>
  )
}

function RankingRow(props: { row: LeaderboardEntry; color?: string }) {
  const row = props.row
  const model = 'model_name' in row
  return (
    <li
      value={row.rank}
      className='flex min-w-0 items-center gap-2 py-3 sm:gap-3 lg:py-3.5'
    >
      <span className='text-muted-foreground w-5 shrink-0 text-center font-mono text-xs tabular-nums'>
        {row.rank}
      </span>
      <span
        aria-hidden
        className='border-border/70 bg-background flex size-8 shrink-0 items-center justify-center rounded-lg border sm:size-9'
      >
        {getLobeIcon(row.vendor_icon, 20)}
      </span>
      <div className='min-w-0 flex-1'>
        {model ? (
          <>
            <ModelLink
              modelName={row.model_name}
              className='block truncate font-medium'
            />
            <VendorLink
              vendor={row.vendor}
              className='text-muted-foreground mt-0.5 block truncate text-xs'
            />
          </>
        ) : (
          <>
            <VendorLink
              vendor={row.vendor}
              className='block truncate font-medium'
            />
            {row.top_model && (
              <ModelLink
                modelName={row.top_model}
                className='text-muted-foreground mt-0.5 block truncate text-xs'
              />
            )}
          </>
        )}
      </div>
      <div className='shrink-0 text-right font-mono tabular-nums'>
        <div className='flex items-center justify-end gap-2 font-medium'>
          {props.color && (
            <span
              aria-hidden
              className='size-2 rounded-full'
              style={{ backgroundColor: props.color }}
            />
          )}
          {formatTokens(row.total_tokens)}
        </div>
        {model ? (
          <GrowthText value={row.growth_pct} className='block text-xs' />
        ) : (
          <span className='text-muted-foreground block text-xs'>
            {formatShare(row.share)}
          </span>
        )}
      </div>
    </li>
  )
}
