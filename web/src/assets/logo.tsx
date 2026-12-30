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
import type { SVGProps } from 'react'

import { cn } from '@/lib/utils'

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      id='qianyuan-logo'
      viewBox='0 0 84 84'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      fill='none'
      className={cn('size-6', className)}
      {...props}
    >
      <title>乾元 · Token Origin</title>
      <defs>
        <linearGradient id='qianyuan-brand-grad' x1='0%' y1='0%' x2='100%' y2='100%'>
          <stop offset='0%' stopColor='#1D4ED8' />
          <stop offset='55%' stopColor='#2563EB' />
          <stop offset='100%' stopColor='#06B6D4' />
        </linearGradient>
      </defs>
      <path
        d='M 42 5 A 37 37 0 1 1 11 62.5'
        fill='none'
        stroke='url(#qianyuan-brand-grad)'
        strokeWidth='7.5'
        strokeLinecap='round'
      />
      <path
        d='M 8 51.5 A 37 37 0 0 1 32 6.5'
        fill='none'
        stroke='url(#qianyuan-brand-grad)'
        strokeWidth='4'
        strokeDasharray='4 7'
        strokeLinecap='round'
        opacity='0.75'
      />
      <polygon
        points='42,19 62,30.5 62,53.5 42,65 22,53.5 22,30.5'
        fill='none'
        stroke='url(#qianyuan-brand-grad)'
        strokeWidth='4.5'
        strokeLinejoin='round'
      />
      <circle cx='42' cy='42' r='8.5' fill='url(#qianyuan-brand-grad)' />
      <line
        x1='42'
        y1='19'
        x2='42'
        y2='33.5'
        stroke='url(#qianyuan-brand-grad)'
        strokeWidth='3.5'
        strokeLinecap='round'
      />
      <line
        x1='62'
        y1='53.5'
        x2='49.5'
        y2='46.2'
        stroke='url(#qianyuan-brand-grad)'
        strokeWidth='3.5'
        strokeLinecap='round'
      />
      <line
        x1='22'
        y1='53.5'
        x2='34.5'
        y2='46.2'
        stroke='url(#qianyuan-brand-grad)'
        strokeWidth='3.5'
        strokeLinecap='round'
      />
    </svg>
  )
}
