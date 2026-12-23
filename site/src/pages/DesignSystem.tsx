import { PageHero } from '../components/ui/PageHero'
import { PendingTag } from '../components/ui/PendingTag'
import { FanTree, FieldRow, House, RoundTree, Sprout } from '../components/decor/Ornaments'
import { assets } from '../config/assets'
import { useDocumentMeta } from '../lib/useDocumentMeta'

const colors = [
  { name: 'Creme', token: 'cream', hex: '#E7D7B3', use: 'Fundo dominante (papel do cartaz)', dark: false },
  { name: 'Papel', token: 'paper', hex: '#F3EAD6', use: 'Cartões, áreas de leitura', dark: false },
  { name: 'Tijolo', token: 'brick', hex: '#8E3B1F', use: 'Títulos, botão principal', dark: true },
  { name: 'Ocre', token: 'ochre', hex: '#C99A3E', use: 'Rótulos sobre escuro, grafismo', dark: false },
  { name: 'Ocre (texto)', token: 'ochre-ink', hex: '#765414', use: 'Rótulos pequenos sobre creme', dark: true },
  { name: 'Campo', token: 'field', hex: '#BE903D', use: 'Faixa de parceiros, subtema 1', dark: false },
  { name: 'Petróleo', token: 'petrol', hex: '#0A373E', use: 'Contraste, rodapé, inscrições', dark: true },
  { name: 'Verde', token: 'teal', hex: '#437E6B', use: 'Natureza, mesas-redondas', dark: true },
  { name: 'Turquesa', token: 'turquoise', hex: '#65A188', use: 'Ícones sobre petróleo', dark: false },
  { name: 'Terracota', token: 'terracotta', hex: '#E2501F', use: 'Apontamentos, saídas de campo', dark: false },
  { name: 'Carvão', token: 'charcoal', hex: '#1E1A17', use: 'Texto corrido, estrutura', dark: true },
]

const typeScale = [
  { label: 'Display (hero)', cls: 'font-extrabold tracking-tight text-brick', size: 'clamp(2.85rem, 6.1vw, 6.4rem)', spec: '800 · 0,90 · −2,8%' },
  { label: 'H1 (páginas)', cls: 'font-extrabold tracking-tight text-brick', size: 'var(--text-h1)', spec: '800 · 0,96' },
  { label: 'H2 (secções)', cls: 'font-extrabold tracking-tight text-brick', size: 'var(--text-h2)', spec: '800 · 1,0' },
  { label: 'H3 (blocos)', cls: 'font-extrabold tracking-tight', size: 'var(--text-h3)', spec: '800 · 1,1' },
  { label: 'Lead', cls: 'font-normal', size: 'var(--text-lead)', spec: '400 · 1,45' },
  { label: 'Corpo', cls: 'font-normal', size: '1.0625rem', spec: '400 · 1,6' },
]

