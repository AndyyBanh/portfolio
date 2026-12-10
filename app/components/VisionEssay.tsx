import React from 'react'
import ArtifactCaption from './ArtifactCaption'
import { CodeComment } from './SectionParts'
import { artifacts } from '../data/artifacts'

const paragraphs = [
  "I want to be the engineer behind the software people never notice fails. Think of healthcare professionals pulling up patient records, governments accessing confidential information, or a user scrolling through social media. Every day, millions of people depend on the data these systems serve. I want to be the engineer who enables these systems to handle such vast amounts of data and support substantial numbers of users. I focus on scalable solutions, sometimes by adopting proven ones and other times by innovating new ones. My vision is to build systems that are reliable under load, scalable, and maintainable, allowing any engineer to contribute and keeping product owners and stakeholders satisfied.",
  "The future I envision is a place where software is dependable by design. This looks like effective architecture that can handle elastic demand, scaling as needed to support millions of users. Inside organizations, it looks like the cohesion between developers, product owners, and stakeholders. Everyone knows their role and contributes, so decisions are thought through, and everyone is on the same wavelength. It also means improving quality of work, preventing catchable mistakes, and building a strong culture where knowledge is passed down and continuously improved. For stakeholders, this means consistent, reliable, and trustworthy systems. For team members and organizations, it means codebases the next engineer can inherit effortlessly. As a result, society gets a continuous loop where services stay up when people need them most.",
  "Socially, this means healthcare institutions, governments, and consumer platforms get reliable and secure services that protect user data. Environmentally, efficient architecture that uses less compute and energy adds up at scale and conserves environmental resources. Harrison et al. (2021) describe the best organizations as those where “existing operations are overhauled to make them more sustainable”. Economically, software powers nearly every industry, and outages are costly, as in November 2026, a major outage disrupted many companies, and “the outage could cost $7 billion in lost productivity” (Stelter et al., 2026). The future I seek follows the principle “Hope for the best, plan for the worst,” aiming to mitigate and in theory prevent such disasters.",
  "My vision is built from the sum of my experiences. I’m a hands-on, visual learner who values products I can see at the end of the day. My passion for distributed systems began with project work, building an API gateway project from scratch with a microservice architecture and Kafka for asynchronous communication. The process was intellectually stimulating, and it taught me emotional self-awareness. When I ran into “unknown unknowns,” I learned to recognize my frustration and seek help, since it usually came down to gaps in my knowledge. My co-op experience has filled those gaps and paved new paths. Working on many different products exposed me to a variety of architectures and design decisions I had not made myself, and learning the why behind these decisions has built my organizational awareness. One example is migrating Azure Service Bus message processing from an Azure Logic App to an Azure Function, which cut costs, improved performance, and gave us more control. That is the dependable, efficient foundation I want to keep building, and as my career grows, I expect my views on how to build it to grow too.",
]

const references = [
  {
    authors: 'Stelter, B., Whiteman, H., Maruf, R., & Isidore, C. (2026, November 13).',
    title: 'Massive Microsoft outage disrupts businesses, schools and governments around the world',
    publisher: 'CNN.',
    url: 'https://us.cnn.com/2026/11/12/tech/microsoft-outage-cripples-office-workers-nationwide',
  },
  {
    authors: 'Harrison, K. B., Meneer, E., & Zhu, B. (2021, September 2).',
    title: 'ESG 2.0: The next generation of leadership',
    publisher: 'Harvard Law School Forum on Corporate Governance.',
    url: 'https://corpgov.law.harvard.edu/2021/09/02/esg-2-0-the-next-generation-of-leadership/',
  },
]

const [lede, ...body] = paragraphs

const VisionEssay = () => {
  return (
    <article className='w-full max-w-2xl mx-auto'>
      <header className='flex flex-col gap-3 border-b pb-6 mb-8'>
        <CodeComment className='text-xs font-medium uppercase tracking-wide'>
          Vision as an engineer · Reflective essay
        </CodeComment>
        <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>Dependable by design</h1>
        <p className='text-sm text-muted-foreground'>Andy Banh · ~3 min read</p>
      </header>

      <div className='flex flex-col gap-5 text-sm sm:text-base leading-relaxed'>
        <p className='text-base sm:text-lg leading-relaxed'>{lede}</p>

        {body.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}

        <section aria-labelledby='vision-references' className='flex flex-col gap-3 border-t pt-6 mt-4'>
          <h2 id='vision-references' className='text-xs font-medium uppercase tracking-wide text-muted-foreground'>
            References
          </h2>
          <ul className='flex flex-col gap-3 text-xs sm:text-sm leading-relaxed text-muted-foreground'>
            {references.map(({ authors, title, publisher, url }) => (
              <li key={url} className='break-words'>
                {authors} <em>{title}</em>. {publisher}{' '}
                <a
                  href={url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='underline underline-offset-2 hover:text-syn-function'
                >
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <ArtifactCaption {...artifacts.vision} className='mt-4' />
      </div>
    </article>
  )
}

export default VisionEssay
