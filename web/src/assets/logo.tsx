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
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
      height='24'
      width='24'
      fill='none'
      className={cn('size-6', className)}
      {...props}
    >
      <title>乾元</title>
      <polygon
        points='12,2 20.6,7 20.6,17 12,22 3.4,17 3.4,7'
        stroke='currentColor'
        strokeOpacity='0.45'
        strokeWidth='1.2'
        strokeLinejoin='round'
      />
      <polygon points='12,4.5 18.6,8.3 12,12.1 5.4,8.3' fill='currentColor' />
      <polygon
        points='4.8,9.6 11.3,13.4 11.3,16.4 4.8,12.6'
        fill='currentColor'
        fillOpacity='0.85'
      />
      <polygon
        points='4.8,13.9 11.3,17.7 11.3,20.8 4.8,17'
        fill='currentColor'
        fillOpacity='0.6'
      />
      <polygon
        points='19.2,9.6 12.7,13.4 12.7,16.4 19.2,12.6'
        fill='currentColor'
        fillOpacity='0.75'
      />
      <polygon
        points='19.2,13.9 12.7,17.7 12.7,20.8 19.2,17'
        fill='currentColor'
        fillOpacity='0.5'
      />
    </svg>
  )
}
