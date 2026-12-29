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
import { useNavigate, useRouter } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { ErrorState } from '@/components/error-state'
import { PageBackdrop } from '@/components/layout/components/page-backdrop'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type ErrorPageProps = {
  status?: number
  title: string
  description: ReactNode
  minimal?: boolean
  action?: ReactNode
  className?: string
}

export function ErrorPage(props: ErrorPageProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { history } = useRouter()
  const showStatus = !props.minimal && props.status !== undefined
  const Title = showStatus ? 'h2' : 'h1'
  return (
    <div
      className={cn(
        'relative isolate flex h-svh w-full flex-col overflow-auto px-4 py-8',
        props.className
      )}
    >
      {!props.minimal && <PageBackdrop />}
      <div className='m-auto w-full max-w-2xl'>
        <ErrorState
          className='gap-6 px-0 [&_[data-slot=empty-content]]:max-w-full [&_[data-slot=empty-description]]:text-base [&_[data-slot=empty-header]]:max-w-xl'
          media={
            showStatus ? (
              <div className='mb-3 flex w-full items-center justify-center gap-3 sm:gap-6'>
                <Circuit />
                <h1 className='text-primary font-mono text-[clamp(4rem,14vw,7rem)] leading-none font-semibold tracking-tight'>
                  {props.status}
                </h1>
                <Circuit mirrored />
              </div>
            ) : undefined
          }
          title={
            <Title className='text-2xl font-semibold tracking-tight sm:text-3xl'>
              {props.title}
            </Title>
          }
          description={props.description}
          action={
            !props.minimal && (
              <div className='flex flex-wrap justify-center gap-3'>
                <Button
                  variant='outline'
                  size='lg'
                  onClick={() => history.go(-1)}
                >
                  {t('Go Back')}
                </Button>
                {props.action}
                <Button size='lg' onClick={() => navigate({ to: '/' })}>
                  {t('Back to Home')}
                </Button>
              </div>
            )
          }
        />
      </div>
    </div>
  )
}

function Circuit(props: { mirrored?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox='0 0 132 96'
      fill='none'
      className={cn(
        'text-primary w-1/4 max-w-32',
        props.mirrored && '-scale-x-100'
      )}
    >
      <g stroke='currentColor' strokeWidth='1.5' strokeOpacity='.5'>
        <path d='M5 48h124M38 16h22l20 20h44M38 80h22l20-20h44' />
        <path strokeDasharray='3 5' d='M73 4v88M101 4v88' />
      </g>
      <circle cx='5' cy='48' r='4' className='fill-info' />
      <circle cx='38' cy='16' r='4' className='fill-brand-gold' />
      <circle cx='38' cy='80' r='4' className='fill-primary' />
      <circle
        cx='101'
        cy='48'
        r='4'
        stroke='currentColor'
        className='fill-card'
      />
    </svg>
  )
}
