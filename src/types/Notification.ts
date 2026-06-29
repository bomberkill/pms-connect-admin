export enum NotificationType {
    NEW_FOLLOWER = "NEW_FOLLOWER",
    CONNECTION_REQUEST = "CONNECTION_REQUEST",
    CONNECTION_ACCEPTED = "CONNECTION_ACCEPTED",
    POST_LIKE = "POST_LIKE",
    COMMENT_LIKE = "COMMENT_LIKE",
    POST_COMMENT = "POST_COMMENT",
    GROUP_JOIN_REQUEST = "GROUP_JOIN_REQUEST",
    GROUP_JOIN_REQUEST_ACCEPTED = "GROUP_JOIN_REQUEST_ACCEPTED",
    GROUP_INVITATION = "GROUP_INVITATION",
}

export interface NotificationUser {
    id: string;
    userType: string;
    profilePicUrl?: string;
    firstName?: string;
    lastName?: string;
    entityName?: string;
}

export interface NotificationItem {
    id: string;
    sender: NotificationUser;
    recipient: NotificationUser;
    type: NotificationType;
    read: boolean;
    createdAt: string;
    message: string;
    entityId?: string;
}
