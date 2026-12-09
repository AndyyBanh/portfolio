import React from 'react'
import Link from 'next/link'
import ArtifactCaption from './ArtifactCaption'
import { CodeComment } from './SectionParts'
import { artifacts } from '../data/artifacts'
import { eqReflection, eqSummary } from '../data/discoverMyself'

const EQReflection = () => (
  <article className='w-full max-w-2xl mx-auto'>
    <header className='flex flex-col gap-3 border-b pb-6 mb-8'>
      <CodeComment className='text-xs font-medium uppercase tracking-wide'>
        Discover Myself · EQ reflection
      </CodeComment>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Emotional self-awareness</h1>
    </header>

    <div className='flex flex-col gap-5'>
      <p className='text-base sm:text-lg leading-relaxed'>{eqSummary}</p>

      <section aria-labelledby='eq-reflection-heading' className='flex flex-col gap-2 border-t pt-6'>
        <h2 id='eq-reflection-heading' className='text-xs font-medium uppercase tracking-wide text-muted-foreground'>
          Reflection
        </h2>
        <p className='text-sm sm:text-base leading-relaxed'>{eqReflection}</p>
      </section>

      <p className='text-sm text-muted-foreground'>
        The goal I set from this:{' '}
        <Link
          href='/goals#roadmap'
          className='font-medium text-foreground underline underline-offset-2 hover:text-syn-function'
        >
          Escalate blockers sooner
        </Link>
      </p>

      <ArtifactCaption {...artifacts.eq} className='mt-4' />
    </div>
  </article>
)

export default EQReflection
