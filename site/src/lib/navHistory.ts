/**
 * Registo das entradas do histórico do site (por location.key do React Router):
 * caminho de cada entrada, a entrada anterior e a posição de scroll.
 * Fica em sessionStorage para sobreviver a um recarregamento do separador.
 */
/** canBack: a entrada foi alcançada seguindo uma ligação do site e ainda não foi «regressada» —
 *  o botão «Voltar» só aparece nestas (um único regresso de cada vez). */
type Entry = { path: string; prev?: string; y?: number; canBack?: boolean }

const KEY = 'p3dt-nav'
let entries: Record<string, Entry> = {}
try {
  entries = JSON.parse(sessionStorage.getItem(KEY) ?? '{}')
} catch {
  entries = {}
}

// Uma entrada aberta diretamente (URL escrito, favorito, ligação externa, recarregamento sem estado)
// não tem chave no history.state, e o React Router chama-lhe «default» — todas iguais. Antes de o router
// arrancar, dá-se a essa entrada uma chave própria, que o browser guarda com ela (recarregar ou voltar a ela
// por outro documento continua a encontrar a posição certa).
{
  const st = window.history.state as { usr?: unknown; key?: unknown; idx?: unknown } | null
  if (!st || typeof st.key !== 'string') {
    window.history.replaceState({ usr: st?.usr ?? null, key: Math.random().toString(36).slice(2, 10), idx: typeof st?.idx === 'number' ? st.idx : 0 }, '')
  }
  delete entries['default']
}

let saveTimer = 0
const persist = () => {
  window.clearTimeout(saveTimer)
  saveTimer = window.setTimeout(() => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(entries))
    } catch {
      /* armazenamento indisponível: o regresso funciona na mesma até recarregar */
    }
  }, 150)
}

export const navHistory = {
  get: (key: string): Entry | undefined => entries[key],
  /** Regista uma entrada nova. Em REPLACE herda a entrada anterior da que substitui. */
  record(key: string, path: string, prev: string | undefined) {
    entries[key] = { ...entries[key], path, prev: entries[key]?.prev ?? prev }
    persist()
  },
  setCanBack(key: string, value: boolean) {
    const e = entries[key]
    if (e) {
      e.canBack = value
      persist()
    }
  },
  setY(key: string, y: number) {
    const e = entries[key]
    if (e) {
      e.y = Math.round(y)
      persist()
    }
  },
}

/** Índice da entrada atual no histórico desta sessão do site (o React Router guarda-o em history.state). */
export const historyIndex = (): number => {
  const s = window.history.state as { idx?: number } | null
  return typeof s?.idx === 'number' ? s.idx : 0
}
