import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { assets } from '../config/assets'
import { event } from '../config/event'
import { editions } from '../config/editions'
import { organizingCommittee, scientificCommittee, type CommitteeMember } from '../config/committees'
import { PageHero } from '../components/ui/PageHero'
import { ButtonLink } from '../components/ui/ButtonLink'
import { PartnerStrip } from '../components/partners/PartnerStrip'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import { ActionLink } from '../components/ui/ActionLink'
import { Avatar } from '../components/people/Avatar'
import { BeyondCongress, WhatAreP3DT } from '../components/about/AboutIntro'
import { EditionOverview } from '../components/about/EditionOverview'

function SourceQuote({ text, source, url }: { text: string; source: ReactNode; url: string }) {
  return (
    <figure data-reveal className="border-l-[6px] border-ochre bg-paper/70 py-5 pl-6 pr-5">
      <blockquote className="text-[1.15rem] leading-relaxed">«{text}»</blockquote>
      <figcaption className="mt-4">
        <ActionLink to={url} className="text-sm">
          {source}
        </ActionLink>
      </figcaption>
    </figure>
  )
}

/** Coluna de início da 1.ª pessoa da última linha, conforme o número de pessoas que nela restam (0 = linha completa). */
const lastRowStart = ['', 'sm:col-start-3', 'sm:col-start-2']

/* Cada pessoa num cartão: fotografia grande (96px) e, por baixo, nome, cargo e afiliação juntos — 3 por linha (2 no telemóvel). */
function CommitteeList({ title, members }: { title: string; members: CommitteeMember[] }) {
  return (
    <div data-reveal>
      <h3 className="mb-6 border-b-[3px] border-charcoal pb-3 text-[length:var(--text-h3)] font-extrabold leading-[var(--text-h3--line-height)] tracking-tight">
        {title}
      </h3>
      {/* Com 3 por linha usa-se uma grelha de 6 colunas (cada pessoa ocupa 2), para centrar uma última linha incompleta. */}
      <ul className="grid grid-cols-1 gap-x-5 gap-y-8 min-[19em]:grid-cols-2 sm:grid-cols-6">
        {members.map((m, i) => (
          <li key={m.name} className={cn('flex min-w-0 flex-col items-start sm:col-span-2', i === members.length - (members.length % 3) && lastRowStart[members.length % 3])}>
            <Avatar id={m.personId} name={m.name} src={m.photo && `${import.meta.env.BASE_URL}img/committee/${m.photo}.webp`} size="xl" />
            <span className="mt-3 max-w-full text-lg font-bold leading-tight">{m.name}</span>
            {m.role && <span className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-ochre-ink">{m.role}</span>}
            {m.affiliation && <span className="mt-1 max-w-full text-sm leading-snug text-muted">{m.affiliation}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function About() {
  useDocumentMeta('/sobre')
  const ed2023 = editions.find((e) => e.year === 2023)!
  return (
    <>
      <PageHero
        eyebrow="Sobre as P3DT"
        title={
          <>
            Políticas Públicas, Planeamento
            <span className="block text-charcoal">e Desenvolvimento Territorial</span>
          </>
        }
        image={assets.illustration.agricultura}
      />

      {/* O que são + Mais do que um congresso — texto do documento «Texto para pagina web» */}
      <WhatAreP3DT />
      <BeyondCongress />

      {/* Continuidade */}
      <section aria-labelledby="t-continuidade" className="grain bg-paper py-[var(--space-section)]">
        <div className="container-p3 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="t-continuidade" className="h-section">
              Desde 2016
            </h2>
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t-[3px] border-charcoal pt-6">
              <div className="flex flex-col justify-end">
                <dt className="sr-only">Número de edições</dt>
                <dd className="flex flex-wrap items-baseline gap-x-2 text-brick">
                  <span className="whitespace-nowrap text-[min(4.5rem,14vw)] font-black leading-none tracking-tighter">{event.edition}</span>
                  <span className="text-[1.6rem] font-extrabold leading-none tracking-tight">edições</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-muted">Primeira edição</dt>
                <dd className="whitespace-nowrap text-[min(4.5rem,14vw)] font-black leading-none tracking-tighter">2016</dd>
              </div>
            </dl>
            <div className="mt-8">
              <ButtonLink to="/historico" variant="secondary">
                Histórico das edições
              </ButtonLink>
            </div>
          </div>
          <div className="space-y-6 lg:col-span-7">
            <p data-reveal className="lead">
              Os temas sucedem-se entre a cidade e o território — <em>place-based policies</em>, descentralização, viver bem nas cidades,
              descarbonização, habitação, turismo, esperança — e regressam agora às margens urbanas.
            </p>
            <SourceQuote
              text="É sobre problemas, ações e propostas relacionadas com os espaços rurais, suburbanos, periurbanos (nas várias misturas do urbano e rural), que se reflete e debate (…)"
              source={
                // um só elemento (o texto do link é flex): o ano não se parte nos algarismos
                <span>
                  Apresentação da 7.ª edição <span className="whitespace-nowrap">(2023)</span> — «{ed2023.theme}»
                </span>
              }
              url={ed2023.url}
            />
          </div>
        </div>
      </section>

      {/* 11.ª edição — composição em src/components/about/EditionOverview.tsx */}
      <EditionOverview />

      {/* Comissões */}
      {/* Divisória subtil entre a 11.ª edição e as comissões (mesmo fundo): linha fina, no tom das linhas da lista acima. */}
      <section id="comissoes" aria-labelledby="t-comissoes" className="scroll-mt-24 pb-[var(--space-section)]">
        <div className="container-p3">
          <h2 id="t-comissoes" className="h-section mb-8 border-t border-charcoal/15 pt-[calc(var(--space-section)*0.6)]">
            Quem organiza
          </h2>
          <div className="grid gap-12 lg:grid-cols-2">
            <CommitteeList title="Comissão Organizadora" members={organizingCommittee} />
            <CommitteeList title="Comissão Científica" members={scientificCommittee} />
          </div>
        </div>
      </section>

      {/* Entidades */}
      <section aria-labelledby="t-entidades" className="grain bg-field py-12">
        <div className="container-p3">
          <h2 id="t-entidades" className="mb-8 text-[length:var(--text-h3)] font-extrabold leading-[var(--text-h3--line-height)] tracking-tight">
            Entidades envolvidas
          </h2>
          <PartnerStrip />
        </div>
      </section>
    </>
  )
}
