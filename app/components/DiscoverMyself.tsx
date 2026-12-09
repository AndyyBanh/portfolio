import React from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Card, CardTitle } from '@/components/ui/card'
import { HoverFocusGroup, HoverFocusItem } from '@/components/ui/hover-focus'
import { CodeComment } from './SectionParts'
import { discoverIntro, discoverPortfolios } from '../data/discoverMyself'
import type { DiscoverItem } from '@/types'

const rowClass = 'flex flex-col gap-0.5 rounded-md px-2 py-1.5 text-sm'

function ItemRow({ item }: { item: DiscoverItem }) {
  const label = (
    <span>
      <span className='font-semibold'>{item.kind}:</span>{' '}
      <span className='text-muted-foreground'>{item.title}</span>
    </span>
  )

  if (!item.href) {
    return (
      <div className={`${rowClass} opacity-60`}>
        {label}
        <span className='text-xs italic text-syn-comment'>Coming soon</span>
      </div>
    )
  }

  return (
    <Link href={item.href} className={`${rowClass} group hover:bg-line hover:text-syn-function transition-colors`}>
      <span className='flex items-start justify-between gap-3'>
        {label}
        <ArrowUpRight
          aria-hidden
          className='mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-syn-function'
        />
      </span>
      {item.note && <span className='text-xs text-syn-string'>{item.note}</span>}
    </Link>
  )
}

const DiscoverMyself = () => (
  <div className='w-full max-w-5xl mx-auto'>
    <header className='flex flex-col gap-3 border-b pb-6 mb-10 max-w-3xl mx-auto'>
      <CodeComment className='text-xs font-medium uppercase tracking-wide'>Goal · Discover Myself</CodeComment>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Discover Myself</h1>
      <p className='text-base sm:text-lg leading-relaxed text-muted-foreground'>{discoverIntro}</p>
    </header>

    <HoverFocusGroup asChild>
      <ul className='grid gap-4 sm:grid-cols-2'>
        {discoverPortfolios.map((portfolio) => (
          <li key={portfolio.title} className='flex'>
            <HoverFocusItem asChild>
              <Card className='w-full gap-3 p-5 hover:border-syn-function/60'>
                <CardTitle className='text-base'>{portfolio.title}</CardTitle>
                <p className='text-sm leading-relaxed text-muted-foreground'>{portfolio.intro}</p>
                <ul className='-mx-2 flex flex-col'>
                  {portfolio.items.map((item) => (
                    <li key={`${item.kind}-${item.title}`}>
                      <ItemRow item={item} />
                    </li>
                  ))}
                </ul>
              </Card>
            </HoverFocusItem>
          </li>
        ))}
      </ul>
    </HoverFocusGroup>
  </div>
)

export default DiscoverMyself
