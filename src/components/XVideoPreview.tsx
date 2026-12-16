import {ExternalLink, Film, Image as ImageIcon, Play, Volume2} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {ResilientImage} from './InteractivePrimitives';

interface XVideoPreviewProps {
  tweetId: string;
  postUrl: string;
  title: string;
  posterImage: string;
  posterAlt: string;
  accentColor: string;
  borderClass?: string;
  minHeightClass?: string;
  onOpenCaseStudy?: () => void;
  caseStudyLabel?: string;
}

export function XVideoPreview({
  tweetId,
  postUrl,
  title,
  posterImage,
  posterAlt,
  accentColor,
  borderClass = 'border-[#252B26]',
  minHeightClass = 'min-h-[420px] sm:min-h-[470px]',
  onOpenCaseStudy,
  caseStudyLabel = 'Open Details',
}: XVideoPreviewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [viewMode, setViewMode] = useState<'embed' | 'poster'>('embed');
  const [embedLoaded, setEmbedLoaded] = useState(false);
  const [embedFailed, setEmbedFailed] = useState(false);
  const [embedKey, setEmbedKey] = useState(0);
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  // Lazy-load X video embed only when near the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      {rootMargin: '220px 0px', threshold: 0.01},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // If third-party iframe never signals load after 7s, fall back cleanly to poster+play view
  useEffect(() => {
    if (!inView || viewMode !== 'embed' || embedLoaded) return;
    const timeout = window.setTimeout(() => {
      setEmbedFailed((prev) => (embedLoaded ? prev : true));
    }, 7500);
    return () => window.clearTimeout(timeout);
  }, [inView, viewMode, embedLoaded, embedKey]);

  const embedSrc = origin
    ? `https://platform.twitter.com/embed/Tweet.html?id=${encodeURIComponent(
        tweetId,
      )}&theme=dark&dnt=true&hideThread=true&lang=en&origin=${encodeURIComponent(
        origin,
      )}`
    : `https://platform.twitter.com/embed/Tweet.html?id=${encodeURIComponent(
        tweetId,
      )}&theme=dark&dnt=true&hideThread=true&lang=en`;

  const showLiveIframe = inView && viewMode === 'embed' && !embedFailed;

  const handlePlayTrigger = () => {
    setEmbedFailed(false);
    setViewMode('embed');
    setInView(true);
    setEmbedKey((k) => k + 1);
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden border bg-[#070808] ${borderClass}`}
    >
      {/* Top Cinema / Preview Switch Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252B26] bg-[#090B0A] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase">
          <Film className="h-3.5 w-3.5" style={{color: accentColor}} aria-hidden="true" />
          <span style={{color: accentColor}}>Official Project Video (X)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setEmbedFailed(false);
              setViewMode('embed');
            }}
            aria-pressed={viewMode === 'embed'}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors ${
              viewMode === 'embed'
                ? 'border-[#C5FF4A]/70 bg-[#C5FF4A]/15 text-[#C5FF4A]'
                : 'border-[#252B26] text-[#969C95] hover:text-[#F4F5F0]'
            }`}
          >
            <Play className="h-2.5 w-2.5" aria-hidden="true" />
            <span>Video Player</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('poster')}
            aria-pressed={viewMode === 'poster'}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors ${
              viewMode === 'poster'
                ? 'border-[#F4F5F0]/50 bg-[#111512] text-[#F4F5F0]'
                : 'border-[#252B26] text-[#969C95] hover:text-[#F4F5F0]'
            }`}
          >
            <ImageIcon className="h-2.5 w-2.5" aria-hidden="true" />
            <span>Concept Still</span>
          </button>
        </div>
      </div>

      {/* Viewport Stage */}
      <div className={`relative w-full overflow-hidden bg-[#070808] ${minHeightClass}`}>
        {/* Polished Thumbnail & Fallback Play Layer (always present beneath or when autoplay/embed is blocked) */}
        <div className="absolute inset-0">
          <ResilientImage
            src={posterImage}
            alt={posterAlt}
            fallbackTitle={title}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090B0A]/92 via-[#090B0A]/45 to-[#090B0A]/35"
          />

          {/* Visible Play Button when in Poster Mode, Loading, or Blocked */}
          {(!showLiveIframe || !embedLoaded) && (
            <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <button
                type="button"
                onClick={handlePlayTrigger}
                aria-label={`Play official video for ${title}`}
                className="group inline-flex min-h-[52px] items-center gap-3 border bg-[#090B0A]/88 px-6 py-3 font-mono text-xs font-semibold tracking-[0.16em] text-[#F4F5F0] uppercase backdrop-blur-md transition-all duration-200 hover:scale-[1.03]"
                style={{borderColor: accentColor}}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center text-[#090B0A] transition-transform duration-200 group-hover:scale-110"
                  style={{backgroundColor: accentColor}}
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                <span>
                  {embedFailed
                    ? 'Retry Embedded Player'
                    : viewMode === 'poster'
                      ? 'Play Video Preview'
                      : 'Loading X Video Player...'}
                </span>
              </button>

              <p className="mt-3 max-w-md text-xs text-[#F4F5F0]/80">
                {embedFailed
                  ? 'Browser privacy settings or autoplay restrictions may block embedded X playback here. Use the button below to watch directly with sound on X.'
                  : 'Official X video player loads lazily on scroll. Click Play or watch directly on X with full audio.'}
              </p>
            </div>
          )}
        </div>

        {/* Official Lazy-Loaded X Embedded Player */}
        {showLiveIframe && (
          <iframe
            key={embedKey}
            src={embedSrc}
            title={`${title} — Official X Video Embed`}
            loading="lazy"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            onLoad={() => {
              setEmbedLoaded(true);
              setEmbedFailed(false);
            }}
            onError={() => setEmbedFailed(true)}
            className={`relative z-10 h-[440px] w-full border-0 bg-transparent transition-opacity duration-300 sm:h-[490px] ${
              embedLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      {/* Persistent Visible Control Bar: Watch with Sound + Original X Post Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#252B26] bg-[#090B0A] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-2 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#090B0A] uppercase transition-opacity hover:opacity-90"
            style={{backgroundColor: accentColor}}
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Watch with Sound on X</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href={postUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#252B26] px-3 py-1.5 font-mono text-[11px] text-[#969C95] uppercase transition-colors hover:border-[#F4F5F0]/40 hover:text-[#F4F5F0]"
          >
            <span>Original X Post</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        {onOpenCaseStudy && (
          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="font-mono text-[11px] tracking-wider uppercase transition-colors hover:underline"
            style={{color: accentColor}}
          >
            {caseStudyLabel}
          </button>
        )}
      </div>
    </div>
  );
}
