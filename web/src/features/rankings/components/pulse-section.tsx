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
import {
  ArrowDownRight,
  ArrowUpRight,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { Card } from '@/components/ui/card'
import { getLobeIcon } from '@/lib/lobe-icon'
import { cn } from '@/lib/utils'

import type { RankingMover } from '../types'
import { ModelLink, VendorLink } from './entity-links'

type PulseSectionProps = {
  movers: RankingMover[]
  droppers: RankingMover[]
}

/**
 * Rank movement panel: gainers and losers calculated from the previous period.
 */
export function PulseSection(props: PulseSectionProps) {
  const { t } = useTranslation()

  return (
    <section className='grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8'>
      <PulseCard
        title={t('Trending up')}
        description={t('Models climbing the leaderboard')}
        icon={<TrendingUp aria-hidden className='text-success size-5' />}
      >
        {props.movers.length === 0 ? (
          <EmptyState
            className='min-h-36'
            title={t('No notable climbers right now')}
          />
        ) : (
          <ul className='divide-border/60 divide-y'>
            {props.movers.map((row) => (
              <MoverRow key={row.model_name} row={row} intent='up' />
            ))}
          </ul>
        )}
      </PulseCard>

      <PulseCard
        title={t('Trending down')}
        description={t('Models losing positions')}
        icon={<TrendingDown aria-hidden className='text-destructive size-5' />}
      >
        {props.droppers.length === 0 ? (
          <EmptyState
            className='min-h-36'
            title={t('No notable drops right now')}
          />
        ) : (
          <ul className='divide-border/60 divide-y'>
            {props.droppers.map((row) => (
              <MoverRow key={row.model_name} row={row} intent='down' />
            ))}
          </ul>
        )}
      </PulseCard>
    </section>
  )
}

function PulseCard(props: {
  title: string
  description: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Card className='border-border/80 gap-0 rounded-2xl border p-4 shadow-sm ring-0 sm:p-6'>
      <header className='border-border/70 border-b pb-4'>
        <h2 className='flex items-center gap-2 text-lg font-semibold tracking-tight'>
          {props.icon}
          {props.title}
        </h2>
        <p className='text-muted-foreground mt-1 text-[13px]'>
          {props.description}
        </p>
      </header>
      {props.children}
    </Card>
  )
}

function MoverRow(props: { row: RankingMover; intent: 'up' | 'down' }) {
  return (
    <li className='flex items-center gap-3 py-3'>
      <span
        aria-hidden
        className='border-border/70 bg-background flex size-9 shrink-0 items-center justify-center rounded-lg border'
      >
        {getLobeIcon(props.row.vendor_icon, 20)}
      </span>
      <div className='min-w-0 flex-1'>
        <ModelLink
          modelName={props.row.model_name}
          className='block truncate font-medium'
        >
          {props.row.model_name}
        </ModelLink>
        <p className='text-muted-foreground mt-0.5 truncate text-xs'>
          #{props.row.current_rank} ·{' '}
          <VendorLink vendor={props.row.vendor}>{props.row.vendor}</VendorLink>
        </p>
      </div>
      <span
        className={cn(
          'inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 font-mono text-xs font-semibold tabular-nums',
          props.intent === 'up'
            ? 'bg-success/10 text-emerald-700 dark:text-success'
            : 'bg-destructive/10 text-destructive'
        )}
      >
        {props.intent === 'up' ? (
          <ArrowUpRight aria-hidden className='size-3.5' />
        ) : (
          <ArrowDownRight aria-hidden className='size-3.5' />
        )}
        {Math.abs(props.row.rank_delta)}
      </span>
    </li>
  )
}
