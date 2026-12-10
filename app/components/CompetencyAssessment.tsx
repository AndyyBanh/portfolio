import React from 'react'
import ArtifactCaption from './ArtifactCaption'
import { CodeComment } from './SectionParts'
import { artifacts } from '../data/artifacts'
import { competencyReflection } from '../data/discoverMyself'

const CompetencyAssessment = () => (
  <article className='w-full max-w-2xl mx-auto'>
    <header className='flex flex-col gap-3 border-b pb-6 mb-8'>
      <CodeComment className='text-xs font-medium uppercase tracking-wide'>
        Discover Myself · Competency self-assessment
      </CodeComment>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Where I want to grow</h1>
    </header>

    <div className='flex flex-col gap-5'>
      <p className='text-base sm:text-lg leading-relaxed'>{competencyReflection}</p>

      <ArtifactCaption {...artifacts.competencyAssessment} className='mt-4' />
    </div>
  </article>
)

export default CompetencyAssessment
