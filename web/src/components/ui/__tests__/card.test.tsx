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
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../card'
import { TitledCard } from '../titled-card'

afterEach(() => {
  cleanup()
})

describe('Card surface hierarchy', () => {
  it('uses the soft card-border ring on top-level cards and strips nested card chrome', () => {
    render(
      <Card data-testid='outer-card'>
        <CardContent>
          <Card data-testid='inner-card'>
            <CardContent>Nested content</CardContent>
          </Card>
        </CardContent>
      </Card>
    )

    const outer = screen.getByTestId('outer-card')
    const inner = screen.getByTestId('inner-card')

    expect(outer).toHaveClass('ring-1', 'ring-card-border')
    expect(outer).not.toHaveClass('ring-border')
    expect(inner).toHaveClass(
      'in-data-[slot=card]:ring-0',
      'in-data-[slot=card]:shadow-none',
      'in-data-[slot=card]:bg-muted/50'
    )
  })

  it('separates CardFooter by surface tint without a hard top divider', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardFooter data-testid='card-footer'>Footer action</CardFooter>
      </Card>
    )

    const footer = screen.getByTestId('card-footer')
    expect(footer).toHaveClass('bg-muted/50')
    expect(footer).not.toHaveClass('border-t')
  })

  it('renders TitledCard header without a full-width bottom border divider', () => {
    render(
      <TitledCard title='Section Title' description='Section description'>
        <div>Body content</div>
      </TitledCard>
    )

    const heading = screen.getByText('Section Title')
    const header = heading.closest('[data-slot="card-header"]')
    expect(header).toBeInTheDocument()
    expect(header).not.toHaveClass('border-b')
  })
})
