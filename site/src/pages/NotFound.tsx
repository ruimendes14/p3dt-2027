import { assets } from '../config/assets'
import { ButtonLink } from '../components/ui/ButtonLink'
import { useDocumentMeta } from '../lib/useDocumentMeta'

export default function NotFound() {
  useDocumentMeta('404')
  return (
    <section className="grain bg-cream pt-[calc(var(--header-h)+3rem)]">
      <div className="container-p3 pb-12">
        <p className="eyebrow mb-4">Erro 404</p>
        <h1 className="display text-h1" style={{ fontSize: 'var(--text-h1)', lineHeight: 0.96 }}>
          Este caminho
          <span className="block text-charcoal">não leva a lado nenhum</span>
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to="/">Página inicial</ButtonLink>
          <ButtonLink to="/programa" variant="secondary">
            Programa
          </ButtonLink>
        </div>
      </div>
      <img
        src={assets.illustration.campoPanorama.src}
        srcSet={assets.illustration.campoPanorama.srcSet}
        sizes="100vw"
        width={assets.illustration.campoPanorama.width}
        height={assets.illustration.campoPanorama.height}
        alt=""
        decoding="async"
        className="block h-48 w-full object-cover" />
    </section>
  )
}
