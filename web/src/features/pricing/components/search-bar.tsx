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
import { Search, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Kbd } from '@/components/ui/kbd'
import { cn } from '@/lib/utils'

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onClear: () => void
  placeholder?: string
  className?: string
}

export function SearchBar(props: SearchBarProps) {
  const { t } = useTranslation()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape' && document.activeElement === inputRef.current) {
        inputRef.current?.blur()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <InputGroup
      className={cn(
        'border-border bg-card/90 hover:border-primary/40 h-12 rounded-xl shadow-sm backdrop-blur-sm dark:bg-card/90',
        props.className
      )}
    >
      <InputGroupInput
        ref={inputRef}
        type='text'
        placeholder={props.placeholder || t('Search models...')}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        aria-label={t('Search models')}
        className='h-full text-sm text-ellipsis'
      />
      <InputGroupAddon className='pl-4'>
        <Search aria-hidden className='size-4.5' />
      </InputGroupAddon>
      <InputGroupAddon align='inline-end' className='pr-3'>
        {props.value ? (
          <InputGroupButton
            size='icon-sm'
            onClick={props.onClear}
            aria-label={t('Clear search')}
          >
            <X aria-hidden />
          </InputGroupButton>
        ) : (
          <Kbd className='hidden h-6 rounded-md border px-1.5 font-mono sm:inline-flex'>
            ⌘K
          </Kbd>
        )}
      </InputGroupAddon>
    </InputGroup>
  )
}
