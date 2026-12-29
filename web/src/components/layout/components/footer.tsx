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
import { Link } from '@tanstack/react-router'
import { Fragment, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { HtmlContent } from '@/components/html-content'
import { useStatus } from '@/hooks/use-status'
import { useSystemConfig } from '@/hooks/use-system-config'
import { cn } from '@/lib/utils'

interface FooterLink {
  text: string
  href: string
}

interface FooterColumnProps {
  title: string
  links: FooterLink[]
}

interface FooterProps {
  logo?: string
  name?: string
  columns?: FooterColumnProps[]
  copyright?: string
  className?: string
}

const FOOTER_LINK_CLASS =
  'text-muted-foreground hover:text-foreground text-sm transition-colors duration-150'

function FooterLinkItem(props: { link: FooterLink }) {
  const { t } = useTranslation()
  const isExternal = props.link.href.startsWith('http')
  const label = t(props.link.text)

  if (isExternal) {
    return (
      <a
        href={props.link.href}
        target='_blank'
        rel='noopener noreferrer'
        className={FOOTER_LINK_CLASS}
      >
        {label}
      </a>
    )
  }

  return (
    <Link to={props.link.href} className={FOOTER_LINK_CLASS}>
      {label}
    </Link>
  )
}

// Renders User Agreement / Privacy Policy links when either is configured in
// System Settings → Site.
function LegalLinks() {
  const { t } = useTranslation()
  const { status } = useStatus()
  const items: { key: string; label: string; href: string }[] = []
  if (status?.user_agreement_enabled) {
    items.push({
      key: 'user-agreement',
      label: t('User Agreement'),
      href: '/user-agreement',
    })
  }
  if (status?.privacy_policy_enabled) {
    items.push({
      key: 'privacy-policy',
      label: t('Privacy Policy'),
      href: '/privacy-policy',
    })
  }
  if (items.length === 0) {
    return null
  }
  return (
    <div className='text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-1 text-xs'>
      {items.map((item, index) => (
        <Fragment key={item.key}>
          {index > 0 && (
            <span aria-hidden='true' className='text-border select-none'>
              ·
            </span>
          )}
          <Link
            to={item.href}
            className='hover:text-foreground transition-colors duration-150'
          >
            {item.label}
          </Link>
        </Fragment>
      ))}
    </div>
  )
}

const CURRENT_YEAR = new Date().getFullYear()

export function Footer(props: FooterProps) {
  const { t } = useTranslation()
  const { status } = useStatus()
  const {
    systemName,
    logo: systemLogo,
    footerHtml,
    demoSiteEnabled,
  } = useSystemConfig()

  const displayLogo = systemLogo || props.logo || '/logo.png'
  const displayName = systemName || props.name || '乾元'
  const showColumns = Boolean(props.columns?.length || demoSiteEnabled)
  const hasLegalLinks = Boolean(
    status?.user_agreement_enabled || status?.privacy_policy_enabled
  )

  const fallbackColumns = useMemo<FooterColumnProps[]>(
    () => [
      {
        title: t('footer.columns.about.title'),
        links: [
          {
            text: t('footer.columns.about.links.aboutProject'),
            href: 'https://docs.newapi.pro/wiki/project-introduction/',
          },
          {
            text: t('footer.columns.about.links.contact'),
            href: 'https://docs.newapi.pro/support/community-interaction/',
          },
          {
            text: t('footer.columns.about.links.features'),
            href: 'https://docs.newapi.pro/wiki/features-introduction/',
          },
        ],
      },
      {
        title: t('footer.columns.docs.title'),
        links: [
          {
            text: t('footer.columns.docs.links.quickStart'),
            href: 'https://docs.newapi.pro/getting-started/',
          },
          {
            text: t('footer.columns.docs.links.installation'),
            href: 'https://docs.newapi.pro/installation/',
          },
          {
            text: t('footer.columns.docs.links.apiDocs'),
            href: 'https://docs.newapi.pro/api/',
          },
        ],
      },
      {
        title: t('footer.columns.related.title'),
        links: [
          {
            text: t('footer.columns.related.links.oneApi'),
            href: 'https://github.com/songquanpeng/one-api',
          },
          {
            text: t('footer.columns.related.links.midjourney'),
            href: 'https://github.com/novicezk/midjourney-proxy',
          },
          {
            text: t('footer.columns.related.links.newApiKeyTool'),
            href: 'https://github.com/Calcium-Ion/new-api-key-tool',
          },
        ],
      },
    ],
    [t]
  )

  const displayColumns = props.columns ?? fallbackColumns

  if (footerHtml) {
    return (
      <footer
        className={cn(
          'border-border/60 relative z-10 border-t',
          props.className
        )}
      >
        <div className='mx-auto flex w-full max-w-[1220px] flex-col gap-3 px-6 py-6 sm:flex-row sm:items-center sm:justify-between'>
          <HtmlContent
            variant='embedded'
            content={footerHtml}
            className='custom-footer text-muted-foreground min-w-0 text-sm'
          />
          {hasLegalLinks && <LegalLinks />}
        </div>
      </footer>
    )
  }

  if (!showColumns) {
    return (
      <footer
        className={cn(
          'border-border/60 relative z-10 border-t',
          props.className
        )}
      >
        <div className='mx-auto flex w-full max-w-[1220px] flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:py-10'>
          <div className='min-w-0'>
            <Link to='/' className='inline-flex items-center gap-2.5'>
              <img
                src={displayLogo}
                alt={displayName}
                className='size-7 rounded-lg object-contain'
              />
              <span className='text-foreground text-sm font-semibold'>
                {displayName}
              </span>
            </Link>
            <p className='text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed'>
              {t('Powerful API Management Platform')}
            </p>
          </div>

          <div className='flex shrink-0 flex-col gap-2 md:items-end md:text-right'>
            {hasLegalLinks && <LegalLinks />}
            <p className='text-muted-foreground text-xs tabular-nums'>
              &copy; {CURRENT_YEAR} {displayName}.{' '}
              {props.copyright ?? t('footer.defaultCopyright')}
            </p>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer
      className={cn('border-border/60 relative z-10 border-t', props.className)}
    >
      <div className='mx-auto w-full max-w-[1220px] px-6 py-12 md:py-16'>
        <div className='flex flex-col justify-between gap-8 md:flex-row md:gap-16'>
          {/* Brand column */}
          <div className='shrink-0'>
            <Link to='/' className='inline-flex items-center gap-2.5'>
              <img
                src={displayLogo}
                alt={displayName}
                className='size-7 rounded-lg object-contain'
              />
              <span className='text-foreground text-sm font-semibold'>
                {displayName}
              </span>
            </Link>
            <p className='text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed'>
              {t('Powerful API Management Platform')}
            </p>
          </div>

          <nav
            aria-label={t('Footer')}
            className='grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-12 lg:gap-16'
          >
            {displayColumns.map((column) => (
              <div key={column.title}>
                <p className='text-foreground mb-3 text-xs font-medium'>
                  {t(column.title)}
                </p>
                <ul className='space-y-2'>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <FooterLinkItem link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar: copyright on the left, optional legal links on the right */}
        <div className='border-border/60 mt-10 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between'>
          <p className='text-muted-foreground text-xs tabular-nums'>
            &copy; {CURRENT_YEAR} {displayName}.{' '}
            {props.copyright ?? t('footer.defaultCopyright')}
          </p>
          {hasLegalLinks && <LegalLinks />}
        </div>
      </div>
    </footer>
  )
}
