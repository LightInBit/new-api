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
import { useNavigate, useSearch } from '@tanstack/react-router'
import { ChartColumn } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { ErrorState } from '@/components/error-state'
import { PublicLayout } from '@/components/layout'
import { PageTransition } from '@/components/page-transition'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent } from '@/components/ui/tabs'

import {
  MarketShareSection,
  ModelsSection,
  PulseSection,
  RankingsHero,
} from './components'
import { useRankings } from './hooks/use-rankings'
import type { RankingPeriod } from './types'

export function Rankings() {
  const search = useSearch({ from: '/rankings/' })
  const navigate = useNavigate()
  const period = search.period ?? 'week'

  return (
    <PublicLayout showMainContainer={false}>
      <main className='relative isolate'>
        <div
          aria-hidden
          className='home-dot-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]'
        />
        <div
          aria-hidden
          className='home-hero-atmosphere pointer-events-none absolute inset-x-0 top-0 -z-10 h-[460px]'
        />
        <PageTransition className='mx-auto w-full max-w-[1220px] px-4 pt-22 pb-16 sm:px-6 md:pt-26'>
          <Tabs
            className='gap-7 lg:gap-10'
            value={period}
            onValueChange={(value) => {
              void navigate({
                to: '/rankings',
                search: { period: value as RankingPeriod },
              })
            }}
          >
            <RankingsHero />
            <TabsContent value={period}>
              <RankingsResults period={period} />
            </TabsContent>
          </Tabs>
        </PageTransition>
      </main>
    </PublicLayout>
  )
}

function RankingsResults(props: { period: RankingPeriod }) {
  const { t } = useTranslation()
  const query = useRankings(props.period)
  const snapshot = query.data?.data

  if (query.isLoading) {
    return (
      <div role='status' className='flex flex-col gap-6'>
        <span className='sr-only'>{t('Loading...')}</span>
        <Skeleton className='h-[640px] rounded-2xl lg:h-[440px]' />
        <Skeleton className='h-[440px] rounded-2xl' />
      </div>
    )
  }

  if (!snapshot) {
    return (
      <ErrorState
        className='bg-card border-card-border rounded-2xl border'
        title={t('Unable to load rankings')}
        description={query.error?.message || t('Unable to load rankings data')}
        onRetry={() => void query.refetch()}
      />
    )
  }

  if (
    !snapshot.models.length &&
    !snapshot.vendors.length &&
    !snapshot.models_history.points.length &&
    !snapshot.vendor_share_history.points.length
  ) {
    return (
      <EmptyState
        bordered
        className='bg-card rounded-2xl'
        icon={ChartColumn}
        title={t('No history data available')}
      />
    )
  }

  return (
    <div className='flex flex-col gap-6 lg:gap-8'>
      <ModelsSection
        history={snapshot.models_history}
        rows={snapshot.models}
        period={props.period}
      />
      <MarketShareSection
        history={snapshot.vendor_share_history}
        rows={snapshot.vendors}
        period={props.period}
      />
      <PulseSection
        movers={snapshot.top_movers}
        droppers={snapshot.top_droppers}
      />
    </div>
  )
}
