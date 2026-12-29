import type { Metadata } from 'next'
import LegalPage from '@/components/legal/LegalPage'
import { socialMetadata } from '../social-metadata'

const title = 'Política de Privacidad | DevurWeb'
const description = 'Cómo DevurWeb accede, usa y protege los datos de tu cuenta de Google.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/privacy' },
  ...socialMetadata(title, description, '/privacy')
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de Privacidad — DevurWeb">
      <p>
        En <strong>DevurWeb</strong> (operado por Jonathan Urquiza, accesible en{' '}
        <a href="https://devurweb.com.ar">https://devurweb.com.ar</a>), respetamos tu privacidad y nos
        comprometemos a proteger los datos personales a los que accede nuestra aplicación de automatización.
      </p>

      <h2>1. Propósito de la aplicación</h2>
      <p>
        DevurWeb es una herramienta de integración y automatización de flujos de trabajo (basada en n8n)
        diseñada para conectar servicios propios y optimizar procesos operativos internos.
      </p>

      <h2>2. Datos de Google a los que accedemos</h2>
      <p>
        Cuando autorizas la conexión con tu cuenta de Google mediante OAuth 2.0, DevurWeb puede solicitar
        acceso únicamente a los permisos específicos necesarios para ejecutar los flujos configurados (como
        gestión de correos en Gmail, lectura/escritura de archivos en Google Drive o eventos en Google
        Calendar).
      </p>

      <h2>3. Uso, almacenamiento y compartición de datos</h2>
      <ul>
        <li>
          <strong>Uso exclusivo:</strong> Los datos obtenidos a través de las APIs de Google se utilizan única
          y exclusivamente para ejecutar las automatizaciones configuradas por el propio usuario.
        </li>
        <li>
          <strong>Sin transferencia a terceros:</strong> DevurWeb no vende, alquila ni comparte datos de
          usuarios de Google con terceros, plataformas publicitarias ni corredores de datos.
        </li>
        <li>
          <strong>Almacenamiento:</strong> Los tokens de autenticación se almacenan de forma cifrada en
          nuestra infraestructura privada. No retenemos copias innecesarias del contenido de tus archivos o
          correos fuera de la ejecución momentánea del flujo de trabajo.
        </li>
      </ul>

      <h2>4. Cumplimiento con las políticas de Google</h2>
      <p>
        El uso y la transferencia por parte de DevurWeb de la información recibida de las APIs de Google a
        cualquier otra aplicación cumplirán con la{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">
          <strong>Política de Datos de Usuario de los Servicios API de Google</strong> (Google API Services
          User Data Policy)
        </a>
        , incluidos los requisitos de Uso Limitado.
      </p>

      <h2>5. Revocación de acceso y contacto</h2>
      <p>
        Puedes revocar el acceso de DevurWeb a tu cuenta de Google en cualquier momento desde la configuración
        de seguridad de tu cuenta en:{' '}
        <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
          https://myaccount.google.com/permissions
        </a>
        .
      </p>
      <p>
        Si tienes consultas sobre esta política, puedes escribirnos a través del sitio web{' '}
        <a href="https://devurweb.com.ar">https://devurweb.com.ar</a> o al correo de contacto publicado en el
        portal.
      </p>
    </LegalPage>
  )
}
