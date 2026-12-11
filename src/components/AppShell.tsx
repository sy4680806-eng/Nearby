import React from 'react';
import { useNearby } from '../context/NearbyContext';
import { IMAGES } from '../data/seedData';
import { ScreenId } from '../types/nearby';
import { Icon, SafeImage } from './UI';

interface AppShellProps {
  children: React.ReactNode;
  hideChrome?: boolean;
  hideBottomNav?: boolean;
  activeNav?: 'home' | 'explore' | 'create' | 'profile';
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  hideChrome = false,
  hideBottomNav = false,
  activeNav,
}) => {
  const {
    screen,
    navigate,
    user,
    shops,
    accountMode,
    activeShopId,
    theme,
    setTheme,
    toastMessage,
  } = useNearby();

  const activeShop = shops.find((s) => s.id === activeShopId) || shops[0];
  const currentActiveNav =
    activeNav ||
    (screen === 'explore'
      ? 'explore'
      : screen === 'create'
      ? 'create'
      : screen === 'profile' || screen === 'shop-profile' || screen === 'settings'
      ? 'profile'
      : 'home');

  const navItems: { id: ScreenId; navKey: 'home' | 'explore' | 'create' | 'profile'; label: string; icon: string }[] = [
    { id: 'home', navKey: 'home', label: 'Home', icon: 'home' },
    { id: 'explore', navKey: 'explore', label: 'Explore', icon: 'explore' },
    { id: 'create', navKey: 'create', label: 'Add', icon: 'add_box' },
    { id: 'profile', navKey: 'profile', label: 'Profile', icon: 'person' },
  ];

  const shortcutLinks: { id: ScreenId; label: string; icon: string }[] = [
    { id: 'top-rated', label: 'Best Rated', icon: 'star' },
    { id: 'loyalty', label: 'Loyalty & Coupons', icon: 'loyalty' },
    { id: 'chat', label: 'Shop Chat & Alerts', icon: 'chat' },
    { id: 'shop-manager', label: 'Shop Live Manager', icon: 'storefront' },
    { id: 'analytics', label: 'Business Insights', icon: 'analytics' },
    { id: 'settings', label: 'Settings & Privacy', icon: 'settings' },
  ];

  if (hideChrome) {
    return (
      <div className="min-h-screen w-full relative">
        {children}
        {toastMessage && <ToastBanner message={toastMessage} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row">
      {/* Desktop Left Navigation Rail (1024px+) */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:justify-between lg:sticky lg:top-0 lg:h-screen p-5 border-r border-white/15 bg-black/20 backdrop-blur-xl text-white">
        <div className="flex flex-col gap-6">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-3 text-left group"
          >
            <SafeImage
              src={IMAGES.logo}
              alt="Nearby Logo"
              className="w-10 h-10 rounded-lg object-cover shadow-sm"
            />
            <div>
              <span className="font-headline text-xl font-bold tracking-tight text-white block">
                Nearby
              </span>
              <span className="text-[11px] text-white/75">Hyperlocal Discovery</span>
            </div>
          </button>

          <nav aria-label="Desktop primary navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = currentActiveNav === item.navKey;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-white/20 text-white shadow-sm'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon name={item.icon} filled={isActive} className="text-[20px]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-white/15 pt-4 flex flex-col gap-1">
            <p className="px-3 text-[11px] font-medium text-white/60 mb-1">Neighborhood Tools</p>
            {shortcutLinks.map((item) => {
              const isActive = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon name={item.icon} filled={isActive} className="text-[18px]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 transition-colors text-left"
          >
            <SafeImage
              src={accountMode === 'business' ? activeShop.avatarUrl : user.avatarUrl}
              alt={accountMode === 'business' ? activeShop.shopName : user.fullName}
              className="w-9 h-9 rounded-full object-cover shrink-0 border border-white/30"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">
                {accountMode === 'business' ? activeShop.shopName : user.fullName}
              </p>
              <p className="text-[11px] text-white/70 truncate">
                {accountMode === 'business' ? 'Business Mode' : 'Personal Mode'}
              </p>
            </div>
          </button>

          <div className="flex items-center justify-between gap-2 px-1">
            <button
              type="button"
              onClick={() => setTheme({ mode: theme.mode === 'dark' ? 'light' : 'dark' })}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-white transition-colors"
            >
              <Icon name={theme.mode === 'dark' ? 'light_mode' : 'dark_mode'} className="text-[16px]" />
              <span>{theme.mode === 'dark' ? 'Green Theme' : 'Black Theme'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Frame */}
      <div className="flex-1 min-w-0 flex flex-col items-center">
        <div
          id="app-shell"
          className={`min-h-screen w-full max-w-[430px] lg:max-w-5xl flex flex-col relative ${
            hideBottomNav ? 'pb-8' : 'pb-24 lg:pb-10'
          }`}
        >
          {children}
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      {!hideBottomNav && (
        <nav
          aria-label="Primary navigation"
          className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] nearby-bottom-nav border-t z-30 px-3 pt-2 pb-1.5 flex flex-col items-center gap-1"
        >
          <div className="w-full grid grid-cols-4 items-center">
            {navItems.map((item) => {
              const isActive = currentActiveNav === item.navKey;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex flex-col items-center gap-0.5 min-h-[44px] justify-center transition-colors ${
                    isActive
                      ? 'text-light-primary dark:text-dark-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  <Icon name={item.icon} filled={isActive} className="text-[22px]" />
                  <span className="font-label text-[11px] font-semibold">{item.label}</span>
                </button>
              );
            })}
          </div>
          <div className="w-28 h-1 rounded-full bg-light-on-surface/20 dark:bg-dark-on-surface/20" />
        </nav>
      )}

      {toastMessage && <ToastBanner message={toastMessage} />}
    </div>
  );
};

export const NearbyHeader: React.FC<{
  showBack?: boolean;
  onBack?: () => void;
  title?: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
  variant?: 'brand' | 'task';
}> = ({ showBack = false, onBack, title, subtitle, rightSlot, variant = 'brand' }) => {
  const { navigate, goBack } = useNearby();

  if (variant === 'task') {
    return (
      <header className="sticky top-0 z-30 nearby-header backdrop-blur-xl border-b px-4 py-3 flex items-center justify-between gap-2 lg:rounded-b-xl">
        <div className="flex items-center gap-2.5 min-w-0">
          {showBack && (
            <button
              type="button"
              onClick={onBack || (() => goBack())}
              aria-label="Go back"
              className="w-9 h-9 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0 hover:bg-white/25 transition-colors"
            >
              <Icon name="chevron_left" className="text-[22px]" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="font-headline text-[19px] font-bold text-white truncate">{title}</h1>
            {subtitle && <p className="text-[12px] text-white/75 truncate">{subtitle}</p>}
          </div>
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-30 nearby-header backdrop-blur-xl border-b px-4 py-3 grid grid-cols-3 items-center lg:rounded-b-xl">
      <div className="flex items-center justify-start gap-2">
        {showBack ? (
          <button
            type="button"
            onClick={onBack || (() => goBack())}
            aria-label="Go back"
            className="w-9 h-9 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25"
          >
            <Icon name="chevron_left" className="text-[22px]" />
          </button>
        ) : (
          <button type="button" onClick={() => navigate('home')} aria-label="Nearby Home">
            <SafeImage
              src={IMAGES.logo}
              alt="Nearby Logo"
              className="w-9 h-9 rounded-lg object-cover shadow-sm"
            />
          </button>
        )}
      </div>
      <div className="flex items-center justify-center">
        <span className="font-headline text-[20px] font-bold text-white">
          {title || 'Nearby'}
        </span>
      </div>
      <div className="flex items-center justify-end gap-1.5">
        {rightSlot || (
          <button
            type="button"
            onClick={() => navigate('chat')}
            aria-label="Notifications and shop chat"
            className="w-9 h-9 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
          >
            <Icon name="notifications" className="text-[18px]" />
          </button>
        )}
      </div>
    </header>
  );
};

const ToastBanner: React.FC<{ message: string }> = ({ message }) => (
  <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl nearby-gradient text-white shadow-lg border border-white/25 flex items-center gap-2 text-xs font-semibold max-w-[90vw]">
    <Icon name="check_circle" className="text-[16px]" />
    <span>{message}</span>
  </div>
);
