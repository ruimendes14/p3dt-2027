import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'
import { event } from '../../config/event'
import { secondaryNav } from '../../config/navigation'
import { institutionalLinks } from '../../config/partners'
import { assets } from '../../config/assets'

export function Footer() {
  return (
    <footer className="relative bg-petrol text-cream" aria-labelledby="rodape-titulo">
      <img
        src={assets.illustration.bosqueFaixa.src}
        srcSet={assets.illustration.bosqueFaixa.srcSet}
        sizes="100vw"
        width={assets.illustration.bosqueFaixa.width}
        height={assets.illustration.bosqueFaixa.height}
        alt=""
        loading="lazy"
        decoding="async"
        className="block h-20 w-full object-cover object-[50%_20%] sm:h-28 md:h-36"
      />
      <div className="container-p3 grid gap-10 py-12 md:grid-cols-3 lg:grid-cols-12 lg:[&>*]:min-w-min">
        <div className="md:col-span-3 lg:col-span-5">
          <h2 id="rodape-titulo" className="sr-only">
            Rodapé
          </h2>
          <img src={assets.logos.p3dt} alt="P3DT" width={314} height={136} className="h-12 w-auto invert-[.92] sepia-[.2]" loading="lazy" />
          <p className="mt-6 text-2xl font-extrabold leading-tight tracking-tight text-cream">
            {event.theme.line1}
            <br />
            {event.theme.line2}
          </p>
          <p className="eyebrow eyebrow-light mt-4">
            {event.editionLabel} das {event.name}
          </p>
          <p className="mt-1 text-sm text-cream/75">{event.fullName}</p>
          <dl className="mt-6 grid grid-cols-1 gap-x-4 text-sm min-[22em]:grid-cols-[auto_1fr] min-[22em]:gap-y-1">
            <dt className="text-cream/80">Datas</dt>
            <dd>{event.dates.label}</dd>
            <dt className="mt-2 text-cream/80 min-[22em]:mt-0">Saída de campo</dt>
            <dd>{event.dates.fieldTrip.label}</dd>
            <dt className="mt-2 text-cream/80 min-[22em]:mt-0">Local</dt>
            <dd>
              {event.venue}, {event.city}
            </dd>
          </dl>
        </div>

        <nav aria-label="Navegação secundária" className="lg:col-span-2">
          <p className="eyebrow eyebrow-light mb-4">Navegação</p>
          <ul className="space-y-2 text-sm max-lg:space-y-0 pointer-coarse:space-y-0">
            {secondaryNav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="inline-flex items-center hover:text-ochre max-lg:min-h-11 pointer-coarse:min-h-11">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow eyebrow-light mb-4">Instituições</p>
          <ul className="space-y-2 text-sm max-lg:space-y-0 pointer-coarse:space-y-0">
            {institutionalLinks.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" aria-describedby="desc-nova-janela" className="inline-flex items-start gap-1 hover:text-ochre max-lg:min-h-11 max-lg:items-center pointer-coarse:min-h-11 pointer-coarse:items-center">
                  {l.label}
                  <ArrowUpRight aria-hidden size={14} className="mt-1 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow eyebrow-light mb-4">Contacto</p>
          {event.contact.email ? (
            <a href={`mailto:${event.contact.email}`} className="inline-flex items-center gap-2 text-sm hover:text-ochre">
              <Mail aria-hidden size={16} /> {event.contact.email}
            </a>
          ) : (
            <p className="text-sm text-cream/75">Contactos a anunciar.</p>
          )}
        </div>
      </div>
      <div className="border-t border-cream/15">
        <div className="container-p3 flex flex-col gap-2 py-6 text-xs text-cream/65 md:flex-row md:justify-between">
          <p>© {event.year} {event.name}. Todos os direitos reservados.</p>
          <p>{event.illustrationCredit} · Programa provisório</p>
        </div>
      </div>
    </footer>
  )
}
