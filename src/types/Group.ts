export enum GroupPrivacy {
    PUBLIC = "PUBLIC",
    PRIVATE = "PRIVATE",
    SECRET = "SECRET",
}

export enum GroupMemberRole {
    ADMIN = "ADMIN",
    MODERATOR = "MODERATOR",
    MEMBER = "MEMBER",
}

export interface GroupMemberUser {
    id: string;
    userType: string;
    profilePicUrl?: string;
    firstName?: string;
    lastName?: string;
    entityName?: string;
}

export interface GroupMember {
    _id?: string;
    joinedAt: string;
    role: GroupMemberRole;
    user: GroupMemberUser;
}

export interface Group {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    privacy: GroupPrivacy;
    profileImageUrl?: string;
    coverImageUrl?: string;
    createdAt: string;
    updatedAt: string;
    creator: GroupMemberUser;
    members: GroupMember[];
}

export enum GroupJoinRequestStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    CANCELLED = "CANCELLED",
    INVITED = "INVITED",
}

export interface GroupJoinRequest {
    id: string;
    status: GroupJoinRequestStatus;
    createdAt: string;
    updatedAt: string;
    user: GroupMemberUser;
    group: Group;
}
