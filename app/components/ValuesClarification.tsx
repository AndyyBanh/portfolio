import React from 'react'
import ArtifactCaption from './ArtifactCaption'
import { CodeComment } from './SectionParts'
import { artifacts } from '../data/artifacts'
import { valuesSummary } from '../data/discoverMyself'

const ValuesClarification = () => (
  <article className='w-full max-w-2xl mx-auto'>
    <header className='flex flex-col gap-3 border-b pb-6 mb-8'>
      <CodeComment className='text-xs font-medium uppercase tracking-wide'>
        Discover Myself · Values clarification
      </CodeComment>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>What I value</h1>
    </header>

    <div className='flex flex-col gap-5'>
      <p className='text-base sm:text-lg leading-relaxed'>{valuesSummary}</p>

      <ArtifactCaption {...artifacts.values} className='mt-4' />
    </div>
  </article>
)

export default ValuesClarification
