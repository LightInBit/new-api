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
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState as SharedEmptyState } from '@/components/empty-state'
import { Button } from '@/components/ui/button'

export interface EmptyStateProps {
  searchQuery?: string
  hasActiveFilters: boolean
  onClearFilters: () => void
}

export function EmptyState(props: EmptyStateProps) {
  const { t } = useTranslation()
  const hasSearch = Boolean(props.searchQuery?.trim())

  const canReset = props.hasActiveFilters || hasSearch
  let description: string | undefined
  if (hasSearch) {
    description = t(
      'No results for "{{query}}". Try adjusting your search or filters.',
      { query: props.searchQuery }
    )
  } else if (props.hasActiveFilters) {
    description = t('No models match your current filters.')
  }

  return (
    <SharedEmptyState
      bordered
      icon={Search}
      className='border-card-border bg-card/80 [&_[data-slot=empty-icon]]:bg-accent [&_[data-slot=empty-icon]]:text-primary min-h-80 rounded-2xl border-solid [overflow-wrap:anywhere] [&_[data-slot=empty-icon]]:size-12 [&_[data-slot=empty-icon]]:rounded-xl'
      title={canReset ? t('No models found') : t('No models available')}
      description={description}
      action={
        canReset ? (
          <Button variant='outline' size='sm' onClick={props.onClearFilters}>
            {t('Clear all filters')}
          </Button>
        ) : undefined
      }
    />
  )
}
