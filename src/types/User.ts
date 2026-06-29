import { Location } from "./Location";

/**
 * GraphQL Enums from API related to Users
 */

export enum UserTypeGQL {
    INDIVIDUAL = 'INDIVIDUAL',
    LEGAL_ENTITY = 'LEGAL_ENTITY',
}

export enum AccountStatusGQL {
    ACTIVE = 'ACTIVE',
    PENDING_VERIFICATION = 'PENDING_VERIFICATION',
    SUSPENDED = 'SUSPENDED',
    DEACTIVATED = 'DEACTIVATED',
}

export enum SpecialityGQL {
    CARDIOLOGY = 'CARDIOLOGY',
    NURSING = 'NURSING',
    BIOMEDICAL_TECHNICIAN = 'BIOMEDICAL_TECHNICIAN',
    HEALTH_ASSISTANT = 'HEALTH_ASSISTANT',
    GENERAL_MEDICINE = 'GENERAL_MEDICINE',
    PEDIATRICS = 'PEDIATRICS',
    ONCOLOGY = 'ONCOLOGY',
    // Add other specialities as needed from your API
}

export enum EntityTypeGQL {
    HOSPITAL = 'HOSPITAL',
    CLINIC = 'CLINIC',
    LABORATORY = 'LABORATORY',
    PHARMACEUTICAL_COMPANY = 'PHARMACEUTICAL_COMPANY',
    MEDICAL_ASSOCIATION = 'MEDICAL_ASSOCIATION',
    HEALTH_TRAINING_INSTITUTION = 'HEALTH_TRAINING_INSTITUTION',
    // Add other entity types as needed from your API
}

/**
 * Nested Object Types for Users
 */

export interface ProfessionalAccreditation {
    accreditationType: string;
    referenceNumber?: string;
    documentUrl?: string;
    issueDate?: string; // GraphQLISODateTime typically comes as string
    expirationDate?: string; // GraphQLISODateTime typically comes as string
    issuingAuthority?: string;
}

/**
 * Base User Interface (corresponds to the User InterfaceType in GraphQL)
 * We'll use a discriminated union for IndividualUser and LegalEntityUser
 */
interface BaseUser {
    id: string; // GraphQL ID
    _id?: string; // MongoDB ObjectId (keep for compatibility if needed, but prefer id)
    firebaseUid: string;
    email: string;
    phoneNumber: string; // Added
    slug: string;        // Added
    userType: UserTypeGQL;
    professionalAccreditation?: ProfessionalAccreditation[];
    profilePicUrl?: string;
    coverPicUrl?: string;
    bio?: string;
    location?: Location;
    websiteUrl?: string;
    accountStatus: AccountStatusGQL;
    connections: string[]; // Array of user IDs
    followers: string[];   // Array of user IDs
    following: string[];   // Array of user IDs
    blockedUsers: string[];// Array of user IDs
    fcmTokens: string[];   // Added
    language: string;      // Added
    providers: string[];   // Added
    createdAt: string;     // GraphQLISODateTime
    updatedAt: string;     // GraphQLISODateTime
    lastLoginAt?: string;  // GraphQLISODateTime
}

export interface IndividualUser extends BaseUser {
    userType: UserTypeGQL.INDIVIDUAL;
    firstName: string;
    lastName: string;
    speciality: SpecialityGQL;
    professionalTitle?: string;
}

export interface LegalEntityUser extends BaseUser {
    userType: UserTypeGQL.LEGAL_ENTITY;
    entityName: string;
    entityType: EntityTypeGQL;
}

export type User = IndividualUser | LegalEntityUser;

export interface CreateUserInput {
    email: string;
    userType: UserTypeGQL;
    phoneNumber: string; // Added
    profilePicUrl?: string;
    coverPicUrl?: string;
    bio?: string;
    location?: Location;
    websiteUrl?: string;
    professionalAccreditation?: ProfessionalAccreditation[];
    providers: string[]; // Added

    // Fields specific to IndividualUser (only include if userType is INDIVIDUAL)
    firstName?: string;
    lastName?: string;
    speciality?: SpecialityGQL;
    professionalTitle?: string;

    // Fields specific to LegalEntityUser (only include if userType is LEGAL_ENTITY)
    entityName?: string;
    entityType?: EntityTypeGQL;
}

export interface UpdateAccountStatusInput {
    userId: string;
    accountStatus: AccountStatusGQL;
}

export interface GetAllUsersArgsType {
    skip?: number;
    limit?: number;
    userType?: UserTypeGQL;
    // Add other filter/sort arguments if your API supports them
};
