export enum CommentStatus {
    ACTIVE = "ACTIVE",
    DELETED = "DELETED",
}

export interface CommentAuthor {
    id: string;
    userType: string;
    profilePicUrl?: string;
    firstName?: string;
    lastName?: string;
    entityName?: string;
}

export interface Comment {
    id: string;
    content: string;
    status: CommentStatus;
    commentsCount: number;
    createdAt: string;
    updatedAt: string;
    author: CommentAuthor;
}
