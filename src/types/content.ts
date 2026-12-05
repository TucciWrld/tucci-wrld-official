export type PlatformId =
  | 'youtube'
  | 'tiktok'
  | 'instagram'
  | 'threads'
  | 'audiomack'
  | 'spotify'
  | 'appleMusic'
  | 'tidal'
  | 'github'
  | 'facebook'
  | 'whatsapp'
  | 'email';

export interface SocialLinkItem {
  id: string;
  platform: PlatformId;
  label: string;
  handle: string;
  url: string;
  stats?: string;
  category: 'streaming' | 'social' | 'tech' | 'direct';
  accentColor: string;
  featured?: boolean;
}

export interface TrackItem {
  id: string;
  title: string;
  album: string;
  year: string;
  duration?: string;
  genre?: string;
  featuring?: string;
  producer?: string;
  coverUrl: string;
  previewAudioUrl?: string;
  spotifyUrl?: string;
  appleMusicUrl?: string;
  tidalUrl?: string;
  audiomackUrl?: string;
  youtubeUrl?: string;
}

export interface AlbumItem {
  id: string;
  title: string;
  type: 'Album' | 'EP' | 'Single' | 'Mixtape';
  releaseDate: string;
  coverUrl: string;
  label: string;
  description: string;
  tracks: string[];
  audiomackUrl?: string;
  spotifyUrl?: string;
  appleMusicUrl?: string;
  tidalUrl?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  platform: 'youtube' | 'tiktok' | 'custom';
  youtubeId?: string;
  tiktokId?: string;
  url: string;
  thumbnailUrl: string;
  publishedAt: string;
  category: 'Official Video' | 'Music Release' | 'Live Rap Battle' | 'TikTok Viral' | 'Freestyle' | 'Behind the Scenes';
  views?: string;
  description?: string;
}

export interface PhotoItem {
  id: string;
  title: string;
  caption: string;
  url: string;
  category: 'Portraits' | 'Album Art' | 'Studio & Street' | 'Live & Events';
  date?: string;
  credit?: string;
}

export interface ActingProject {
  id: string;
  title: string;
  role: string;
  type: 'Feature Film' | 'Short Film' | 'Music Film' | 'Visual Narrative' | 'Upcoming';
  year: string;
  status: 'Released' | 'In Production' | 'Casting / Booking Open';
  synopsis: string;
  posterUrl: string;
  videoUrl?: string;
  director?: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  aka?: string;
  role: string;
  department: 'Founder & Artist' | 'Management' | 'Production' | 'Collective';
  bio: string;
  badge: string;
  contact?: string;
  avatarUrl?: string;
  highlights: string[];
}

export interface TechProjectItem {
  id: string;
  name: string;
  category: 'Operating System' | 'Android & Apps' | 'AI & Tools' | 'Games' | 'Music Web';
  language: string;
  description: string;
  repoUrl: string;
  featured?: boolean;
}

export interface LatestUpdateItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  platform: 'NFR Troup ©' | 'YouTube' | 'Spotify' | 'Threads' | 'TikTok' | 'Instagram' | 'GitHub';
  tag: string;
  imageUrl?: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  location: string;
  description: string;
}

export interface ArtistProfileData {
  artistName: string;
  legalName: string;
  aliases: string[];
  headline: string;
  subheadline: string;
  roles: string[];
  birthDate: string;
  birthPlace: string;
  location: string;
  parents: {
    mother: string;
    father: string;
  };
  email: string;
  labelName: string;
  manager: {
    name: string;
    aka: string;
    role: string;
  };
  producers: Array<{
    name: string;
    aka?: string;
    specialty: string;
  }>;
  shortBio: string;
  fullBio: string[];
  quote: string;
  heroImage: string;
  secondaryPortrait: string;
  bannerImage: string;
  stats: Array<{
    label: string;
    value: string;
    subtext: string;
  }>;
}

export interface SiteContent {
  version: string;
  lastUpdated: string;
  profile: ArtistProfileData;
  socials: SocialLinkItem[];
  albums: AlbumItem[];
  tracks: TrackItem[];
  videos: VideoItem[];
  photos: PhotoItem[];
  acting: ActingProject[];
  labelRoster: TeamMemberItem[];
  techProjects: TechProjectItem[];
  latestUpdates: LatestUpdateItem[];
  timeline: TimelineItem[];
}
