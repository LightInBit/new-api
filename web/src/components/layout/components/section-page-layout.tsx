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
import type { LucideIcon } from 'lucide-react'
import { Children, isValidElement, useState, type ReactNode } from 'react'

import { IconBadge } from '@/components/ui/icon-badge'
import { cn } from '@/lib/utils'

import { Main } from './main'
import { PageFooterProvider } from './page-footer'

type SlotProps = { children?: ReactNode }

function SectionPageLayoutTitle(_props: SlotProps) {
  return null
}
SectionPageLayoutTitle.displayName = 'SectionPageLayout.Title'

function SectionPageLayoutActions(_props: SlotProps) {
  return null
}
SectionPageLayoutActions.displayName = 'SectionPageLayout.Actions'

function SectionPageLayoutContent(_props: SlotProps) {
  return null
}
SectionPageLayoutContent.displayName = 'SectionPageLayout.Content'

function SectionPageLayoutBreadcrumb(_props: SlotProps) {
  return null
}
SectionPageLayoutBreadcrumb.displayName = 'SectionPageLayout.Breadcrumb'

export type SectionPageLayoutProps = {
  children: ReactNode
  icon?: LucideIcon
  fixedContent?: boolean
  stackActionsOnMobile?: boolean
}

export function SectionPageLayout(props: SectionPageLayoutProps) {
  const [footerContainer, setFooterContainer] = useState<HTMLDivElement | null>(
    null
  )

  const Icon = props.icon
  let title: ReactNode = null
  let actions: ReactNode = null
  let content: ReactNode = null
  let breadcrumb: ReactNode = null

  // Fast Refresh can retain children created by an earlier version of this module.
  Children.forEach(props.children, (node) => {
    if (!isValidElement<SlotProps>(node)) return
    if (typeof node.type !== 'function' || !('displayName' in node.type)) return

    const slot = node.type.displayName
    if (slot === SectionPageLayoutTitle.displayName) {
      title = node.props.children
    } else if (slot === SectionPageLayoutActions.displayName) {
      actions = node.props.children
    } else if (slot === SectionPageLayoutContent.displayName) {
      content = node.props.children
    } else if (slot === SectionPageLayoutBreadcrumb.displayName) {
      breadcrumb = node.props.children
    }
  })

  return (
    <PageFooterProvider container={footerContainer}>
      <Main>
        <div className='shrink-0 px-4 pt-4 pb-3 sm:px-6 sm:pt-6 sm:pb-4 lg:px-8'>
          {breadcrumb != null && (
            <div className='mb-2 sm:mb-3'>{breadcrumb}</div>
          )}
          <div className='flex flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:gap-x-4'>
            <div
              className={
                props.stackActionsOnMobile
                  ? 'min-w-0 flex-1 max-sm:basis-full'
                  : 'min-w-0 flex-1'
              }
            >
              <div className='flex min-w-0 items-center gap-3'>
                {Icon && (
                  <IconBadge
                    tone='primary'
                    size='title'
                    className='bg-primary/10 text-primary ring-primary/15 hidden rounded-xl ring-1 sm:flex'
                  >
                    <Icon />
                  </IconBadge>
                )}
                <h2 className='text-foreground min-w-0 truncate text-lg font-semibold tracking-tight sm:text-2xl'>
                  {title}
                </h2>
              </div>
            </div>
            {actions != null && (
              <div className='flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2 sm:gap-x-3'>
                {actions}
              </div>
            )}
          </div>
        </div>

        <div
          className={cn(
            'min-h-0 flex-1 px-4 pt-1 pb-4 sm:px-6 sm:pt-1.5 sm:pb-6 lg:px-8',
            props.fixedContent ? 'overflow-hidden' : 'overflow-auto'
          )}
        >
          {content}
        </div>

        <div
          ref={setFooterContainer}
          className='bg-card/90 border-border/70 shrink-0 border-t px-4 py-2.5 backdrop-blur-sm empty:hidden sm:px-6 sm:py-3 lg:px-8'
        />
      </Main>
    </PageFooterProvider>
  )
}

SectionPageLayout.Title = SectionPageLayoutTitle
SectionPageLayout.Actions = SectionPageLayoutActions
SectionPageLayout.Content = SectionPageLayoutContent
SectionPageLayout.Breadcrumb = SectionPageLayoutBreadcrumb
