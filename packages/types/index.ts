export interface User {
  id: string;
  username: string;
  displayName: string;
  email?: string;
  phone?: string;
  bio?: string;
  avatar?: string;
  slamPageTheme: string;
  privacySlam: 'PUBLIC' | 'FRIENDS' | 'CLOSE_FRIENDS' | 'CUSTOM';
  createdAt: Date;
}

export interface SlamEntry {
  id: string;
  authorId: string;
  targetId: string;
  type: 'MESSAGE' | 'PHOTO' | 'COLLAGE' | 'VOICE' | 'ANSWER' | 'STICKER';
  content?: string;
  mediaUrls: string[];
  promptId?: string;
  createdAt: Date;
}

export interface Post {
  id: string;
  authorId: string;
  content: string;
  mediaUrls: string[];
  createdAt: Date;
}
