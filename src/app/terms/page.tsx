import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import { socialMetadata } from '../social-metadata'

const title = 'Condiciones del Servicio | DevurWeb'
const description = 'Condiciones de uso de las integraciones y servicios de DevurWeb.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/terms' },
  ...socialMetadata(title, description, '/terms')
}

export default function TermsPage() {
  return (
    <LegalPage title="Condiciones del Servicio — DevurWeb">
      <p>
        Al utilizar las integraciones y servicios asociados a <strong>DevurWeb</strong> (
        <a href="https://devurweb.com.ar">https://devurweb.com.ar</a>), aceptas las siguientes condiciones:
      </p>
      <ol>
        <li>
          <strong>Uso autorizado:</strong> El servicio está destinado exclusivamente a la automatización de
          procesos y flujos de trabajo autorizados por el titular de las credenciales conectadas.
        </li>
        <li>
          <strong>Responsabilidad de la cuenta:</strong> El usuario es responsable de mantener la
          confidencialidad de sus credenciales y de los flujos de trabajo configurados mediante la plataforma.
        </li>
        <li>
          <strong>Disponibilidad:</strong> El servicio se proporciona &quot;tal cual&quot;, destinado a uso
          interno y operativo, pudiendo actualizarse o modificarse sin previo aviso.
        </li>
        <li>
          <strong>Contacto:</strong> Para cualquier consulta relacionada con estas condiciones, puedes
          contactarnos a través de <a href="https://devurweb.com.ar">https://devurweb.com.ar</a>.
        </li>
      </ol>
    </LegalPage>
  )
}
