import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import styles from '@/components/portfolio/Portfolio.module.css'

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.portfolio}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href="/">
            <Image src="/logo-jonathan.png" className={styles.brandMark} alt="" width={128} height={128} priority />
            <span className={styles.legalBrand}>DevurWeb</span>
          </Link>
          <Link className={styles.textLink} href="/"><span aria-hidden="true">←</span> Volver al inicio</Link>
        </div>
      </header>

      <main className={`${styles.container} ${styles.legal}`}>
        <h1>{title}</h1>
        <p className={styles.legalDate}>Última actualización: 29 de diciembre de 2026</p>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.legalFooter}>
            <span>© 2026 DevurWeb · Jonathan Urquiza</span>
            <nav className={styles.legalLinks} aria-label="Información legal">
              <Link href="/privacy">Política de Privacidad</Link>
              <Link href="/terms">Condiciones del Servicio</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
