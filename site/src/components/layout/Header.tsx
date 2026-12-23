import { useCallback, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { mainNav, registrationNav } from '../../config/navigation'
import { Logo } from '../navigation/Logo'
import { MobileMenu } from '../navigation/MobileMenu'
import { cn } from '../../lib/cn'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])
  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300',
          scrolled ? 'bg-cream/92 shadow-[0_1px_0_0_rgba(30,26,23,.18)] backdrop-blur-md' : 'bg-transparent',
        )}
      >
        <div className={cn('container-p3 flex items-center justify-between gap-3 transition-[height] duration-300 sm:gap-6', scrolled ? 'h-16' : 'h-[var(--header-h)]')}>
          <Logo compact={scrolled} />

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'relative block px-2.5 py-2.5 text-[0.92rem] font-semibold transition-colors xl:px-3',
                        'after:absolute after:inset-x-2.5 after:bottom-0.5 after:h-[3px] after:origin-left after:bg-brick after:transition-transform after:duration-300',
                        isActive ? 'text-brick after:scale-x-100' : 'text-charcoal after:scale-x-0 hover:text-brick hover:after:scale-x-100',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <NavLink to={registrationNav.to} className={cn('btn btn-primary hidden sm:inline-flex', scrolled && 'min-h-11 py-2')}>
              {registrationNav.label}
            </NavLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-charcoal/70 text-charcoal hover:bg-charcoal hover:text-cream xl:hidden"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-movel"
            >
              <Menu aria-hidden size={22} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} />
    </>
  )
}
