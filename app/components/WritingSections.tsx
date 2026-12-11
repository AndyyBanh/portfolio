import React from 'react'
import Link from 'next/link'
import { CodeComment, CodeHeading } from './SectionParts'
import { writing } from '../data/writing'

const WritingSections = () => (
  <div className='w-full max-w-4xl mx-auto'>
    <div className='mb-10 flex flex-col items-center gap-2 text-center'>
      <CodeHeading title='Writing' className='text-3xl' />
      <CodeComment>My essays and reflections. Click one to read it.</CodeComment>
    </div>

    <ol className='mx-auto max-w-2xl flex flex-col gap-8 border-l pl-6'>
      {writing.map((item) => (
        <li key={item.slug} className='flex flex-col gap-1.5'>
          <Link
            href={`/writing/${item.slug}`}
            className='w-fit text-base sm:text-lg font-medium underline underline-offset-4 decoration-muted-foreground/50 outline-none transition-colors hover:text-syn-function hover:decoration-syn-function focus-visible:text-syn-function focus-visible:decoration-syn-function'
          >
            {item.title}
          </Link>
          <p className='text-sm leading-relaxed text-muted-foreground'>{item.description}</p>
          <p className='text-xs uppercase tracking-wide text-syn-comment'>{item.kind}</p>
        </li>
      ))}
    </ol>
  </div>
)

export default WritingSections
