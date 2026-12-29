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
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import { DatabaseStep } from '../components/database-step'
import { SetupWizard } from '../setup-wizard'

it('marks only the current setup step as the user moves forward and back', async () => {
  const user = userEvent.setup()
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: Infinity } },
  })
  client.setQueryData(['setup-status'], {
    success: true,
    data: { status: false, root_init: false, database_type: 'mysql' },
  })
  const router = createRouter({
    routeTree: createRootRoute({ component: SetupWizard }),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
  const list = await screen.findByRole('list')
  expect(list).toHaveClass('sm:grid-cols-2', 'lg:grid-cols-4')
  const [database, admin] = screen.getAllByRole('listitem')
  expect(database).toHaveAttribute('aria-current', 'step')
  await user.click(screen.getByRole('button', { name: 'Next' }))
  expect(database).not.toHaveAttribute('aria-current')
  expect(admin).toHaveAttribute('aria-current', 'step')
  await user.click(screen.getByRole('button', { name: 'Back' }))
  expect(database).toHaveAttribute('aria-current', 'step')
  expect(admin).not.toHaveAttribute('aria-current')
  client.clear()
})

it('gives the database name its own line on narrow screens so it stays readable', () => {
  render(
    <DatabaseStep
      status={{ status: false, root_init: false, database_type: 'sqlite' }}
    />
  )
  const label = screen.getByText('Detected database')
  const panel = label.closest('.flex')
  expect(panel).toHaveClass('flex-col', 'sm:flex-row')
  expect(screen.getByText('SQLite')).toBeVisible()
})
