export enum PostStatus {
    ARCHIVED = "ARCHIVED",
    PUBLISHED = "PUBLISHED",
}

export interface MediaItem {
    type: string;
    url: string;
}

export interface Post {
    id: string;
    content: string;
    status: PostStatus;
    media?: MediaItem[];
    author: any; // We can use User type here, but circular dependency might occur. Using any for simplicity for now.
    likesCount: number;
    commentsCount: number;
    viewsCount: number;
    sharesCount: number;
    createdAt: string;
    updatedAt: string;
    isLiked?: boolean;
    isBookmarked?: boolean;
}
