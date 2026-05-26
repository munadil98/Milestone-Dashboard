export type DashboardTab = 'apps' | 'components' | 'charts' | 'maps' | 'extras';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  category: 'work' | 'personal' | 'important';
  time: string;
}

export interface MessageItem {
  id: string;
  senderName: string;
  avatarUrl: string;
  messageText: string;
  timeLabel: string;
  isUnread: boolean;
}

export interface MediaItem {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  createdDate: string;
}

export interface SocialPost {
  id: string;
  authorName: string;
  avatarUrl: string;
  postedTime: string;
  content: string;
  likes: number;
  comments: number;
  hasLiked?: boolean;
}

export interface ContactItem {
  id: string;
  name: string;
  role: string;
  email: string;
  avatarLetter: string;
  colorClass: string;
}

export interface ActivityLog {
  id: string;
  source: string;
  status: 'ACTIVE' | 'PENDING' | 'FAILED';
  timeLabel: string;
  volume: string;
}

export interface MapStation {
  id: string;
  name: string;
  type: string;
  location: string;
  stability: number;
  bandwidth: string;
  nodes: {
    id: string;
    name: string;
    status: 'Online' | 'Latency' | 'Offline';
    strength: number;
  }[];
  imageUrl: string;
}
