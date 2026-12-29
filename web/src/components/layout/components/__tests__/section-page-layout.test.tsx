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
import { render, screen } from '@testing-library/react'
import { KeyRound } from 'lucide-react'
import { expect, it, vi } from 'vitest'

import { PageFooterPortal } from '../page-footer'
import { SectionPageLayout } from '../section-page-layout'

it('keeps page content visible when Fast Refresh replaces the layout but retains its children', async () => {
  vi.resetModules()
  const { SectionPageLayout: RefreshedLayout } =
    await import('../section-page-layout')

  render(
    <RefreshedLayout icon={KeyRound}>
      <SectionPageLayout.Breadcrumb>Console</SectionPageLayout.Breadcrumb>
      <SectionPageLayout.Title>API Keys</SectionPageLayout.Title>
      <SectionPageLayout.Actions>
        <button type='button'>Create key</button>
      </SectionPageLayout.Actions>
      <SectionPageLayout.Content>
        <table aria-label='Keys' />
      </SectionPageLayout.Content>
    </RefreshedLayout>
  )

  expect(screen.getByText('Console')).toBeVisible()
  expect(screen.getByRole('heading', { name: 'API Keys' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Create key' })).toBeVisible()
  expect(screen.getByRole('table', { name: 'Keys' })).toBeVisible()
})

it.each([
  { fixed: true, overflow: 'overflow-hidden' },
  { fixed: false, overflow: 'overflow-auto' },
])(
  'keeps pagination and actions outside the body when fixedContent is $fixed',
  ({ fixed, overflow }) => {
    const title = 'A very long section title '.repeat(10).trim()
    render(
      <SectionPageLayout
        icon={KeyRound}
        fixedContent={fixed}
        stackActionsOnMobile
      >
        <SectionPageLayout.Title>{title}</SectionPageLayout.Title>
        <SectionPageLayout.Actions>
          <span>Actions</span>
        </SectionPageLayout.Actions>
        <SectionPageLayout.Content>
          <section aria-label='Records' />
          <PageFooterPortal>Pagination</PageFooterPortal>
        </SectionPageLayout.Content>
      </SectionPageLayout>
    )
    const body = screen.getByRole('region', { name: 'Records' }).parentElement
    expect(body).toHaveClass('min-h-0', overflow)
    expect(body).not.toContainElement(screen.getByText('Pagination'))
    expect(body).not.toContainElement(screen.getByText('Actions'))
    const heading = screen.getByRole('heading', { name: title })
    expect(heading).toHaveClass('truncate', 'min-w-0')
    expect(heading.closest('.max-sm\\:basis-full')).not.toBeNull()
  }
)
