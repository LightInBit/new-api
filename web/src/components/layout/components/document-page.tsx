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
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

import { PublicLayout } from './public-layout'

type DocumentPageProps = {
  title: string
  loading?: boolean
  children?: ReactNode
}

export function DocumentPage(props: DocumentPageProps) {
  const { t } = useTranslation()
  const { systemName } = useSystemConfig()
  return (
    <PublicLayout>
      <article className='mx-auto max-w-4xl space-y-7 pt-4 wrap-anywhere sm:pt-8'>
        <header>
          <p className='text-muted-foreground mb-3 flex items-center gap-2.5 font-mono text-xs'>
            <span
              aria-hidden
              className='bg-info size-1.5 shrink-0 rounded-full'
            />
            {systemName}
          </p>
          <h1 className='text-[clamp(2.25rem,4vw,3rem)] leading-[1.13] font-semibold tracking-tight'>
            {props.title}
          </h1>
        </header>
        <Card data-card-hover='false' className='py-6 sm:py-9'>
          <CardContent className='min-w-0 px-5 sm:px-9'>
            {props.loading ? (
              <div
                role='status'
                aria-label={t('Loading...')}
                className='flex flex-col gap-4'
              >
                <Skeleton className='h-8 w-[45%]' />
                <Skeleton className='h-4 w-full' />
                <Skeleton className='h-4 w-[90%]' />
                <Skeleton className='h-4 w-[80%]' />
              </div>
            ) : (
              props.children
            )}
          </CardContent>
        </Card>
      </article>
    </PublicLayout>
  )
}
