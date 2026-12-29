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
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { api } from '@/lib/api'

import { SubscriptionPlansCard } from '../components/subscription-plans-card'

it('keeps one outer frame and distinguishes the recommended plan by its label', async ({
  onTestFinished,
}) => {
  const client = new QueryClient()
  onTestFinished(() => client.clear())
  vi.spyOn(api, 'get').mockImplementation(async (url) => {
    const plans = ['Basic', 'Pro'].map((title, id) => ({
      plan: { id: id + 1, title, duration_unit: 'month', duration_value: 1 },
    }))
    return {
      data: {
        success: true,
        data: url === '/api/subscription/plans' ? plans : {},
      },
    }
  })
  render(
    <QueryClientProvider client={client}>
      <SubscriptionPlansCard topupInfo={null} />
    </QueryClientProvider>
  )

  const basic = await screen.findByRole('heading', { name: 'Basic' })
  const recommended = basic.closest('[data-slot=card]')
  const other = screen
    .getByRole('heading', { name: 'Pro' })
    .closest('[data-slot=card]')
  expect(recommended).toHaveTextContent('Recommended')
  for (const plan of [recommended, other]) {
    expect(plan).toHaveClass(
      'in-data-[slot=card]:ring-0',
      'in-data-[slot=card]:shadow-none',
      'in-data-[slot=card]:bg-muted/50'
    )
    expect(plan).not.toHaveClass('border')
  }
  expect(
    screen.getByText('My Subscriptions').closest('[data-slot=card]')
  ).toHaveClass('ring-1')
})
