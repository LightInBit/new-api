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
import { cn } from '@/lib/utils'

/** The parent establishes a local stacking context so controls stay above the artwork. */
export function PageBackdrop(props: { compact?: boolean }) {
  if (props.compact) {
    return (
      <div
        aria-hidden
        className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 overflow-hidden'
      >
        <div
          className='absolute inset-0 opacity-60 dark:opacity-35'
          style={{
            background:
              'radial-gradient(ellipse 70% 100% at 50% -20%, color-mix(in oklch, var(--primary) 7%, transparent) 0%, transparent 72%)',
          }}
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 -z-10 h-full max-h-[680px] overflow-hidden'
      )}
    >
      <div className='home-dot-grid absolute inset-0' />
      <div className='home-hero-atmosphere absolute inset-0' />
    </div>
  )
}
