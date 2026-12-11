import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { VideoPost } from '../types/nearby';

export const HomeFeedScreen: React.FC = () => {
  const {
    stories,
    videos,
    navigate,
    toggleVideoLike,
    toggleVideoSave,
    addVideoComment,
    showToast,
  } = useNearby();

  const [activeVideo, setActiveVideo] = useState<VideoPost | null>(null);
  const [commentDraft, setCommentDraft] = useState('');

  const shorts = videos.filter((v) => v.format === 'reel');
  const feedVideos = videos.filter((v) => v.format === 'long');

  const currentModalVideo = activeVideo
    ? videos.find((v) => v.id === activeVideo.id) || activeVideo
    : null;

  const handleShare = (v: VideoPost) => {
    showToast(`Link copied for "${v.title}"`);
  };

  return (
    <AppShell activeNav="home">
      <NearbyHeader />

      <main className="flex-1 flex flex-col gap-5 p-4 lg:p-6">
        {/* Story Bar */}
        <section aria-label="Stories" className="flex items-start gap-3 overflow-x-auto pb-1 no-scrollbar">
          {stories.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => navigate('story-viewer', { storyIndex: idx })}
              className="flex flex-col items-center gap-1 shrink-0 group"
            >
              <div className="relative rounded-full nearby-ring p-[2.5px] transition-transform group-hover:scale-105">
                <div className="rounded-full bg-light-surface dark:bg-dark-surface p-0.5">
                  <SafeImage
                    src={story.avatar}
                    alt={story.displayName}
                    className="w-12 h-12 object-cover rounded-full"
                  />
                </div>
                {story.isBiz && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full nearby-gradient flex items-center justify-center border border-white">
                    <Icon name="business_center" className="text-[9px]" />
                  </span>
                )}
              </div>
              <span className="text-[10px] leading-tight text-white font-medium max-w-[54px] truncate">
                {story.displayName}
              </span>
            </button>
          ))}
        </section>

        {/* Shorts Row: Compact Vertical 9:16 Video Cards */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[16px] font-bold text-white">Shorts</h2>
            <span className="text-[12px] text-white/85 font-medium">9:16 Reels</span>
          </div>

          <div className="flex items-stretch gap-2.5 overflow-x-auto pb-1 no-scrollbar lg:grid lg:grid-cols-5 lg:overflow-visible">
            {shorts.map((short) => (
              <button
                key={short.id}
                type="button"
                onClick={() => setActiveVideo(short)}
                className="relative w-28 h-48 lg:w-full lg:h-60 rounded-2xl overflow-hidden shrink-0 border border-white/25 shadow-sm text-left group"
              >
                <SafeImage
                  src={short.media}
                  alt={short.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                {short.hasOffer && (
                  <span className="absolute top-2 left-2 nearby-gradient px-2 py-0.5 rounded-full font-label text-[10px] font-semibold">
                    {short.offerLabel || 'OFFER'}
                  </span>
                )}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="font-label text-[12px] font-semibold text-white truncate">
                    {short.title}
                  </p>
                  <p className="text-[11px] text-white/80 font-mono tabular-nums">
                    {short.viewsLabel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Feed: Long/Regular Videos */}
        <section className="flex flex-col gap-3">
          <h2 className="font-headline text-[16px] font-bold text-white">Feed</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {feedVideos.map((vid) => (
              <article
                key={vid.id}
                className="nearby-card border rounded-2xl overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative h-48 bg-light-surface-container">
                  <SafeImage
                    src={vid.media}
                    alt={vid.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label={`Play ${vid.title}`}
                    onClick={() => setActiveVideo(vid)}
                    className="absolute inset-0 m-auto w-12 h-12 rounded-full nearby-gradient flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                  >
                    <Icon name="play_arrow" filled className="text-[24px]" />
                  </button>
                  {vid.hasOffer && (
                    <span className="absolute top-2.5 left-2.5 nearby-gradient px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold">
                      {vid.offerLabel || 'OFFER'}
                    </span>
                  )}
                  <span className="absolute bottom-2.5 right-2.5 bg-black/75 text-white px-2 py-0.5 rounded font-mono text-[11px] tabular-nums">
                    {vid.duration || '03:40'}
                  </span>
                </div>

                <div className="p-3.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('shop-profile', { shopId: vid.shopId })}
                    className="flex items-center gap-2.5 min-w-0 text-left"
                  >
                    <div className="relative shrink-0">
                      <SafeImage
                        src={vid.avatar}
                        alt={vid.shopName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full nearby-gradient flex items-center justify-center border border-white">
                        <Icon name="business_center" className="text-[10px]" />
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-headline text-[15px] font-semibold truncate">
                        {vid.shopName}
                      </p>
                      <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {vid.locationLabel}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label="Like video"
                      onClick={() => toggleVideoLike(vid.id)}
                      className={`w-9 h-9 rounded-full nearby-card-subtle flex items-center justify-center transition-colors ${
                        vid.liked ? 'text-brand-orange' : ''
                      }`}
                    >
                      <Icon name="favorite" filled={vid.liked} className="text-[18px]" />
                    </button>
                    <button
                      type="button"
                      aria-label="Save video"
                      onClick={() => toggleVideoSave(vid.id)}
                      className={`w-9 h-9 rounded-full nearby-card-subtle flex items-center justify-center transition-colors ${
                        vid.saved ? 'text-light-primary dark:text-dark-primary' : ''
                      }`}
                    >
                      <Icon name="bookmark" filled={vid.saved} className="text-[18px]" />
                    </button>
                    <button
                      type="button"
                      aria-label="Share video"
                      onClick={() => handleShare(vid)}
                      className="w-9 h-9 rounded-full nearby-card-subtle flex items-center justify-center"
                    >
                      <Icon name="share" className="text-[18px]" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Interactive Video Player & Comments Modal */}
      {currentModalVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentModalVideo.title}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md nearby-card border rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[88vh]">
            <div className="relative h-64 bg-black shrink-0">
              <SafeImage
                src={currentModalVideo.media}
                alt={currentModalVideo.title}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
              <button
                type="button"
                aria-label="Close player"
                onClick={() => setActiveVideo(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                <div>
                  <p className="font-headline text-base font-bold">{currentModalVideo.title}</p>
                  <p className="text-xs text-white/80">
                    {currentModalVideo.shopName} · {currentModalVideo.viewsLabel} views
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const sid = currentModalVideo.shopId;
                    setActiveVideo(null);
                    navigate('shop-profile', { shopId: sid });
                  }}
                  className="nearby-gradient px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0"
                >
                  Visit Shop
                </button>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-3 overflow-y-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleVideoLike(currentModalVideo.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <Icon
                      name="favorite"
                      filled={currentModalVideo.liked}
                      className={`text-[18px] ${currentModalVideo.liked ? 'text-brand-orange' : ''}`}
                    />
                    <span className="tabular-nums">{currentModalVideo.likesCount} Likes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleVideoSave(currentModalVideo.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <Icon name="bookmark" filled={currentModalVideo.saved} className="text-[18px]" />
                    <span>{currentModalVideo.saved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleShare(currentModalVideo)}
                  className="text-xs font-semibold text-light-primary dark:text-dark-primary"
                >
                  Share
                </button>
              </div>

              <div className="border-t border-light-outline-variant dark:border-dark-outline-variant pt-3 flex flex-col gap-2">
                <p className="text-xs font-semibold">
                  Comments ({currentModalVideo.comments.length})
                </p>
                {currentModalVideo.comments.length === 0 ? (
                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No comments yet. Ask a quick question about this reel!
                  </p>
                ) : (
                  currentModalVideo.comments.map((c) => (
                    <div key={c.id} className="nearby-card-subtle rounded-lg px-3 py-2 text-xs">
                      <span className="font-semibold">{c.author}</span>{' '}
                      <span className="opacity-75">· {c.time}</span>
                      <p className="mt-0.5">{c.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!commentDraft.trim()) return;
                addVideoComment(currentModalVideo.id, commentDraft);
                setCommentDraft('');
              }}
              className="p-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-2"
            >
              <input
                type="text"
                value={commentDraft}
                onChange={(e) => setCommentDraft(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 nearby-card-subtle rounded-full px-3.5 py-2 text-xs border border-light-outline-variant/50 focus:outline-none"
              />
              <button
                type="submit"
                className="nearby-gradient px-3.5 py-2 rounded-full text-xs font-semibold"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
};
