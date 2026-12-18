import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router';

import Avatar from '@/components/ui/Avatar';
import type { UserProfile } from '@/features/profile/types/profile.types';
import { routePaths } from '@/lib/routes';

export interface UserMenuProps {
  readonly user: UserProfile;
}

const menuItems = [
  { label: 'Profile', to: routePaths.profile },
  { label: 'Settings', to: routePaths.settings },
  { label: 'Login', to: routePaths.login },
  { label: 'Register', to: routePaths.register },
] as const;

function UserMenu({ user }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a');
    firstLink?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setIsOpen(true);
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        aria-controls="user-menu"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="flex min-h-11 items-center gap-2 rounded-full p-1 pr-2 text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
        onClick={() => setIsOpen((current) => !current)}
        onKeyDown={handleTriggerKeyDown}
        ref={triggerRef}
        type="button"
      >
        <Avatar alt={user.displayName} initials="MC" size="sm" src={user.avatarUrl} />
        <ChevronDown aria-hidden="true" className="hidden size-4 lg:block" />
        <span className="sr-only">Open user menu</span>
      </button>

      {isOpen ? (
        <div
          className="absolute top-[calc(100%+0.5rem)] right-0 z-40 w-48 rounded-xl border border-border bg-surface p-1.5 shadow-2xl"
          id="user-menu"
          ref={menuRef}
          role="menu"
        >
          <div className="border-b border-border px-3 py-2.5">
            <p className="truncate text-sm font-semibold text-foreground">{user.displayName}</p>
            <p className="mt-0.5 truncate text-xs text-muted">Demo profile</p>
          </div>
          <div className="pt-1">
            {menuItems.map((item) => (
              <Link
                className="block rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface-elevated hover:text-foreground"
                key={item.to}
                onClick={() => setIsOpen(false)}
                role="menuitem"
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default UserMenu;
