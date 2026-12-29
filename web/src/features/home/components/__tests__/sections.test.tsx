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
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ThemeProvider } from '@/context/theme-provider'

import { CTA } from '../sections/cta'
import { Features } from '../sections/features'
import { Hero } from '../sections/hero'
import { HowItWorks } from '../sections/how-it-works'
import { Stats } from '../sections/stats'

vi.mock('@lobehub/icons', () => ({
  CherryStudio: {
    Color: () => <span data-testid='cherry-studio-icon' />,
  },
}))

vi.mock('@/hooks/use-status', () => ({
  useStatus: () => ({
    status: { docs_link: 'https://docs.newapi.pro' },
  }),
}))

async function renderWithRouter(ui: ReactNode) {
  const root = createRootRoute({
    component: () => ui,
  })
  const indexRoute = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: () => null,
  })
  const router = createRouter({
    routeTree: root.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  })
  render(
    <QueryClientProvider client={client}>
      <ThemeProvider defaultTheme='dark'>
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>
  )
  await router.load()
}

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('Home redesigned sections', () => {
  it('leaves room for the selection ring at both ends of the scrollable endpoint list', async () => {
    const user = userEvent.setup()
    await renderWithRouter(<Hero isAuthenticated={false} />)

    const routes = await screen.findByRole('tablist', {
      name: /API protocol routes/i,
    })
    expect(routes.classList).toContain('overflow-x-auto')
    expect(routes.classList).toContain('p-1')
    expect(routes.classList).toContain('scroll-px-1')
    const first = screen.getByRole('tab', {
      name: /Chat Completions/i,
      selected: true,
    })
    expect(first.classList).toContain('ring-1')

    const last = screen.getByRole('tab', { name: /GenerateContent/i })
    await user.click(last)
    expect(screen.getByRole('tab', { selected: true })).toBe(last)
    expect(last.classList).toContain('ring-1')
  })

  it('renders unauthenticated hero with Docs, Pricing, external app links, and switches console protocol tabs', async () => {
    const user = userEvent.setup()
    await renderWithRouter(<Hero isAuthenticated={false} />)

    const startBtn = await screen.findByRole('button', { name: /Get Started/i })
    expect(startBtn.getAttribute('href')).toBe('/sign-up')
    const pricingBtn = screen.getByRole('button', { name: /View Pricing/i })
    expect(pricingBtn.getAttribute('href')).toBe('/pricing')
    const docsBtn = screen.getByRole('button', { name: /Docs/i })
    expect(docsBtn.getAttribute('href')).toBe('https://docs.newapi.pro')

    const cherryLink = screen.getByRole('link', { name: /Cherry Studio/i })
    expect(cherryLink.getAttribute('href')).toBe('https://cherry-ai.com')
    const ccLink = screen.getByRole('link', { name: /CC Switch/i })
    expect(ccLink.getAttribute('href')).toBe('https://ccswitch.io')

    const claudeTab = screen.getByRole('tab', { name: /Messages/i })
    await user.click(claudeTab)
    expect(claudeTab.getAttribute('aria-selected')).toBe('true')
    expect(screen.getByText('/v1/messages')).toBeTruthy()

    const runButton = screen.getByRole('button', { name: /Run test request/i })
    await user.click(runButton)
    expect(screen.getByRole('button', { name: /Run again/i })).toBeTruthy()
  })

  it('renders authenticated hero with Go to Dashboard and hides sign-up CTA', async () => {
    await renderWithRouter(
      <>
        <Hero isAuthenticated />
        <CTA isAuthenticated />
      </>
    )

    const dashboardBtn = await screen.findByRole('button', {
      name: /Go to Dashboard/i,
    })
    expect(dashboardBtn.getAttribute('href')).toBe('/dashboard')
    expect(screen.queryByRole('button', { name: /Get Started/i })).toBeNull()
    expect(screen.queryByRole('button', { name: /View Pricing/i })).toBeNull()
  })

  it('renders all four core metrics in Stats alongside ecosystem links', async () => {
    await renderWithRouter(<Stats />)

    expect(await screen.findByText('upstream services integrated')).toBeTruthy()
    expect(screen.getByText('model billing support')).toBeTruthy()
    expect(screen.getByText('compatible API routes')).toBeTruthy()
    expect(screen.getByText('scheduling controls')).toBeTruthy()
  })

  it('updates telemetry metric when switching timeframe in Features', async () => {
    const user = userEvent.setup()
    await renderWithRouter(<Features />)

    expect(await screen.findByText('128 ms')).toBeTruthy()

    const btn1h = screen.getByRole('button', { name: '1h' })
    await user.click(btn1h)
    expect(btn1h.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText('114 ms')).toBeTruthy()

    const btn7d = screen.getByRole('button', { name: '7d' })
    await user.click(btn7d)
    expect(btn7d.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText('134 ms')).toBeTruthy()
  })

  it('keeps all previews in one desktop grid cell and exposes only the selected step', async () => {
    const user = userEvent.setup()
    await renderWithRouter(<HowItWorks />)

    const tabs = await screen.findAllByRole('tab')
    const previews = [
      'channel-pool.config',
      'sdk/client.ts · git diff',
      'audit-logs.stream',
    ]
    const panels = screen.getAllByRole('tabpanel', { hidden: true })
    expect(panels).toHaveLength(previews.length)
    for (const panel of panels) {
      expect(panel).toHaveClass('border')
      expect(panel.querySelector('.border')).toBeNull()
      expect(panel.classList).toContain('lg:col-start-6')
      expect(panel.classList).toContain('lg:row-start-1')
    }

    for (const [index, title] of previews.entries()) {
      const tab = tabs[index]
      if (index > 0) await user.click(tab)
      expect(screen.getByRole('tab', { selected: true })).toBe(tab)
      const active = screen.getByRole('tabpanel')
      expect(active.id).toBe(tab.getAttribute('aria-controls'))
      expect(active.textContent).toContain(title)
      for (const panel of panels) {
        if (panel === active) continue
        expect(panel.classList).toContain('hidden')
        expect(panel.classList).toContain('lg:flex')
        expect(panel.classList).toContain('lg:invisible')
      }
    }
  })

  it('renders CTA with Get Started and View Pricing links when unauthenticated', async () => {
    await renderWithRouter(<CTA isAuthenticated={false} />)

    const startBtn = await screen.findByRole('button', { name: /Get Started/i })
    expect(startBtn.getAttribute('href')).toBe('/sign-up')
    const pricingBtn = screen.getByRole('button', { name: /View Pricing/i })
    expect(pricingBtn.getAttribute('href')).toBe('/pricing')
  })
})
