import { Link } from 'react-router-dom';
import { Play, Disc3, MapPin, CalendarDays } from 'lucide-react';
import type {
  AlbumItem,
  SocialLinkItem,
  TrackItem,
  VideoItem,
  PhotoItem,
  TechProjectItem,
  LatestUpdateItem,
  TeamMemberItem,
  ActingProject,
} from '../types/content';
import { cn, PlatformMark, Tag } from './ui';

export function AlbumCard({ album }: { album: AlbumItem }) {
  return (
    <article className="glass-panel glass-panel-hover group overflow-hidden rounded-3xl">
      <div className="relative aspect-square overflow-hidden bg-black">
        <img
          src={album.coverUrl}
          alt={`${album.title} cover art`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          <Tag>{album.type}</Tag>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-display text-xl font-extrabold tracking-tight text-white">{album.title}</h3>
          <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
            {new Date(album.releaseDate).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })} ·{' '}
            {album.tracks.length} tracks
          </p>
        </div>
      </div>
      <div className="p-4">
        <p className="text-sm leading-relaxed text-[#a1a1b2]">{album.description}</p>
        <details className="group/details mt-4">
          <summary className="font-mono-tech cursor-pointer list-none text-[10px] uppercase tracking-[0.2em] text-amber-300/90">
            Tracklist
          </summary>
          <ol className="mt-3 space-y-1.5 border-t border-white/8 pt-3">
            {album.tracks.map((track, index) => (
              <li key={track} className="flex items-baseline gap-2 text-xs text-[#a1a1b2]">
                <span className="font-mono-tech w-5 shrink-0 text-[10px] text-[#6f7080]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-[#d8d6cf]">{track}</span>
              </li>
            ))}
          </ol>
        </details>
        <div className="mt-4 flex flex-wrap gap-2">
          {album.spotifyUrl ? (
            <a
              href={album.spotifyUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#f8f5ef] hover:border-amber-400/40 hover:text-amber-300"
            >
              Spotify
            </a>
          ) : null}
          {album.appleMusicUrl ? (
            <a
              href={album.appleMusicUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#f8f5ef] hover:border-amber-400/40 hover:text-amber-300"
            >
              Apple
            </a>
          ) : null}
          {album.audiomackUrl ? (
            <a
              href={album.audiomackUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#f8f5ef] hover:border-amber-400/40 hover:text-amber-300"
            >
              Audiomack
            </a>
          ) : null}
          {album.tidalUrl ? (
            <a
              href={album.tidalUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#f8f5ef] hover:border-amber-400/40 hover:text-amber-300"
            >
              TIDAL
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function VideoCard({ video }: { video: VideoItem }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noreferrer noopener"
      className="glass-panel glass-panel-hover group block overflow-hidden rounded-2xl"
    >
      <div className="relative aspect-video overflow-hidden bg-black">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <span className="absolute left-3 top-3">
          <Tag tone={video.category === 'Official Video' ? 'amber' : 'muted'}>{video.category}</Tag>
        </span>
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/50 backdrop-blur transition-transform group-hover:scale-110">
            <Play size={18} className="ml-0.5 text-white" fill="currentColor" />
          </span>
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-bold leading-snug text-[#f8f5ef]">{video.title}</h3>
        <p className="font-mono-tech mt-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#a1a1b2]">
          <CalendarDays size={11} /> {video.publishedAt}
        </p>
      </div>
    </a>
  );
}

export function TrackRow({ track, index }: { track: TrackItem; index: number }) {
  const link = track.spotifyUrl ?? track.youtubeUrl ?? 'https://open.spotify.com/artist/6qNRuNHSUr6OQwulCmLykn';
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className="group flex items-center gap-4 rounded-xl border border-white/6 bg-white/[0.02] px-3 py-3 transition-colors hover:border-amber-400/30 hover:bg-white/[0.05]"
    >
      <span className="font-mono-tech w-6 text-[10px] text-[#6f7080]">{String(index + 1).padStart(2, '0')}</span>
      <img
        src={track.coverUrl}
        alt=""
        loading="lazy"
        className="h-11 w-11 shrink-0 rounded-lg object-cover"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-[#f8f5ef]">{track.title}</span>
        <span className="font-mono-tech mt-0.5 block truncate text-[10px] uppercase tracking-[0.14em] text-[#a1a1b2]">
          {track.album} · {track.year}
          {track.featuring ? ` · ft. ${track.featuring}` : ''}
        </span>
      </span>
      <span className="font-mono-tech hidden text-[10px] uppercase tracking-[0.16em] text-[#6f7080] sm:block">
        {track.genre}
      </span>
      <span className="text-[#6f7080] transition-colors group-hover:text-amber-300" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

export function SocialCard({ social }: { social: SocialLinkItem }) {
  return (
    <a
      href={social.url}
      target={social.url.startsWith('mailto:') ? undefined : '_blank'}
      rel="noreferrer noopener"
      className="glass-panel glass-panel-hover group flex items-center gap-4 rounded-2xl px-4 py-4"
    >
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
        style={{
          borderColor: `${social.accentColor}55`,
          backgroundColor: `${social.accentColor}14`,
          color: social.accentColor,
        }}
      >
        <PlatformMark platform={social.platform} size={22} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-[#f8f5ef]">{social.label}</span>
        <span className="font-mono-tech mt-0.5 block truncate text-[10px] uppercase tracking-[0.14em] text-[#a1a1b2]">
          {social.handle}
        </span>
      </span>
      <span className="text-[#6f7080] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        ↗
      </span>
    </a>
  );
}

export function PhotoCard({ photo, onOpen }: { photo: PhotoItem; onOpen?: () => void }) {
  return (
    <figure className="group relative overflow-hidden rounded-2xl border border-white/8 bg-black">
      <button type="button" onClick={onOpen} className="block w-full text-left">
        <img
          src={photo.url}
          alt={photo.title}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-90" />
        <figcaption className="absolute bottom-0 left-0 right-0 p-3">
          <span className="font-mono-tech block text-[9px] uppercase tracking-[0.2em] text-amber-300/90">
            {photo.category}
          </span>
          <span className="mt-1 block text-sm font-medium text-white">{photo.title}</span>
        </figcaption>
      </button>
    </figure>
  );
}

export function TechCard({ project }: { project: TechProjectItem }) {
  return (
    <a
      href={project.repoUrl}
      target="_blank"
      rel="noreferrer noopener"
      className="glass-panel glass-panel-hover group flex flex-col rounded-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-sky-300/90">
          {project.category}
        </span>
        {project.featured ? <Tag tone="cyan">Featured</Tag> : null}
      </div>
      <h3 className="font-display mt-3 text-lg font-bold leading-snug text-[#f8f5ef]">{project.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#a1a1b2]">{project.description}</p>
      <p className="font-mono-tech mt-4 text-[10px] uppercase tracking-[0.18em] text-[#6f7080]">
        {project.language} · GitHub ↗
      </p>
    </a>
  );
}

export function UpdateCard({ update }: { update: LatestUpdateItem }) {
  return (
    <article className="glass-panel glass-panel-hover flex gap-4 rounded-2xl p-4">
      {update.imageUrl ? (
        <img
          src={update.imageUrl}
          alt=""
          loading="lazy"
          className="h-20 w-20 shrink-0 rounded-xl object-cover"
        />
      ) : null}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone={update.platform === 'GitHub' ? 'cyan' : 'amber'}>{update.platform}</Tag>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6f7080]">
            {update.date}
          </span>
        </div>
        <h3 className="font-display mt-2 text-base font-bold text-[#f8f5ef]">{update.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[#a1a1b2]">{update.summary}</p>
        {update.linkUrl ? (
          <a
            href={update.linkUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="font-mono-tech mt-2 inline-block text-[10px] uppercase tracking-[0.18em] text-amber-300 hover:underline"
          >
            {update.linkLabel ?? 'Open'} ↗
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function TeamCard({ member }: { member: TeamMemberItem }) {
  return (
    <article className="glass-panel glass-panel-hover overflow-hidden rounded-2xl">
      <div className="flex items-center gap-4 p-5">
        <img
          src={member.avatarUrl}
          alt=""
          loading="lazy"
          className="h-14 w-14 rounded-full border border-white/10 object-cover"
        />
        <div className="min-w-0">
          <Tag>{member.badge}</Tag>
          <h3 className="font-display mt-2 truncate text-base font-bold text-[#f8f5ef]">{member.name}</h3>
          {member.aka ? (
            <p className="font-mono-tech mt-0.5 truncate text-[10px] uppercase tracking-[0.14em] text-[#6f7080]">
              aka {member.aka}
            </p>
          ) : null}
        </div>
      </div>
      <div className="border-t border-white/8 px-5 py-4">
        <p className="text-sm leading-relaxed text-[#a1a1b2]">{member.bio}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {member.highlights.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-1 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#a1a1b2]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function ActingCard({ project }: { project: ActingProject }) {
  return (
    <article className="glass-panel glass-panel-hover overflow-hidden rounded-3xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-black">
        <img
          src={project.posterUrl}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060609] via-black/30 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <Tag>{project.type}</Tag>
          <Tag tone={project.status === 'Released' ? 'cyan' : 'amber'}>{project.status}</Tag>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-bold text-[#f8f5ef]">{project.title}</h3>
        <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.18em] text-amber-300/90">
          {project.role} · {project.year}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#a1a1b2]">{project.synopsis}</p>
        {project.videoUrl ? (
          <a
            href={project.videoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="font-mono-tech mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#f8f5ef] hover:text-amber-300"
          >
            <Play size={12} /> Watch
          </a>
        ) : null}
      </div>
    </article>
  );
}

export function InfoPill({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs text-[#a1a1b2]">
      {icon}
      {children}
    </span>
  );
}

export const icons = { Disc3, MapPin, Play };
