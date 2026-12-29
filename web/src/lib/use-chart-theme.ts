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
import { useEffect, useRef, useState } from 'react'

import { useTheme } from '@/context/theme-provider'

const QIANYUAN_LIGHT_THEME = 'qianyuan-light'
const QIANYUAN_DARK_THEME = 'qianyuan-dark'

const QIANYUAN_LIGHT_PALETTE = [
  '#2563EB',
  '#0EA5E9',
  '#D98A1C',
  '#10B981',
  '#6366F1',
]

const QIANYUAN_DARK_PALETTE = [
  '#3B82F6',
  '#38BDF8',
  '#F5B73B',
  '#34D399',
  '#818CF8',
]

/**
 * Lazy-load VChart's `ThemeManager`, register the Qianyuan light/dark chart
 * themes once, and switch to follow the resolved app theme.
 */
let themeManagerPromise: Promise<
  (typeof import('@visactor/vchart'))['ThemeManager']
> | null = null

let themesRegistered = false

function ensureQianyuanChartThemes(
  ThemeManager: (typeof import('@visactor/vchart'))['ThemeManager']
) {
  if (themesRegistered) return
  themesRegistered = true

  ThemeManager.registerTheme(QIANYUAN_LIGHT_THEME, {
    type: 'light',
    background: 'transparent',
    colorScheme: {
      default: QIANYUAN_LIGHT_PALETTE,
    },
    component: {
      tooltip: {
        panel: {
          backgroundColor: '#FFFFFF',
          border: {
            color: '#E2E8F0',
            width: 1,
            radius: 10,
          },
          shadow: {
            x: 0,
            y: 6,
            blur: 18,
            spread: 0,
            color: 'rgba(15, 23, 42, 0.08)',
          },
        },
        titleLabel: {
          fontColor: '#0F172A',
        },
        keyLabel: {
          fontColor: '#64748B',
        },
        valueLabel: {
          fontColor: '#0F172A',
        },
      },
    },
  })

  ThemeManager.registerTheme(QIANYUAN_DARK_THEME, {
    type: 'dark',
    background: 'transparent',
    colorScheme: {
      default: QIANYUAN_DARK_PALETTE,
    },
    component: {
      tooltip: {
        panel: {
          backgroundColor: '#16223A',
          border: {
            color: 'rgba(148, 163, 184, 0.2)',
            width: 1,
            radius: 10,
          },
          shadow: {
            x: 0,
            y: 8,
            blur: 24,
            spread: 0,
            color: 'rgba(0, 0, 0, 0.45)',
          },
        },
        titleLabel: {
          fontColor: '#F8FAFC',
        },
        keyLabel: {
          fontColor: '#94A3B8',
        },
        valueLabel: {
          fontColor: '#F8FAFC',
        },
      },
    },
  })
}

export function useChartTheme() {
  const { resolvedTheme } = useTheme()
  const [themeReady, setThemeReady] = useState(false)
  const themeRef = useRef<
    (typeof import('@visactor/vchart'))['ThemeManager'] | null
  >(null)

  useEffect(() => {
    let cancelled = false
    const updateTheme = async () => {
      setThemeReady(false)
      if (!themeManagerPromise) {
        themeManagerPromise = import('@visactor/vchart').then(
          (m) => m.ThemeManager
        )
      }
      const ThemeManager = await themeManagerPromise
      if (cancelled) return
      ensureQianyuanChartThemes(ThemeManager)
      themeRef.current = ThemeManager
      ThemeManager.setCurrentTheme(
        resolvedTheme === 'dark' ? QIANYUAN_DARK_THEME : QIANYUAN_LIGHT_THEME
      )
      setThemeReady(true)
    }
    updateTheme()
    return () => {
      cancelled = true
    }
  }, [resolvedTheme])

  return {
    resolvedTheme,
    themeReady,
    palette:
      resolvedTheme === 'dark' ? QIANYUAN_DARK_PALETTE : QIANYUAN_LIGHT_PALETTE,
  }
}