export default function DesignSystem() {
  // Página interna (não ligada na navegação): «noindex» definido em seo.json.
  useDocumentMeta('/identidade')
  return (
    <>
      <PageHero
        eyebrow="Sistema de design"
        title={
          <>
            Identidade visual
            <span className="block text-charcoal">do website P3DT 2027</span>
          </>
        }
        intro="Paleta, tipografia e componentes derivados do cartaz oficial. Referência para a equipa e para futuras edições."
      />
      <div className="container-p3 space-y-24 pb-[var(--space-section)]">
        <section aria-labelledby="ds-cor">
          <h2 id="ds-cor" className="h-section mb-8">Cor</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {colors.map((c) => (
              <li key={c.token} className="overflow-hidden rounded-[3px] border-2 border-charcoal bg-paper">
                <div className="h-24" style={{ background: c.hex }} />
                <div className="p-4 text-sm">
                  <p className="text-base font-extrabold">{c.name}</p>
                  <p className="font-mono text-xs">--color-{c.token} · {c.hex}</p>
                  <p className="mt-1 text-muted">{c.use}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl text-sm text-muted">
            Ocre e terracota não se usam em texto pequeno sobre creme (contraste insuficiente): usar as variantes <code>-ink</code>. Sem gradientes.
          </p>
        </section>

        <section aria-labelledby="ds-tipo">
          <h2 id="ds-tipo" className="h-section mb-3">Tipografia</h2>
          <p className="mb-8 max-w-3xl text-muted">
            <strong className="text-charcoal">Schibsted Grotesk</strong> (Google Fonts, licença OFL; auto-alojada) — grotesca de pesos 400–900, a
            correspondência mais próxima da sem serifa pesada do cartaz. Títulos a 800, rótulos em maiúsculas a 600–700, corpo a 400.
          </p>
          <ul className="divide-y divide-charcoal/15 border-y-[3px] border-charcoal">
            {typeScale.map((t) => (
              <li key={t.label} className="grid items-baseline gap-2 py-5 md:grid-cols-[12rem_1fr_10rem]">
                <span className="eyebrow">{t.label}</span>
                <span className={t.cls} style={{ fontSize: t.size, lineHeight: 1 }}>
                  Sinergias e Tensões
                </span>
                <span className="text-sm text-muted md:text-right">{t.spec}</span>
              </li>
            ))}
            <li className="grid items-baseline gap-2 py-5 md:grid-cols-[12rem_1fr_10rem]">
              <span className="eyebrow">Rótulo</span>
              <span className="eyebrow text-base">11.ª edição das Conferências P3DT</span>
              <span className="text-sm text-muted md:text-right">700 · caixa-alta · +9%</span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="ds-comp">
          <h2 id="ds-comp" className="h-section mb-8">Componentes</h2>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="eyebrow mb-4">Botões</h3>
              <div className="flex flex-wrap gap-3">
                <span className="btn btn-primary">Principal</span>
                <span className="btn btn-secondary">Secundário</span>
                <span className="btn btn-ochre">Ocre</span>
              </div>
              <div className="mt-3 inline-flex rounded-[3px] bg-petrol p-3">
                <span className="btn btn-light">Sobre escuro</span>
              </div>
            </div>
            <div>
              <h3 className="eyebrow mb-4">Estados provisórios</h3>
              <div className="flex flex-wrap items-center gap-3">
                <PendingTag>Programa provisório</PendingTag>
                <span className="font-bold">
                  Nome<span className="pending-star">*</span>
                </span>
              </div>
              <p className="mt-4 text-sm text-muted">Nota discreta: uma por página ou secção, em texto simples (ex.: «Contactos a anunciar.»).</p>
              <p className="mt-2 text-sm text-muted">O selo serve para um único estado global da página (ex.: programa provisório). O asterisco marca cada nome que aguarda confirmação.</p>
            </div>
            <div>
              <h3 className="eyebrow mb-4">Separadores</h3>
              <hr className="rule" />
              <hr className="rule-thin mt-4" />
              <FieldRow className="mt-4 h-6 text-teal" />
            </div>
            <div>
              <h3 className="eyebrow mb-4">Ornamentos (SVG/CSS)</h3>
              <div className="flex flex-wrap items-end gap-5">
                <FanTree className="h-16 w-12 text-teal" />
                <RoundTree className="h-16 w-12 text-petrol" />
                <House className="h-12 w-10 text-terracotta" />
                <Sprout className="h-12 w-10 text-turquoise" />
                <span className="pattern-windows block h-14 w-20 text-charcoal/40" />
                <span className="grain block h-14 w-20 bg-field" />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="ds-regras">
          <h2 id="ds-regras" className="h-section mb-6">Regras de composição</h2>
          <ul className="max-w-3xl list-disc space-y-2 pl-5">
            <li>Numeração apenas onde tem significado: dias do programa, subtemas (1–3) e datas. Não se numeram secções nem modalidades.</li>
            <li>Rótulo em caixa-alta: um por página, no topo; nos títulos de secção só quando acrescenta informação (ex.: «Informações úteis», onde repete o menu da página).</li>
            <li>Rótulos de dados (Local, Conferências…), colunas do rodapé e tipos de sessão do programa mantêm a caixa-alta.</li>
            <li>Uma ilustração forte por ecrã; os ornamentos ficam atrás do conteúdo e nunca junto aos títulos.</li>
            <li>Texto nunca abaixo de 12 px; áreas de toque de 44 px.</li>
          </ul>
        </section>

        <section aria-labelledby="ds-ilustr">
          <h2 id="ds-ilustr" className="h-section mb-3">Ilustração</h2>
          <p className="mb-8 max-w-3xl text-muted">
            Fragmentos recortados do cartaz (ilustração de Mariana Rio). Provisórios até receção de ficheiros em camadas da designer.
          </p>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Object.entries(assets.illustration).map(([k, v]) => (
              <li key={k}>
                <img src={v.src} alt="" width={v.width} height={v.height} loading="lazy" decoding="async" className="aspect-square w-full rounded-[3px] object-cover" />
                <p className="mt-2 font-mono text-xs">{k}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
