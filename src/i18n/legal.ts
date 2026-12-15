import { site } from '../site';
import type { Lang } from './routes';

type Section = { h: string; p: string[] };
type Doc = { title: string; updated: string; sections: Section[] };

const addr = `${site.street}, ${site.postalCode} ${site.city} (${site.province})`;

export function legalDocs(lang: Lang): Record<'legal' | 'privacy' | 'cookies', Doc> {
  const nif = site.nif ? (lang === 'ca' ? `NIF: ${site.nif}.` : `NIF: ${site.nif}.`) : '';
  if (lang === 'ca') {
    return {
      legal: {
        title: 'Avís legal',
        updated: 'Darrera actualització: desembre de 2026',
        sections: [
          {
            h: 'Dades identificatives',
            p: [
              `En compliment de la Llei 34/2002, de serveis de la societat de la informació i de comerç electrònic (LSSI-CE), s’informa que el titular d’aquest lloc web (${site.url.replace('https://', '')}) és ${site.owner}, logopeda col·legiada núm. ${site.collegiate} pel Col·legi de Logopedes de Catalunya. ${nif}`,
              `Adreça: ${addr}. Telèfon: ${site.phoneDisplay}. Correu electrònic: ${site.email}.`,
            ],
          },
          {
            h: 'Objecte i condicions d’ús',
            p: [
              'Aquest lloc web té com a finalitat informar sobre els serveis de logopèdia que ofereix la titular i facilitar-ne el contacte. L’accés i la navegació impliquen l’acceptació d’aquestes condicions. La persona usuària es compromet a fer-ne un ús adequat, d’acord amb la llei, la bona fe i l’ordre públic.',
              'La informació d’aquest web és de caràcter general i divulgatiu i no substitueix en cap cas una valoració professional individualitzada.',
            ],
          },
          {
            h: 'Propietat intel·lectual i industrial',
            p: [
              'Els continguts d’aquest web (textos, fotografies, dissenys, logotips i codi) són propietat de la titular o de tercers que n’han autoritzat l’ús. Queda prohibida la reproducció, distribució, comunicació pública o transformació, total o parcial, sense autorització prèvia i per escrit, excepte en els casos que permeti la llei.',
            ],
          },
          {
            h: 'Responsabilitat',
            p: [
              'La titular vetlla perquè la informació sigui correcta i actualitzada, però no garanteix l’absència d’errors i es reserva el dret de modificar els continguts sense avís previ. No es fa responsable del contingut dels llocs web de tercers enllaçats des d’aquesta pàgina.',
            ],
          },
          {
            h: 'Legislació aplicable i jurisdicció',
            p: [
              'Aquest avís legal es regeix per la legislació espanyola. Per a qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals que corresponguin d’acord amb la normativa vigent.',
            ],
          },
        ],
      },
      privacy: {
        title: 'Política de privacitat',
        updated: 'Darrera actualització: desembre de 2026',
        sections: [
          {
            h: 'Responsable del tractament',
            p: [
              `${site.owner}, logopeda col·legiada núm. ${site.collegiate}. ${nif} Adreça: ${addr}. Correu electrònic: ${site.email}. Telèfon: ${site.phoneDisplay}.`,
              'Tracto les dades personals d’acord amb el Reglament (UE) 2016/679 general de protecció de dades (RGPD) i la Llei orgànica 3/2018 de protecció de dades personals i garantia dels drets digitals (LOPDGDD).',
            ],
          },
          {
            h: 'Quines dades recullo',
            p: [
              'Les que em facilites a través del formulari de contacte, per correu electrònic o per telèfon: nom, telèfon, correu electrònic, motiu de la consulta i el missatge que hi escriguis. Et demano que no hi incloguis dades de salut detallades; ja en parlarem a la primera visita.',
            ],
          },
          {
            h: 'Finalitats i base legal',
            p: [
              'Respondre les teves consultes i sol·licituds d’informació (base legal: el teu consentiment, que pots retirar quan vulguis).',
              'Gestionar les visites i la prestació dels serveis de logopèdia (base legal: la relació contractual o precontractual).',
              'Complir les obligacions legals, administratives i fiscals que corresponguin (base legal: obligació legal).',
            ],
          },
          {
            h: 'Menors d’edat',
            p: [
              'Si la consulta és per a un infant, les dades les ha de facilitar el pare, la mare o el tutor legal, que n’és responsable.',
            ],
          },
          {
            h: 'Conservació',
            p: [
              'Les dades es conserven el temps necessari per atendre la consulta o prestar el servei i, després, durant els terminis que estableixi la llei.',
            ],
          },
          {
            h: 'Destinataris',
            p: [
              'No cedeixo les teves dades a tercers, excepte per obligació legal. Per fer funcionar aquest web faig servir proveïdors que actuen com a encarregats del tractament: l’allotjament web (Vercel Inc.) i el servei d’enviament del formulari (Web3Forms). Alguns d’aquests proveïdors poden estar fora de l’Espai Econòmic Europeu; en aquest cas, les transferències es fan amb les garanties adequades que preveu el RGPD.',
            ],
          },
          {
            h: 'Els teus drets',
            p: [
              `Pots exercir els drets d’accés, rectificació, supressió, oposició, limitació del tractament i portabilitat, i retirar el consentiment, escrivint a ${site.email}. Si consideres que no s’han respectat els teus drets, pots presentar una reclamació a l’Agència Espanyola de Protecció de Dades (www.aepd.es).`,
            ],
          },
          {
            h: 'Seguretat',
            p: ['Aplico les mesures tècniques i organitzatives adequades per protegir les teves dades.'],
          },
        ],
      },
      cookies: {
        title: 'Política de cookies',
        updated: 'Darrera actualització: desembre de 2026',
        sections: [
          {
            h: 'Què són les cookies',
            p: [
              'Les cookies són petits fitxers que un lloc web desa al teu navegador per recordar informació sobre la visita, com ara preferències o dades estadístiques.',
            ],
          },
          {
            h: 'Cookies que fa servir aquest web',
            p: [
              'Aquest web no instal·la cookies d’analítica, de publicitat ni de seguiment. Les tipografies i les imatges s’allotgen al mateix servidor, sense connexions a serveis de tercers en navegar.',
              'Si en el futur s’hi afegeix alguna eina que faci servir cookies no necessàries, s’actualitzarà aquesta política i es demanarà el teu consentiment abans d’instal·lar-les.',
            ],
          },
          {
            h: 'Com gestionar les cookies',
            p: [
              'Pots consultar, bloquejar o eliminar les cookies des de la configuració del teu navegador (Chrome, Safari, Firefox, Edge o Opera).',
            ],
          },
        ],
      },
    };
  }
  return {
    legal: {
      title: 'Aviso legal',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        {
          h: 'Datos identificativos',
          p: [
            `En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de que la titular de este sitio web (${site.url.replace('https://', '')}) es ${site.owner}, logopeda colegiada n.º ${site.collegiate} por el Col·legi de Logopedes de Catalunya. ${nif}`,
            `Dirección: ${addr}. Teléfono: ${site.phoneDisplay}. Correo electrónico: ${site.email}.`,
          ],
        },
        {
          h: 'Objeto y condiciones de uso',
          p: [
            'Este sitio web tiene como finalidad informar sobre los servicios de logopedia que ofrece la titular y facilitar el contacto. El acceso y la navegación implican la aceptación de estas condiciones. La persona usuaria se compromete a hacer un uso adecuado, de acuerdo con la ley, la buena fe y el orden público.',
            'La información de esta web es de carácter general y divulgativo y no sustituye en ningún caso una valoración profesional individualizada.',
          ],
        },
        {
          h: 'Propiedad intelectual e industrial',
          p: [
            'Los contenidos de esta web (textos, fotografías, diseños, logotipos y código) son propiedad de la titular o de terceros que han autorizado su uso. Queda prohibida su reproducción, distribución, comunicación pública o transformación, total o parcial, sin autorización previa y por escrito, salvo en los casos permitidos por la ley.',
          ],
        },
        {
          h: 'Responsabilidad',
          p: [
            'La titular vela por que la información sea correcta y esté actualizada, pero no garantiza la ausencia de errores y se reserva el derecho de modificar los contenidos sin previo aviso. No se hace responsable del contenido de los sitios web de terceros enlazados desde esta página.',
          ],
        },
        {
          h: 'Legislación aplicable y jurisdicción',
          p: [
            'Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan de acuerdo con la normativa vigente.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Política de privacidad',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        {
          h: 'Responsable del tratamiento',
          p: [
            `${site.owner}, logopeda colegiada n.º ${site.collegiate}. ${nif} Dirección: ${addr}. Correo electrónico: ${site.email}. Teléfono: ${site.phoneDisplay}.`,
            'Trato los datos personales de acuerdo con el Reglamento (UE) 2016/679 general de protección de datos (RGPD) y la Ley Orgánica 3/2018 de protección de datos personales y garantía de los derechos digitales (LOPDGDD).',
          ],
        },
        {
          h: 'Qué datos recojo',
          p: [
            'Los que me facilitas a través del formulario de contacto, por correo electrónico o por teléfono: nombre, teléfono, correo electrónico, motivo de la consulta y el mensaje que escribas. Te pido que no incluyas datos de salud detallados; ya hablaremos de ello en la primera visita.',
          ],
        },
        {
          h: 'Finalidades y base legal',
          p: [
            'Responder a tus consultas y solicitudes de información (base legal: tu consentimiento, que puedes retirar cuando quieras).',
            'Gestionar las visitas y la prestación de los servicios de logopedia (base legal: la relación contractual o precontractual).',
            'Cumplir las obligaciones legales, administrativas y fiscales que correspondan (base legal: obligación legal).',
          ],
        },
        {
          h: 'Menores de edad',
          p: ['Si la consulta es para un niño o niña, los datos debe facilitarlos el padre, la madre o el tutor legal, que es responsable de ellos.'],
        },
        {
          h: 'Conservación',
          p: ['Los datos se conservan el tiempo necesario para atender la consulta o prestar el servicio y, después, durante los plazos que establezca la ley.'],
        },
        {
          h: 'Destinatarios',
          p: [
            'No cedo tus datos a terceros, salvo por obligación legal. Para que esta web funcione utilizo proveedores que actúan como encargados del tratamiento: el alojamiento web (Vercel Inc.) y el servicio de envío del formulario (Web3Forms). Algunos de estos proveedores pueden estar fuera del Espacio Económico Europeo; en ese caso, las transferencias se realizan con las garantías adecuadas previstas en el RGPD.',
          ],
        },
        {
          h: 'Tus derechos',
          p: [
            `Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, y retirar el consentimiento, escribiendo a ${site.email}. Si consideras que no se han respetado tus derechos, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).`,
          ],
        },
        { h: 'Seguridad', p: ['Aplico las medidas técnicas y organizativas adecuadas para proteger tus datos.'] },
      ],
    },
    cookies: {
      title: 'Política de cookies',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        {
          h: 'Qué son las cookies',
          p: ['Las cookies son pequeños archivos que un sitio web guarda en tu navegador para recordar información sobre la visita, como preferencias o datos estadísticos.'],
        },
        {
          h: 'Cookies que utiliza esta web',
          p: [
            'Esta web no instala cookies de analítica, de publicidad ni de seguimiento. Las tipografías y las imágenes se alojan en el mismo servidor, sin conexiones a servicios de terceros al navegar.',
            'Si en el futuro se añade alguna herramienta que utilice cookies no necesarias, se actualizará esta política y se pedirá tu consentimiento antes de instalarlas.',
          ],
        },
        {
          h: 'Cómo gestionar las cookies',
          p: ['Puedes consultar, bloquear o eliminar las cookies desde la configuración de tu navegador (Chrome, Safari, Firefox, Edge u Opera).'],
        },
      ],
    },
  };
}
