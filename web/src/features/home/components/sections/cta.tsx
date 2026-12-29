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
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnimateInView } from '@/components/animate-in-view'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface CTAProps {
  className?: string
  isAuthenticated?: boolean
}

export function CTA(props: CTAProps) {
  const { t } = useTranslation()

  if (props.isAuthenticated) {
    return null
  }

  return (
    <section
      className={cn(
        'home-cta-horizon border-border/60 relative z-10 overflow-hidden border-t px-6 py-20 md:py-24',
        props.className
      )}
    >
      <AnimateInView className='mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-8 md:flex-row md:items-center'>
        <div className='max-w-xl'>
          <h2 className='text-foreground text-[28px] leading-[1.2] font-semibold tracking-[-0.015em] md:text-[34px]'>
            {t('Ready to simplify')}{' '}
            <span className='text-primary'>{t('your AI integration?')}</span>
          </h2>
          <p className='text-muted-foreground mt-3 text-[15px] leading-relaxed'>
            {t(
              'Deploy your own gateway and start routing requests through your configured upstream services.'
            )}
          </p>
        </div>

        <div className='flex shrink-0 flex-wrap items-center gap-3'>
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
        </div>
      </AnimateInView>
    </section>
  )
}
