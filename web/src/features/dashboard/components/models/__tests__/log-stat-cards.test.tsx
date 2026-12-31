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
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { getUserQuotaDates } from '@/features/dashboard/api'

import { LogStatCards } from '../log-stat-cards'

vi.mock('@/features/dashboard/api', () => ({
  getUserQuotaDates: vi.fn(),
}))

vi.mock('@/features/dashboard/hooks/use-dashboard-config', () => ({
  useModelStatCardsConfig: () => [
    {
      key: 'count',
      title: 'Total Count',
      description: 'Statistical count',
      icon: () => null,
      iconTone: 'info',
      getValue: (stat: Record<string, number>) => stat.rpm ?? 0,
    },
    {
      key: 'tokens',
      title: 'Total Tokens',
      description: 'Statistical tokens',
      icon: () => null,
      iconTone: 'chart-4',
      getValue: (stat: Record<string, number>) => stat.tpm ?? 0,
    },
    {
      key: 'cacheRead',
      title: 'Cache Read',
      description: 'Statistical tokens',
      icon: () => null,
      iconTone: 'chart-3',
      getValue: (stat: Record<string, number>) => stat.cacheRead ?? 0,
    },
    {
      key: 'cacheCreation',
      title: 'Cache Write',
      description: 'Statistical tokens',
      icon: () => null,
      iconTone: 'chart-5',
      getValue: (stat: Record<string, number>) => stat.cacheCreation ?? 0,
    },
  ],
}))

vi.mock('@/stores/auth-store', () => ({
  useAuthStore: (selector: (state: Record<string, unknown>) => unknown) =>
    selector({ auth: { user: { role: 1 } } }),
}))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    i18n: { language: 'zhCN', resolvedLanguage: 'zhCN' },
    t: (key: string) => key,
  }),
}))

afterEach(() => {
  cleanup()
  vi.mocked(getUserQuotaDates).mockReset()
})

const tokenCases: Array<[number, string]> = [
  [0, '0'],
  [999, '999'],
  [1_200, '1.2K'],
  [9_950, '9.9K'],
  [9_999, '10K'],
  [12_345, '12K'],
  [99_950, '100K'],
  [999_500, '1.00M'],
  [1_234_567, '1.23M'],
  [9_995_000, '9.99M'],
  [123_456_789, '123.5M'],
  [999_950_000, '1.00B'],
  [1_234_567_890, '1.23B'],
  [12_345_678_901, '12.3B'],
  [999_950_000_000, '1.00T'],
  [1_234_567_890_123, '1.23T'],
]

describe('LogStatCards token cards', () => {
  it.each(tokenCases)(
    'formats %d tokens as %s on the total tokens card',
    async (value, expected) => {
      vi.mocked(getUserQuotaDates).mockResolvedValue({
        data: [{ token_used: value, count: 1, quota: 0 }],
      } as never)

      render(<LogStatCards />)

      const card = await screen.findByRole('group', { name: 'Total Tokens' })
      await waitFor(() => expect(card).toHaveTextContent(expected))
      expect(card).not.toHaveTextContent('万')
      expect(card).not.toHaveTextContent('亿')
    }
  )

  it('formats cache read and cache write cards with the same K/M/B/T units', async () => {
    vi.mocked(getUserQuotaDates).mockResolvedValue({
      data: [
        {
          token_used: 1,
          count: 1,
          quota: 0,
          cache_read_tokens: 123_456_789,
          cache_creation_tokens: 999_500,
        },
      ],
    } as never)

    render(<LogStatCards />)

    const cacheRead = await screen.findByRole('group', {
      name: 'Cache Read',
    })
    const cacheWrite = await screen.findByRole('group', {
      name: 'Cache Write',
    })
    await waitFor(() => expect(cacheRead).toHaveTextContent('123.5M'))
    await waitFor(() => expect(cacheWrite).toHaveTextContent('1.00M'))
    expect(cacheRead).not.toHaveTextContent('万')
    expect(cacheWrite).not.toHaveTextContent('万')
    expect(cacheRead).not.toHaveTextContent('亿')
  })
})
