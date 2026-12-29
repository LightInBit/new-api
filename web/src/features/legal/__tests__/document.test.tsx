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
import { expect, it } from 'vitest'

import { STATUS_QUERY_KEY } from '@/lib/status-query'

import { LegalDocument } from '../legal-document'

it.each([
  { data: '', expected: 'Unavailable' },
  { data: 'https://example.com/policy', expected: 'View document' },
  { data: '## Privacy notice', expected: 'Privacy notice' },
])(
  'keeps the document title and reading width for $expected',
  async ({ data, expected }) => {
    const client = new QueryClient({
      defaultOptions: { queries: { staleTime: Infinity } },
    })
    client.setQueryData(STATUS_QUERY_KEY, {})
    const router = createRouter({
      routeTree: createRootRoute({
        component: () => (
          <LegalDocument
            title='Policy'
            queryKey='policy'
            fetchDocument={async () => ({ success: true, data })}
            emptyMessage='Unavailable'
          />
        ),
      }),
      history: createMemoryHistory({ initialEntries: ['/'] }),
    })
    render(
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    )
    const article = await screen.findByRole('article')
    expect(article).toHaveClass('max-w-4xl', 'wrap-anywhere')
    expect(article).toContainElement(
      screen.getByRole('heading', { name: 'Policy', level: 1 })
    )
    expect(article).toContainElement(await screen.findByText(expected))
    if (data.startsWith('https:')) {
      const link = screen.getByRole('link', { name: expected })
      expect(link).toHaveAttribute('href', data)
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
    client.clear()
  }
)
