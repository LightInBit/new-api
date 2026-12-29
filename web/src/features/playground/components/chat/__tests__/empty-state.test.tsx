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
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'

import { PlaygroundEmptyState } from '../playground-empty-state'

it('wraps the starter prompts in two columns above mobile and activates the focused prompt', async () => {
  const user = userEvent.setup()
  const selectPrompt = vi.fn()
  render(<PlaygroundEmptyState onSelectPrompt={selectPrompt} />)
  const button = screen.getByRole('button', { name: 'Analyze data' })
  expect(button.parentElement).toHaveClass('grid', 'sm:grid-cols-2')
  expect(button).toHaveClass('whitespace-normal', 'min-h-12')
  button.focus()
  await user.keyboard('{Enter}')
  expect(selectPrompt).toHaveBeenCalledWith('Analyze data')
})
