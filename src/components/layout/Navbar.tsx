import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { Menu as MenuIcon, X, ChevronDown, User } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui';

interface NavLink { label: string; href: string; }

const links: NavLink[] = [
  { label: 'Soluciones para ti', href: '#' },
  { label: 'Para tu empresa', href: '#' },
  { label: 'Soluciones digitales', href: '#' },
  { label: 'Avanza Mujer', href: '#' },
];

export function Navbar() {
  return (
    <Disclosure as="nav" className="bg-white border-b border-ink-line sticky top-0 z-40">
      {({ open }) => (
        <>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-brand-warm" aria-hidden />
                <span className="text-xl font-semibold text-primary-800">BancoSol</span>
              </div>

              <div className="hidden md:flex md:items-center md:gap-1">
                {links.map((l) => (
                  <a key={l.label} href={l.href}
                    className="px-3 py-2 text-sm font-medium text-ink-soft rounded-card-sm hover:text-primary-700 hover:bg-primary-50 transition-colors">
                    {l.label}
                  </a>
                ))}
              </div>

              <div className="hidden md:flex md:items-center md:gap-3">
                <Menu as="div" className="relative">
                  <MenuButton className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-primary-700 focus-brand rounded-card-sm px-2 py-1.5">
                    <User size={18} /> Mi cuenta <ChevronDown size={16} />
                  </MenuButton>
                  <MenuItems className="absolute right-0 mt-2 w-48 origin-top-right rounded-card-sm border border-ink-line bg-white shadow-card-hover focus:outline-none">
                    {['Perfil', 'Configuración', 'Cerrar sesión'].map((item) => (
                      <MenuItem key={item}>
                        {({ focus }) => (
                          <button className={cn('block w-full text-left px-4 py-2.5 text-sm text-ink', focus && 'bg-primary-50 text-primary-700')}>
                            {item}
                          </button>
                        )}
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
                <Button variant="primary" size="sm">Ingresa a tu banco</Button>
              </div>

              <DisclosureButton className="md:hidden inline-flex items-center justify-center rounded-card-sm p-2 text-ink-soft hover:bg-primary-50 focus-brand">
                {open ? <X size={22} /> : <MenuIcon size={22} />}
              </DisclosureButton>
            </div>
          </div>

          <DisclosurePanel className="md:hidden border-t border-ink-line">
            <div className="space-y-1 px-4 py-3">
              {links.map((l) => (
                <a key={l.label} href={l.href}
                  className="block px-3 py-2.5 text-base font-medium text-ink rounded-card-sm hover:bg-primary-50 hover:text-primary-700">
                  {l.label}
                </a>
              ))}
              <Button variant="primary" size="md" className="w-full mt-2">Ingresa a tu banco</Button>
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
