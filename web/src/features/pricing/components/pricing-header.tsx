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

import { ModelNetwork } from '@/components/layout/components/model-network'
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
