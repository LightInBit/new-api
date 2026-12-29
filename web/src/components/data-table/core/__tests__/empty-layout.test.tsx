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
import { createTable, getCoreRowModel } from '@tanstack/react-table'
import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import { DataTableView } from '../data-table-view'

it('keeps the empty message within the visible width of a horizontally scrolled table', () => {
  const table = createTable<{ name: string }>({
    data: [],
    columns: [{ accessorKey: 'name', size: 1800 }],
    getCoreRowModel: getCoreRowModel(),
    state: {},
    onStateChange: () => {},
    renderFallbackValue: null,
  })
  table.setOptions((options) => ({ ...options, state: table.initialState }))
  render(<DataTableView table={table} splitHeader emptyTitle='No keys' />)
  const message = screen.getByText('No keys').closest('[data-slot=empty]')
  expect(message).toHaveClass('sticky', 'start-0', 'max-w-[100cqi]')
  expect(screen.getByRole('table').parentElement).toHaveClass(
    '@container',
    'overflow-auto'
  )
  expect(screen.getByRole('cell')).toHaveClass('whitespace-normal')
})
