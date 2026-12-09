import React from 'react'
import ArtifactCaption from './ArtifactCaption'
import { CodeComment } from './SectionParts'
import { artifacts } from '../data/artifacts'
import { competencyReflection, competencySummary } from '../data/discoverMyself'

const CompetencyAssessment = () => (
  <article className='w-full max-w-2xl mx-auto'>
    <header className='flex flex-col gap-3 border-b pb-6 mb-8'>
      <CodeComment className='text-xs font-medium uppercase tracking-wide'>
        Discover Myself · Competency self-assessment
      </CodeComment>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Where I want to grow</h1>
    </header>

    <div className='flex flex-col gap-5'>
      <p className='text-base sm:text-lg leading-relaxed'>{competencySummary}</p>

      <section aria-labelledby='competency-reflection-heading' className='flex flex-col gap-2 border-t pt-6'>
        <h2 id='competency-reflection-heading' className='text-xs font-medium uppercase tracking-wide text-muted-foreground'>
          Reflection
        </h2>
        <p className='text-sm sm:text-base leading-relaxed'>{competencyReflection}</p>
      </section>

      <ArtifactCaption {...artifacts.competencyAssessment} className='mt-4' />
    </div>
  </article>
)

export default CompetencyAssessment
