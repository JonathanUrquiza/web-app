'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { content } from './content'
import styles from './Portfolio.module.css'

type Language = keyof typeof content
type Theme = 'dark' | 'light'

function Logo({ className, priority = false }: { className: string; priority?: boolean }) {
  return (
    <Image src="/logo-jonathan.png" className={className} alt="" width={128} height={128} priority={priority} />
  )
}

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>('es')
  const [theme, setTheme] = useState<Theme>('dark')
  const text = content[language]

  useEffect(() => {
    const storedLanguage = localStorage.getItem('duw-language')
    if (storedLanguage === 'es' || storedLanguage === 'en') setLanguage(storedLanguage)
    const storedTheme = document.documentElement.getAttribute('data-theme')
    setTheme(storedTheme === 'light' ? 'light' : 'dark')
    if (storedTheme === 'synthwave') document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    return () => { document.documentElement.lang = 'es' }
  }, [language])

  function toggleLanguage() {
    const next = language === 'es' ? 'en' : 'es'
    setLanguage(next)
    localStorage.setItem('duw-language', next)
  }

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('duw-theme', next)
  }

  return (
    <div className={styles.portfolio}>
      <a className={styles.skip} href="#contenido">{text.skip}</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#inicio" aria-label={language === 'es' ? 'Jonathan Urquiza, inicio' : 'Jonathan Urquiza, home'}>
            <Logo className={styles.brandMark} priority />
            <span className={styles.brandName}>JONATHAN<br />URQUIZA</span>
          </a>
          <nav className={styles.nav} aria-label={language === 'es' ? 'Navegación principal' : 'Main navigation'}>
            <a href="#perfil">{text.nav[0]}</a>
            <a href="#experiencia">{text.nav[1]}</a>
            <a href="#proyectos">{text.nav[2]}</a>
            <a href="#formacion">{text.nav[3]}</a>
          </nav>
          <div className={styles.controls}>
            <button type="button" className={styles.languageButton} onClick={toggleLanguage} aria-label={text.language}>
              {language === 'es' ? 'EN' : 'ES'} <span aria-hidden="true">↗</span>
            </button>
            <button type="button" className={styles.themeButton} onClick={toggleTheme} aria-label={theme === 'dark' ? text.themeLight : text.themeDark} title={theme === 'dark' ? text.themeLight : text.themeDark}>
              <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="contenido">
        <section id="inicio" className={`${styles.container} ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.statusDot} /> {text.eyebrow}</p>
            <h1>{text.heroTitle}<br /><span>{text.heroAccent}</span></h1>
            <p className={styles.heroText}>{text.heroText}</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#experiencia">{text.viewExperience} <span aria-hidden="true">↗</span></a>
              <a className={styles.textLink} href="#perfil">{text.viewProfile} <span aria-hidden="true">↓</span></a>
            </div>
            <p className={styles.location}><span aria-hidden="true">⌁</span> {text.location}</p>
          </div>
          <div className={styles.heroCard}>
            <div className={styles.cardTop}><span>{text.focusLabel}</span><span aria-hidden="true">✳</span></div>
            <div className={styles.orbit} aria-hidden="true"><div className={styles.orbitInner}><Logo className={styles.heroMark} /></div></div>
            <h2>{text.focusTitle}</h2>
            <p>{text.focusText}</p>
            <div className={styles.tags}>{text.focusItems.map(item => <span key={item}>{item}</span>)}</div>
          </div>
        </section>

        <section id="perfil" className={`${styles.container} ${styles.section} ${styles.about}`}>
          <div>
            <p className={styles.sectionLabel}>{text.aboutLabel}</p>
            <h2>{text.aboutTitle}</h2>
          </div>
          <div>
            <p className={styles.aboutText}>{text.aboutText}</p>
            <h3 className={styles.skillsHeading}>{text.skillsTitle}</h3>
            <div className={styles.skillList}>
              {text.skillGroups.map(group => <div key={group.title}><h4>{group.title}</h4><p>{group.items}</p></div>)}
            </div>
          </div>
        </section>

        <section id="experiencia" className={styles.experienceSection}>
          <div className={`${styles.container} ${styles.section}`}>
            <div className={styles.sectionHeading}>
              <div><p className={styles.sectionLabel}>{text.experienceLabel}</p><h2>{text.experienceTitle}</h2></div>
              <p>{text.experienceIntro}</p>
            </div>
            <div className={styles.jobs}>
              {text.jobs.map((job, index) => (
                <article className={styles.job} key={job.company}>
                  <div className={styles.jobNumber}>0{index + 1} <span aria-hidden="true">↗</span></div>
                  <div className={styles.jobMain}>
                    <p className={styles.company}>{job.company}</p>
                    <h3>{job.role}</h3>
                    {'intro' in job && job.intro.map(paragraph => <p className={styles.jobIntro} key={paragraph}>{paragraph}</p>)}
                    {'responsibilities' in job ? (
                      <>
                        <h4 className={styles.jobDetailsTitle}>{job.responsibilitiesTitle}</h4>
                        <ul className={styles.jobDetails}>
                          {job.responsibilities.map(item => (
                            <li key={item.title}><strong>{item.title}:</strong> {item.description}</li>
                          ))}
                        </ul>
                        <p className={styles.jobClosing}>{job.closing}</p>
                      </>
                    ) : (
                      <ul>{job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
                    )}
                  </div>
                  <p className={styles.date}>{job.date}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="proyectos" className={`${styles.container} ${styles.section}`}>
          <div className={styles.sectionHeading}>
            <div><p className={styles.sectionLabel}>{text.projectsLabel}</p><h2>{text.projectsTitle}</h2></div>
            <p>{text.projectsIntro}</p>
          </div>
          <div className={styles.projectsGrid}>
            {text.projects.map(project => (
              <article className={styles.projectCard} key={project.title}>
                <p className={styles.sectionLabel}>{project.status}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className={styles.projectTech}>{project.technologies}</p>
              </article>
            ))}
          </div>
          <div className={styles.infrastructure}>
            <h3>{text.infrastructureTitle}</h3>
            <p>{text.infrastructureText}</p>
          </div>
        </section>

        <section id="formacion" className={`${styles.container} ${styles.section}`}>
          <div className={styles.sectionHeading}><div><p className={styles.sectionLabel}>{text.educationLabel}</p><h2>{text.educationTitle}</h2></div></div>
          <div className={styles.educationGrid}>
            <article className={styles.degreeCard}>
              <p className={styles.sectionLabel}>{text.degreeLabel}</p>
              <span className={styles.degreeIcon} aria-hidden="true">✳</span>
              <h3>{text.degree}</h3>
              <p>{text.school}</p><span className={styles.degreeDate}>2023 — 2025</span>
            </article>
            <div className={styles.courseCard}>
              <h3>{text.certifications}</h3>
              <ul>{text.courses.map(course => <li key={course}><span aria-hidden="true">↗</span>{course}</li>)}</ul>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerTop}>
            <div><p className={styles.sectionLabel}>JONATHAN URQUIZA</p><h2>{text.closing}</h2><p>{text.closingText}</p></div>
            <div className={styles.socials}>
              <a href="https://www.linkedin.com/in/jonathan-urquiza/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
              <a href="https://github.com/JonathanUrquiza" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© 2026 DevurWeb · Jonathan Urquiza</span>
            <nav className={styles.legalLinks} aria-label={language === 'es' ? 'Información legal' : 'Legal information'}>
              <a href="/privacy">{text.privacy}</a>
              <a href="/terms">{text.terms}</a>
            </nav>
            <div><span>{text.otherPages}: </span><a href="/devweb">{text.examples}</a><a href="/promociones">{text.promotions}</a></div>
          </div>
        </div>
      </footer>
    </div>
  )
}
