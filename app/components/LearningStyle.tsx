import React from 'react'
import ArtifactCaption from './ArtifactCaption'
import { CodeComment } from './SectionParts'
import { artifacts } from '../data/artifacts'
import { learningReflection, learningSummary } from '../data/discoverMyself'

const LearningStyle = () => (
  <article className='w-full max-w-2xl mx-auto'>
    <header className='flex flex-col gap-3 border-b pb-6 mb-8'>
      <CodeComment className='text-xs font-medium uppercase tracking-wide'>
        Discover Myself · Learning style
      </CodeComment>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Hands-on, visual learner</h1>
    </header>

    <div className='flex flex-col gap-5'>
      <p className='text-base sm:text-lg leading-relaxed'>{learningSummary}</p>

      <section aria-labelledby='learning-reflection-heading' className='flex flex-col gap-2 border-t pt-6'>
        <h2 id='learning-reflection-heading' className='text-xs font-medium uppercase tracking-wide text-muted-foreground'>
          Reflection
        </h2>
        <p className='text-sm sm:text-base leading-relaxed'>{learningReflection}</p>
      </section>

      <ArtifactCaption {...artifacts.learningStyle} className='mt-4' />
    </div>
  </article>
)

export default LearningStyle
