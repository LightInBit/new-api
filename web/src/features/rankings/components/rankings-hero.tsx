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
import { Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { TabsList, TabsTrigger } from '@/components/ui/tabs'

export function RankingsHero() {
  const { t } = useTranslation()
  return (
    <header className='grid items-center gap-8 lg:grid-cols-2'>
      <div className='min-w-0'>
        <div className='text-muted-foreground mb-3 flex items-center gap-2.5 font-mono text-xs'>
          <span aria-hidden className='bg-info size-1.5 rounded-full' />
          {t('Model Analytics')}
        </div>
        <h1 className='text-foreground text-[clamp(2.25rem,4vw,3rem)] leading-[1.13] font-semibold tracking-[-0.02em]'>
          {t('Rankings')}
        </h1>
        <p className='text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed sm:text-base'>
          {t(
            'Discover the most-used models and rising vendors on the platform, updated from live usage data.'
          )}
        </p>
        <TabsList
          aria-label={t('Period')}
          className='border-border/80 bg-card/80 mt-5 w-full gap-1 rounded-xl border p-1 shadow-xs group-data-horizontal/tabs:h-11 sm:w-fit'
        >
          {[
            { id: 'today', label: t('24 Hours') },
            { id: 'week', label: t('7 Days') },
            { id: 'month', label: t('30 Days') },
            { id: 'year', label: t('1 year') },
          ].map((item) => (
            <TabsTrigger
              key={item.id}
              value={item.id}
              className='text-muted-foreground data-active:bg-primary data-active:text-primary-foreground dark:data-active:bg-primary dark:data-active:text-primary-foreground rounded-lg px-1 text-xs sm:min-w-20 sm:px-4 sm:text-sm'
            >
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      <RankingPodium />
    </header>
  )
}

const steps = [
  { rank: 2, x: 172, height: 64, color: 'text-info' },
  { rank: 3, x: 388, height: 42, color: 'text-info' },
  { rank: 1, x: 280, height: 100, color: 'text-primary' },
]

function RankingPodium() {
  return (
    <svg
      aria-hidden
      viewBox='0 0 560 220'
      className='text-primary pointer-events-none hidden w-full max-w-xl justify-self-end lg:block'
      fill='none'
    >
      <g stroke='currentColor' strokeOpacity='.22' strokeDasharray='3 6'>
        <path d='M42 108h476M280 0v220M172 42v153M388 42v153M84 72l272 136M476 72 204 208' />
        <path d='m280 60 208 104-100 50-108-54-108 54-100-50Z' />
      </g>
      <g stroke='currentColor' strokeOpacity='.55' strokeWidth='1.5'>
        <path d='M36 146h50q8 0 16-4l70-35M524 168h-50q-8 0-16-4l-70-35' />
        <path d='M66 53h60q10 0 18 4l62 31q8 4 18 4h56M494 68h-60q-10 0-18 4l-62 31q-8 4-18 4h-56' />
      </g>
      <g fill='currentColor'>
        <circle cx='66' cy='53' r='3.5' />
        <circle cx='36' cy='146' r='3.5' className='text-info' />
        <circle cx='494' cy='68' r='3.5' className='text-brand-gold' />
        <circle cx='524' cy='168' r='3.5' className='text-info' />
      </g>
      {steps.map(({ rank, x, height, color }) => (
        <g
          key={rank}
          className={color}
          transform={`translate(${x} ${170 - height})`}
        >
          <g stroke='currentColor' strokeWidth='1.4' strokeLinejoin='round'>
            <path d={`M-52 0v${height}l52 26 52-26V0Z`} className='fill-card' />
            <path
              d={`M-52 0v${height}l52 26v-${height}Z`}
              fill='currentColor'
              fillOpacity='.16'
            />
            <path
              d={`M52 0v${height}L0 ${height + 26}V26Z`}
              fill='currentColor'
              fillOpacity='.38'
            />
            <path d='M-52 0 0-26 52 0 0 26Z' className='fill-card' />
            <path d={`M-52 ${height - 7}l52 26 52-26`} strokeOpacity='.5' />
          </g>
          <text
            transform='matrix(1 .5 0 1 -26 13)'
            y={height / 2}
            textAnchor='middle'
            dominantBaseline='central'
            className='fill-current font-mono text-2xl font-semibold'
          >
            {rank}
          </text>
        </g>
      ))}
      <path
        d='M280 11V4M259 18l-5-6M301 18l5-6'
        className='stroke-brand-gold'
        strokeWidth='2'
        strokeLinecap='round'
      />
      <Trophy
        x='257'
        y='23'
        size={46}
        className='text-brand-gold fill-brand-gold-subtle'
        strokeWidth={1.6}
      />
    </svg>
  )
}
