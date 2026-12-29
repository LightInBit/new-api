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
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { LanguageSwitcher } from '@/components/language-switcher'
import { ModelNetwork } from '@/components/layout/components/model-network'
import { PageBackdrop } from '@/components/layout/components/page-backdrop'
import { ThemeSwitch } from '@/components/theme-switch'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='relative isolate flex min-h-svh flex-col'>
      <PageBackdrop />
      <header className='mx-auto flex w-full max-w-[1220px] items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6'>
        <Link
          to='/'
          className='focus-visible:ring-ring flex min-w-0 items-center gap-2.5 rounded-lg transition-opacity hover:opacity-80 focus-visible:ring-2'
        >
          {loading ? (
            <>
              <Skeleton className='size-8 rounded-lg' />
              <Skeleton className='h-6 w-24' />
            </>
          ) : (
            <>
              <img
                src={logo}
                alt={t('Logo')}
                className='size-8 rounded-lg object-contain'
              />
              <h1 className='truncate text-xl font-semibold tracking-tight'>
                {systemName}
              </h1>
            </>
          )}
        </Link>
        <div className='flex shrink-0 items-center gap-1'>
          <LanguageSwitcher />
          <ThemeSwitch />
        </div>
      </header>
      <main className='mx-auto grid w-full max-w-[1140px] flex-1 items-center gap-12 px-4 pt-4 pb-16 sm:px-6 lg:grid-cols-[1fr_28rem] lg:pb-24 xl:gap-24'>
        <div className='hidden min-w-0 lg:grid lg:gap-10'>
          <div>
            <p className='text-muted-foreground mb-4 flex items-center gap-2.5 font-mono text-xs'>
              <span aria-hidden className='bg-info size-1.5 rounded-full' />
              {t('AI Application Infrastructure Foundation')}
            </p>
            <p className='text-[clamp(2rem,3.4vw,2.875rem)] leading-[1.18] font-semibold tracking-tight text-balance'>
              {t('Unified API Gateway for')}{' '}
              <span className='text-primary block'>
                {t('Vast Range of AI Models')}
              </span>
            </p>
          </div>
          <ModelNetwork />
        </div>
        <Card
          data-card-hover='false'
          className='ring-border shadow-primary/5 mx-auto w-full max-w-md min-w-0 overflow-visible rounded-2xl py-6 shadow-xl sm:py-9'
        >
          <CardContent className='min-w-0 px-5 sm:px-8 [&_button[type=submit]]:min-h-10 [&_input[data-slot=form-control]]:h-10'>
            {children}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
