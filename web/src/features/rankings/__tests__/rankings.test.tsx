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
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createInstance } from 'i18next'
import { I18nextProvider } from 'react-i18next'
import { afterEach, expect, it, vi } from 'vitest'

import { resources } from '@/i18n/config'
import { api } from '@/lib/api'

import { Rankings } from '..'
import type { ModelRanking, RankingsSnapshot } from '../types'

// The browser renders the chart canvas. Keep the ranking queries and router real.
vi.mock('@visactor/react-vchart', () => ({ VChart: () => null }))
vi.mock('@visactor/vchart', () => ({
  ThemeManager: { registerTheme: vi.fn(), setCurrentTheme: vi.fn() },
}))

const empty: RankingsSnapshot = {
  models: [],
  vendors: [],
  models_history: { models: [], buckets: 0, points: [] },
  vendor_share_history: { vendors: [], buckets: 0, points: [] },
  top_movers: [],
  top_droppers: [],
}

const model: ModelRanking = {
  model_name: 'alpha',
  vendor: 'Example',
  rank: 1,
  category: 'all',
  total_tokens: 800,
  share: 0.8,
  growth_pct: 12,
}

let client: QueryClient

afterEach(() => client.clear())

async function renderRankings(
  fetchRankings: (period: string) => Promise<RankingsSnapshot>
) {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  vi.spyOn(api, 'get').mockImplementation(async (url, config) => {
    if (url === '/api/rankings') {
      const data = await fetchRankings(
        (config?.params as { period?: string } | undefined)?.period ?? ''
      )
      return { data: { success: true, data } }
    }
    return { data: { success: true, data: url === '/api/notice' ? '' : {} } }
  })
  client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  const root = createRootRoute()
  const rankings = createRoute({
    getParentRoute: () => root,
    path: 'rankings/',
    component: Rankings,
  })
  const router = createRouter({
    routeTree: root.addChildren([rankings]),
    history: createMemoryHistory({ initialEntries: ['/rankings'] }),
  })
  await router.load()
  const i18n = createInstance()
  await i18n.init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    load: 'currentOnly',
  })
  render(
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </I18nextProvider>
  )
  return { router, i18n }
}

it('keeps the period tabs available while loading and updates the URL and empty results by keyboard', async () => {
  const user = userEvent.setup()
  let resolveWeek!: (data: RankingsSnapshot) => void
  const loading = new Promise<RankingsSnapshot>((resolve) => {
    resolveWeek = resolve
  })
  const { router } = await renderRankings((period) =>
    period === 'week' ? loading : Promise.resolve(empty)
  )
  const main = within(await screen.findByRole('main'))
  const week = main.getByRole('tab', { name: '7 Days', selected: true })
  expect(main.getByRole('status')).toHaveTextContent('Loading...')
  expect(main.getByRole('heading', { level: 1 })).toHaveTextContent('Rankings')
  expect(main.getByRole('tablist', { name: 'Period' })).toHaveClass(
    'w-full',
    'sm:w-fit'
  )
  expect(
    document.querySelector('main header > svg[aria-hidden=true]')
  ).toHaveClass('hidden', 'lg:block')
  week.focus()
  await user.keyboard('{ArrowRight}{Enter}')
  expect(await main.findByText('No history data available')).toBeVisible()
  expect(router.state.location.search).toMatchObject({ period: 'month' })
  expect(
    main.getByRole('tab', { name: '30 Days', selected: true })
  ).toHaveFocus()
  resolveWeek({ ...empty, models: [model] })
  await waitFor(() => expect(client.isFetching()).toBe(0))
  expect(main.queryByText('alpha')).not.toBeInTheDocument()
})

it('shows the full volume including other models and keeps a single result linked without an expand button', async () => {
  await renderRankings(async () => ({
    ...empty,
    models: [model],
    models_history: {
      models: [
        { name: 'alpha', vendor: 'Example', total: 800 },
        { name: 'Others', vendor: 'Various', total: 200 },
      ],
      buckets: 1,
      points: [
        {
          model: 'alpha',
          vendor: 'Example',
          tokens: 800,
          ts: '1',
          label: 'Jan 1',
        },
      ],
    },
  }))
  const list = await screen.findByRole('list', { name: 'LLM Leaderboard' })
  expect(screen.getByText('1.0K')).toBeVisible()
  expect(list.closest('.grid')).toHaveClass('grid-cols-1', 'lg:grid-cols-2')
  expect(within(list).getByRole('link', { name: 'alpha' })).toHaveAttribute(
    'href',
    '/pricing/alpha'
  )
  expect(within(list).getByRole('link', { name: 'Example' })).toHaveAttribute(
    'href',
    '/pricing?vendor=Example'
  )
  expect(
    screen.queryByRole('button', { name: /Show All/ })
  ).not.toBeInTheDocument()
  expect(screen.getByText('No vendor data available')).toBeVisible()
})

it('expands and collapses ranks beyond the first five without losing long model names', async () => {
  const user = userEvent.setup()
  const longName =
    'example-model-with-an-unusually-long-version-and-release-date'
  await renderRankings(async () => ({
    ...empty,
    models: ['alpha', 'beta', 'gamma', 'delta', 'epsilon', longName].map(
      (model_name, i) => ({ ...model, model_name, rank: i + 1 })
    ),
  }))
  const toggle = await screen.findByRole('button', {
    name: /Show All/,
    expanded: false,
  })
  expect(screen.queryByRole('link', { name: longName })).not.toBeInTheDocument()
  await user.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  const link = await screen.findByRole('link', { name: longName })
  expect(link).toHaveClass('truncate')
  expect(link.closest('ol')).toHaveClass('grid-cols-1', 'lg:grid-cols-2')
  expect(link).toHaveAttribute('title', longName)
  await user.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await waitFor(() => expect(link).not.toBeInTheDocument())
})

it('retries a failed request for the selected period and replaces the error', async () => {
  const user = userEvent.setup()
  const fetchRankings = vi
    .fn()
    .mockRejectedValueOnce(new Error('Offline'))
    .mockResolvedValue(empty)
  await renderRankings(fetchRankings)
  const retry = await screen.findByRole('button', { name: 'Retry' })
  expect(screen.getByText('Offline')).toBeVisible()
  await user.click(retry)
  expect(await screen.findByText('No history data available')).toBeVisible()
  expect(screen.queryByText('Offline')).not.toBeInTheDocument()
})

it('keeps vendor shares and the seven-day period readable across language changes', async () => {
  const description = 'Token share by model author over the last 7 days'
  const languages = ['zhCN', 'zhTW', 'fr', 'ja', 'ru', 'vi', 'en'] as const
  const { i18n } = await renderRankings(async () => ({
    ...empty,
    vendors: [
      {
        rank: 1,
        vendor: 'Example',
        top_model: 'alpha',
        models_count: 1,
        total_tokens: 800,
        growth_pct: 12,
        share: 1,
      },
    ],
  }))
  const list = await screen.findByRole('list', { name: 'By model author' })
  expect(within(list).getByRole('link', { name: 'alpha' })).toHaveAttribute(
    'href',
    '/pricing/alpha'
  )
  for (const code of [...languages, 'invalid_locale!'] as const) {
    await act(async () => {
      await i18n.changeLanguage(code)
    })
    const expected =
      code === 'invalid_locale!'
        ? description
        : resources[code].translation[description]
    expect(screen.getByText(expected)).toBeVisible()
    expect(within(list).getByText('100.0%')).toBeVisible()
  }
})
