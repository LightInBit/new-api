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
import { AudioLines, Image, MessageSquareText, Video } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'

import { SearchBar, type SearchBarProps } from './search-bar'

interface PricingHeaderProps extends Pick<
  SearchBarProps,
  'value' | 'onChange' | 'onClear'
> {
  modelCount?: number
}

export function PricingHeader(props: PricingHeaderProps) {
  const { t } = useTranslation()
  return (
    <header className='relative mb-7 grid items-center gap-8 lg:mb-10 lg:grid-cols-2'>
      <div className='min-w-0'>
        <div className='text-muted-foreground mb-3 flex items-center gap-2.5 font-mono text-xs'>
          <span aria-hidden className='bg-info size-1.5 rounded-full' />
          {props.modelCount === undefined ? (
            <Skeleton className='h-4 w-48' />
          ) : (
            t('This site currently has {{count}} models enabled', {
              count: props.modelCount,
            })
          )}
        </div>
        <h1 className='text-foreground text-[clamp(2.25rem,4vw,3rem)] leading-[1.13] font-semibold tracking-[-0.02em]'>
          {t('Model Square')}
        </h1>
        <p className='text-muted-foreground mt-3 max-w-xl text-sm leading-relaxed sm:text-base'>
          {t(
            'Discover curated AI models, compare pricing and capabilities, and choose the right model for every scenario.'
          )}
        </p>
        <SearchBar
          value={props.value}
          onChange={props.onChange}
          onClear={props.onClear}
          placeholder={t('Search model name, provider, endpoint, or tag...')}
          className='mt-5 max-w-xl'
        />
      </div>
      <ModelNetwork />
    </header>
  )
}

const nodes = [
  { icon: MessageSquareText, x: 96, y: 49, color: 'text-primary' },
  { icon: Image, x: 48, y: 156, color: 'text-info' },
  { icon: AudioLines, x: 510, y: 63, color: 'text-brand-gold' },
  { icon: Video, x: 450, y: 173, color: 'text-success' },
]

function ModelNetwork() {
  return (
    <svg
      aria-hidden
      viewBox='0 0 560 220'
      className='text-primary pointer-events-none hidden w-full max-w-xl justify-self-end lg:block'
      fill='none'
    >
      <g stroke='currentColor' strokeOpacity='.22' strokeDasharray='3 6'>
        <path d='M100 13 460 207M460 13 100 207M280 0V220M0 110H560' />
        <path d='m280 14 175 96-175 96-175-96Z' />
      </g>
      <g stroke='currentColor' strokeWidth='1.5' strokeOpacity='.48'>
        <path d='M96 49h45q12 0 23 7l116 64M48 156h94q12 0 24-7l114-63' />
        <path d='M510 63h-86q-12 0-24 7l-120 66M450 173h-45q-12 0-24-7L280 110' />
      </g>
      {nodes.map(({ icon: Icon, x, y, color }) => (
        <g key={x} transform={`translate(${x} ${y})`} className={color}>
          <rect
            x='-22'
            y='-22'
            width='44'
            height='44'
            rx='12'
            className='fill-card/90 drop-shadow-sm'
            stroke='currentColor'
            strokeOpacity='.45'
          />
          <Icon x='-11' y='-11' size={22} strokeWidth={1.7} />
        </g>
      ))}
      <g fill='currentColor'>
        <circle cx='136' cy='49' r='3' />
        <circle cx='114' cy='156' r='3' className='text-info' />
        <circle cx='450' cy='63' r='3' className='text-brand-gold' />
        <circle cx='381' cy='166' r='3' className='text-success' />
      </g>
      <g transform='translate(280 80)' stroke='currentColor' strokeWidth='1.5'>
        {[54, 27, 0].map((offset) => (
          <g key={offset} transform={`translate(0 ${offset})`}>
            <path
              d='M-84 0v9q0 4 6 7l69 38q9 5 18 0l69-38q6-3 6-7V0'
              className='fill-primary/35'
              strokeOpacity='.55'
            />
            <rect
              transform='matrix(1 .55 -1 .55 0 -50)'
              width='91'
              height='91'
              rx='9'
              className='fill-card/90'
              strokeOpacity='.7'
            />
          </g>
        ))}
        <g
          transform='matrix(1 .55 -1 .55 0 -27)'
          fill='currentColor'
          stroke='none'
        >
          {[0, 27].map((x) => (
            <g key={x}>
              <rect x={x} width='22' height='22' rx='4' />
              <rect
                x={x}
                y='27'
                width='22'
                height='22'
                rx='4'
                fillOpacity='.7'
              />
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
}
