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
import { useQuery } from '@tanstack/react-query'
import { FileWarning } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { EmptyState } from '@/components/empty-state'
import { PublicLayout } from '@/components/layout'
import { DocumentPage } from '@/components/layout/components/document-page'
import { RichContent } from '@/components/rich-content'
import { Button } from '@/components/ui/button'
import { isHttpUrl, isLikelyHtml } from '@/lib/content-format'

import type { LegalDocumentResponse } from './types'

type LegalDocumentProps = {
  title: string
  queryKey: string
  fetchDocument: () => Promise<LegalDocumentResponse>
  emptyMessage: string
}

export function LegalDocument({
  title,
  queryKey,
  fetchDocument,
  emptyMessage,
}: LegalDocumentProps) {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: [queryKey],
    queryFn: fetchDocument,
    staleTime: 10 * 60 * 1000,
  })

  const rawContent = data?.data?.trim() ?? ''
  const hasContent = rawContent.length > 0
  const isUrl = hasContent && isHttpUrl(rawContent)
  const contentIsHtml = hasContent && isLikelyHtml(rawContent)
  const success = data?.success ?? false

  if (isLoading) return <DocumentPage title={title} loading />

  if (!success || !hasContent) {
    return (
      <DocumentPage title={title}>
        <EmptyState
          icon={FileWarning}
          title={data?.message || emptyMessage}
          className='min-h-44 p-0 [&_[data-slot=empty-icon]]:size-12'
        />
      </DocumentPage>
    )
  }

  if (isUrl) {
    return (
      <DocumentPage title={title}>
        <p className='text-muted-foreground mb-5 text-base leading-relaxed'>
          {t(
            'The administrator configured an external link for this document.'
          )}
        </p>
        <Button
          role='link'
          render={
            <a href={rawContent} target='_blank' rel='noopener noreferrer' />
          }
        >
          {t('View document')}
        </Button>
      </DocumentPage>
    )
  }

  if (contentIsHtml) {
    return (
      <PublicLayout showMainContainer={false}>
        <RichContent mode='html' htmlVariant='isolated' content={rawContent} />
      </PublicLayout>
    )
  }

  return (
    <DocumentPage title={title}>
      <RichContent
        mode='markdown'
        content={rawContent}
        className='prose-neutral dark:prose-invert max-w-none'
      />
    </DocumentPage>
  )
}
