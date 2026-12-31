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
import { act, render, screen, within } from '@testing-library/react'
import { createInstance } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { getUserQuotaDates } from '@/features/dashboard/api'
import { INTERFACE_LANGUAGE_OPTIONS, toIntlLocale } from '@/i18n/languages'

import { LogStatCards } from '../log-stat-cards'

vi.mock('@/features/dashboard/api', () => ({
  getUserQuotaDates: vi.fn(),
}))

vi.mock('@/stores/auth-store', () => ({
  useAuthStore: (selector: (state: Record<string, unknown>) => unknown) =>
    selector({ auth: { user: { role: 1 } } }),
}))

afterEach(() => {
  vi.mocked(getUserQuotaDates).mockReset()
})

const tokenCases: Array<[number, string]> = [
  [0, '0'],
  [999, '999'],
  [1_149, '1.1K'],
  [1_150, '1.2K'],
  [9_949, '9.9K'],
  [9_950, '10K'],
  [9_999, '10K'],
  [12_345, '12K'],
  [99_950, '100K'],
  [999_499, '999K'],
  [999_500, '1.00M'],
  [1_005_000, '1.01M'],
  [1_234_567, '1.23M'],
  [9_994_999, '9.99M'],
  [9_995_000, '10.0M'],
  [10_049_999, '10.0M'],
  [10_050_000, '10.1M'],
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
        success: true,
        data: [{ created_at: 1, token_used: value }],
      })

      render(<LogStatCards />)

      const card = screen.getByRole('group', { name: 'Total Tokens' })
      const fullValue = new Intl.NumberFormat('en').format(value)
      const display = await within(card).findByTitle(fullValue)
      expect(display.textContent).toBe(expected)
    }
  )

  it('keeps compact units and localizes full counts when the language changes', async () => {
    const i18n = createInstance()
    await i18n.init({ lng: 'en', fallbackLng: false, resources: {} })
    vi.mocked(getUserQuotaDates).mockResolvedValue({
      success: true,
      data: [
        {
          created_at: 1,
          token_used: 1_234_567,
          cache_read_tokens: 123_456_789,
          cache_creation_tokens: 999_500,
        },
      ],
    })

    render(
      <I18nextProvider i18n={i18n}>
        <LogStatCards />
      </I18nextProvider>
    )

    const cards = [
      ['Total Tokens', '1.23M', 1_234_567],
      ['Cache Read', '123.5M', 123_456_789],
      ['Cache Write', '1.00M', 999_500],
    ] as const
    const languages = [
      ...INTERFACE_LANGUAGE_OPTIONS.map(({ code }) => code),
      'not a language',
    ]

    for (const language of languages) {
      await act(async () => {
        await i18n.changeLanguage(language)
      })
      const formatter = new Intl.NumberFormat(toIntlLocale(language))
      for (const [name, compact, count] of cards) {
        const card = screen.getByRole('group', { name })
        const display = await within(card).findByText(compact)
        expect(display).toHaveAttribute('title', formatter.format(count))
      }
    }
  })
})
