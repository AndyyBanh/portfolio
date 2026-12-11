import React, { Suspense } from 'react'
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import PageLink from './PageLink'
import GithubChart from './GithubChart'
import { Skeleton } from '@/components/ui/skeleton'

const socials = [
  { icon: Github, href: "https://github.com/AndyyBanh", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/andy-banh-a643a0278/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:andybanhab@gmail.com", label: "Email" },
]

const About = ({ pageHref }: { pageHref?: string }) => {
  return (
    <div className='w-full flex flex-col items-start gap-6 text-left'>
        <div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
          <h1 className='text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight'>
            hi i&apos;m <span className='text-syn-keyword'>andy</span>
            <span aria-hidden className='caret ml-1 font-normal text-syn-keyword'>▍</span>
          </h1>
          <span className='flex items-center gap-1 text-sm text-syn-string'>
            <MapPin size="1em" /> Toronto, Canada
          </span>
          {pageHref && <PageLink href={pageHref} label='Read my About Me essay' />}
        </div>

        <p className='max-w-3xl text-sm sm:text-[16px] leading-relaxed'>
          I&apos;m a third-year Computer Science student at <span className='text-syn-function'>York University</span>, expected to graduate in April 2029.
          I&apos;m currently a Software Developer Co-op at <span className='text-syn-function'>GoodLife Fitness</span>.
          I spend most of my time on backend and distributed systems, and I love building things and getting them shipped.
          I&apos;m looking for a Summer 2028 software engineering internship on a backend or distributed systems team.
          After I graduate, I want to work as a backend engineer building systems that a lot of people depend on.
        </p>

        <p className='max-w-3xl text-sm sm:text-[16px] leading-relaxed'>
          This ePortfolio is for recruiters and hiring managers. It shows my work, how I&apos;ve grown, and where I&apos;m headed.
        </p>

        <div className='flex items-center gap-6'>
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className='text-muted-foreground transition hover:scale-120 hover:text-foreground'
            >
              <Icon size={24} />
            </a>
          ))}
        </div>

        <Suspense fallback={<Skeleton className='w-full h-[161px]' />}>
          <GithubChart user="AndyyBanh" />
        </Suspense>
    </div>

  )
}

export default About
