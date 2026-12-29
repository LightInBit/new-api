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

import { SidebarModulesCard } from '../components/sidebar-modules-card'

it('groups sidebar modules by background without framing each switch row', async ({
  onTestFinished,
}) => {
  const client = new QueryClient()
  onTestFinished(() => client.clear())
  vi.spyOn(api, 'get').mockResolvedValue({ data: { success: true, data: {} } })
  render(
    <QueryClientProvider client={client}>
      <SidebarModulesCard />
    </QueryClientProvider>
  )
  const module = await screen.findByText('Playground')
  const group = module.closest('.rounded-xl')
  expect(group).toHaveClass('bg-muted/50')
  expect(group).not.toHaveClass('border')
  expect(module.closest('.border')).toBeNull()
})
