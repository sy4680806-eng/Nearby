import React, { useRef, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { IMAGES } from '../data/seedData';

export const ProfileSetupScreen: React.FC = () => {
  const { pendingSignup, completeProfileSetup, navigate } = useNearby();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [avatarUrl, setAvatarUrl] = useState(IMAGES.avatarAkash);
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [usernameEdited, setUsernameEdited] = useState(false);
  const [password, setPassword] = useState(pendingSignup?.password || '');
  const [address, setAddress] = useState('Lajpat Nagar, New Delhi');
  const [bio, setBio] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleNameChange = (val: string) => {
    setFullName(val);
    if (!usernameEdited) {
      const slug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
      setUsername(slug ? `@${slug}` : '');
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setAvatarUrl(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = fullName.trim();
    const cleanUser = username.trim().replace(/^@/, '');
    if (!cleanName || cleanUser.length < 3 || password.trim().length < 4 || !address.trim()) {
      setErrorMsg('Please fill Name, Username (3+ chars), Password (4+ chars), and Address.');
      return;
    }
    setErrorMsg('');
    completeProfileSetup({
      fullName: cleanName,
      handle: cleanUser,
      address: address.trim(),
      bio:
        bio.trim() ||
        `${address.trim()} · Nearby ${pendingSignup?.role === 'shop' ? 'Shop' : 'Member'}`,
      avatarUrl,
    });
  };

  return (
    <AppShell hideChrome>
      <div className="min-h-screen w-full max-w-[430px] mx-auto flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 nearby-header backdrop-blur-xl border-b px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('login')}
              aria-label="Back to login"
              className="w-9 h-9 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center"
            >
              <Icon name="chevron_left" className="text-[20px]" />
            </button>
            <h1 className="font-headline text-lg font-bold text-white">Create Profile</h1>
          </div>
          <span className="bg-offer-surface text-on-offer-surface px-3 py-1 rounded-full font-label text-xs font-semibold">
            Step 2 of 2
          </span>
        </header>

        <main className="flex-1 flex flex-col gap-4 p-4 pb-8">
          {/* Profile Photo Picker */}
          <section className="nearby-card border rounded-2xl p-5 flex flex-col items-center gap-3 shadow-sm">
            <div className="relative">
              <SafeImage
                src={avatarUrl}
                alt="Profile Photo Preview"
                className="w-24 h-24 rounded-full object-cover border-2 border-light-primary-container dark:border-dark-primary shadow-sm"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile photo"
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full nearby-gradient text-white flex items-center justify-center border-2 border-white shadow-sm"
              >
                <Icon name="photo_camera" className="text-[16px]" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>

            <div className="text-center">
              <p className="font-headline text-sm font-bold">Add Profile Photo</p>
              <p className="text-xs opacity-75">Apna DP ya shop photo gallery se lagayein</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAvatarUrl(IMAGES.avatarAkash)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full nearby-card-subtle"
              >
                Personal DP
              </button>
              <button
                type="button"
                onClick={() => setAvatarUrl(IMAGES.avatarShopkeeper)}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full nearby-card-subtle"
              >
                Shopkeeper DP
              </button>
            </div>
          </section>

          {/* Basic Details Form */}
          <form
            onSubmit={handleSubmit}
            className="nearby-card border rounded-2xl p-5 flex flex-col gap-3.5 shadow-sm"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="setup-name" className="font-label text-xs font-semibold">
                Full Name / Business Name *
              </label>
              <input
                id="setup-name"
                type="text"
                value={fullName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full nearby-card-subtle border border-light-outline-variant/60 rounded-xl px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-username" className="font-label text-xs font-semibold">
                Username *
              </label>
              <input
                id="setup-username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsernameEdited(true);
                  setUsername(e.target.value);
                }}
                placeholder="@rahul.local"
                className="w-full nearby-card-subtle border border-light-outline-variant/60 rounded-xl px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-password" className="font-label text-xs font-semibold">
                Create Password *
              </label>
              <input
                id="setup-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 4 characters"
                className="w-full nearby-card-subtle border border-light-outline-variant/60 rounded-xl px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-address" className="font-label text-xs font-semibold">
                Address / Area & City *
              </label>
              <input
                id="setup-address"
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Lajpat Nagar, New Delhi"
                className="w-full nearby-card-subtle border border-light-outline-variant/60 rounded-xl px-3.5 py-2.5 text-xs"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="setup-bio" className="font-label text-xs font-semibold">
                Bio / Business Details
              </label>
              <input
                id="setup-bio"
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="e.g. Local explorer or Electronics shop owner"
                className="w-full nearby-card-subtle border border-light-outline-variant/60 rounded-xl px-3.5 py-2.5 text-xs"
              />
            </div>

            {errorMsg && <p className="text-xs text-light-error font-medium">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 nearby-gradient text-white px-4 py-3 rounded-xl font-label text-sm font-semibold shadow-sm mt-1"
            >
              <span>Save Profile & Open Nearby</span>
            </button>
          </form>
        </main>
      </div>
    </AppShell>
  );
};
