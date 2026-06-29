export enum ConnectionRequestStatus {
    PENDING = "PENDING",
    ACCEPTED = "ACCEPTED",
    DECLINED = "DECLINED",
    CANCELLED = "CANCELLED",
    TERMINATED = "TERMINATED",
}

export interface ConnectionRequestUser {
    id: string;
    userType: string;
    profilePicUrl?: string;
    firstName?: string;
    lastName?: string;
    entityName?: string;
}

export interface ConnectionRequest {
    id: string;
    requester: ConnectionRequestUser;
    recipient: ConnectionRequestUser;
    status: ConnectionRequestStatus;
    createdAt: string;
    updatedAt: string;
}
