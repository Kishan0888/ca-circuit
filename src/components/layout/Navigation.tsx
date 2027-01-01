'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ChevronDown, LogOut, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useNotifications';
import { NAV_LINKS } from '@/constants';
import { btnBrand, btnInk } from '@/components/site/styles';

export function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, userData, logout } = useAuth();
  const { unreadCount } = useNotifications(user?.uid || '');

  const handleLogout = async () => {
    await logout();
    window.location.href = '/';
  };

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const close = () => setMenuOpen(false);
  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith(href));
  const shareHref = user ? '/dashboard/create-opportunity' : '/login?redirect=/dashboard/create-opportunity';

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" onClick={close} className="shrink-0">
          <Image src="/brand/logo.svg" alt="The Consortium" width={209} height={36} priority unoptimized className="h-9 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
              className="border-b-2 border-transparent py-1 text-base font-medium text-heading hover:text-brand aria-[current=page]:border-brand aria-[current=page]:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user && userData ? (
            <>
              <Link
                href={shareHref}
                className="hidden h-10 items-center rounded-md bg-brand px-4 font-semibold text-white hover:bg-[#861225] sm:inline-flex"
              >
                Share opportunity
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="ghost" size="icon" className="relative size-10" aria-label="Notifications" />}
                >
                  <Bell className="size-5" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center bg-brand p-0">
                      {unreadCount}
                    </Badge>
                  )}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72">
                  <p className="px-2 py-3 text-sm">
                    {unreadCount > 0 ? `You have ${unreadCount} unread notifications.` : 'No new notifications.'}
                  </p>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="ghost" className="relative h-10 w-10 rounded-full" aria-label="Your account" />}
                >
                  <Avatar>
                    <AvatarImage src={userData.profileImage} alt={userData.name} />
                    <AvatarFallback>{userData.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{userData.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{userData.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem render={<Link href={userData.role === 'admin' ? '/admin' : '/dashboard'} />}>
                    {userData.role === 'admin' ? 'Admin panel' : 'Dashboard'}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link href="/login" className="inline-flex h-10 items-center px-3 font-semibold text-heading hover:text-brand">
                Login
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button className="h-10 bg-brand px-4 text-base font-semibold text-white hover:bg-[#861225]" />}
                >
                  Join
                  <ChevronDown />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 p-1.5">
                  <DropdownMenuItem render={<Link href="/register?as=ca" />} className="py-2.5 text-base font-semibold">
                    Join as a CA
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link href="/register?as=company" />} className="py-2.5 text-base font-semibold">
                    Register your Company
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="size-11 xl:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-border px-5 pb-8 pt-2 sm:px-8 xl:hidden">
          <nav aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={isCurrent(link.href) ? 'page' : undefined}
                className="block border-b border-border py-3.5 text-lg font-semibold text-heading aria-[current=page]:text-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            {user ? (
              <Link href={shareHref} onClick={close} className={btnBrand}>
                Share opportunity
              </Link>
            ) : (
              <>
                <Link href="/register?as=ca" onClick={close} className={btnBrand}>
                  Join as a CA
                </Link>
                <Link href="/register?as=company" onClick={close} className={btnInk}>
                  Register your Company
                </Link>
                <Link href="/login" onClick={close} className="py-3 text-center text-lg font-semibold text-heading">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
