import { useContext, useEffect, useState } from 'react';
import { ThemeContext } from './contexts/theme';
import Header from './components/Header/Header';
import About from './components/About/About';
import Education from './components/Education/Education';
import Certifications from './components/Certifications/Certifications';
import Projects from './components/Projects/Projects';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import VolunteerExperience from './components/VolunteerExperience/VolunteerExperience';
import DigitalIdentity from './components/DigitalIdentity/DigitalIdentity';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

const App = () => {
  const [{ themeName }] = useContext(ThemeContext)
  const [isIdentityPage, setIsIdentityPage] = useState(
    window.location.hash === '#/digital-identity'
  )

  useEffect(() => {
    const handleHashChange = () => {
      const onIdentityPage = window.location.hash === '#/digital-identity'
      setIsIdentityPage(onIdentityPage)
      if (onIdentityPage) window.scrollTo(0, 0)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (isIdentityPage) return
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView()
  }, [isIdentityPage])

  return (
    <div id='top' className={`${themeName} app`}>
      <Header/>

      <main>
        {isIdentityPage ? (
          <DigitalIdentity/>
        ) : (
          <>
            <About/>
            <Skills/>
            <Projects/>
            <Certifications/>
            <Education/>
            <Experience/>
            <VolunteerExperience/>
            <Contact/>
          </>
        )}
      </main>

      <ScrollToTop/>
      <Footer/>
    </div>
  )
}

export default App
