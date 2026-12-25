export interface MomentItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  blessing: string;
  storyNote: string;
  defaultImage: string;
  imageAlt: string;
}

export type RelationGroup = '가족' | '친지' | '이모·삼촌' | '친구';

export interface GuestbookEntry {
  id: string;
  name: string;
  relation: RelationGroup;
  message: string;
  createdAt: string;
  pinned?: boolean;
}

export interface GrowthItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  caption: string;
  defaultImage: string;
  imageAlt: string;
}

export interface FamilyPartyPhoto {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  caption: string;
  defaultImage: string;
  imageAlt: string;
}

export interface GrowthVideo {
  src: string;
  poster: string;
  title: string;
  shortTag: string;
  caption: string;
}

export interface SocialLinksConfig {
  youtubeShortsUrl: string;
  instagramUrl: string;
}

export type SocialPlatform = 'youtube' | 'instagram';

export interface FeaturedSocialLink {
  id: string;
  platform: SocialPlatform;
  tag: string;
  title: string;
  url: string;
}
