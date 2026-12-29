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
import { fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { PublicHeader } from '../public-header'

vi.mock('@tanstack/react-router', () => ({
  Link: ({
    to,
    children,
    ...rest
  }: {
    to?: string
    children?: ReactNode
    [key: string]: unknown
  }) => (
    <a href={to} {...rest}>
      {children}
    </a>
  ),
  useNavigate: () => vi.fn(),
  useRouterState: () => ({ location: { pathname: '/' } }),
}))

vi.mock('@/components/language-switcher', () => ({
  LanguageSwitcher: () => <div data-testid='language-switcher' />,
}))

vi.mock('@/components/notification-popover', () => ({
  NotificationPopover: () => <div data-testid='notification-popover' />,
}))

vi.mock('@/components/profile-dropdown', () => ({
  ProfileDropdown: () => <div data-testid='profile-dropdown' />,
}))

vi.mock('@/components/theme-switch', () => ({
  ThemeSwitch: () => <div data-testid='theme-switch' />,
}))

vi.mock('@/features/system-update/system-update-action', () => ({
  SystemUpdateAction: () => null,
}))

vi.mock('@/hooks/use-notifications', () => ({
  useNotifications: () => ({
    popoverOpen: false,
    setPopoverOpen: vi.fn(),
    unreadCount: 0,
    activeTab: 'notice',
    setActiveTab: vi.fn(),
    notice: '',
    announcements: [],
    loading: false,
  }),
}))

vi.mock('@/hooks/use-system-config', () => ({
  useSystemConfig: () => ({
    systemName: 'New API',
    logo: '/logo.png',
    loading: false,
    logoLoaded: true,
  }),
}))

vi.mock('@/hooks/use-top-nav-links', () => ({
  useTopNavLinks: () => [{ title: 'Home', href: '/' }],
}))

vi.mock('@/stores/auth-store', () => ({
  useAuthStore: () => ({ auth: { user: null } }),
}))

describe('PublicHeader', () => {
  afterEach(() => {
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 0,
    })
  })

  it('uses a transparent background at the top and switches to a frosted glass bar on scroll without shrinking', () => {
    render(<PublicHeader />)

    const header = screen.getByRole('banner')
    const nav = header.querySelector('nav')
    const container = nav?.parentElement

    expect(header).toHaveClass(
      'fixed',
      'inset-x-0',
      'top-0',
      'border-transparent',
      'bg-transparent'
    )
    expect(header).not.toHaveClass('backdrop-blur-2xl')
    expect(container).toHaveClass('max-w-7xl')
    expect(nav).toHaveClass('h-16')

    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 200,
    })
    fireEvent.scroll(window)

    expect(header).toHaveClass('border-border/50', 'backdrop-blur-2xl')
    expect(header).not.toHaveClass('bg-transparent')
    expect(container).toHaveClass('max-w-7xl')
    expect(container).not.toHaveClass('max-w-[52rem]')
    expect(nav).toHaveClass('h-16')
    expect(nav).not.toHaveClass('h-12', 'rounded-2xl')
  })
})
