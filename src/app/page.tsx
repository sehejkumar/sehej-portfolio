//Page.tsx
import Navbar from '@/components/nav/Navbar'
import Hero from '@/components/hero/Hero'
import Experience from '@/components/experience/Experience'
import Projects from '@/components/projects/Projects'
import Skills from '@/components/skills/Skills'
import Contact from '@/components/contact/Contact'

export default function Home(){
  return(
    <main className='min-h-screen'>
      <Navbar/>
      <Hero/>
      <Experience/>
      <Projects/>
      <Skills/>
      <Contact/>
    </main>
  )
}