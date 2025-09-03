/**
 * GraphQL Enums from API related to Admin Users
 */

export enum AdminRoleGQL {
  SUPER_ADMIN = 'SUPER_ADMIN',
  CONTENT_MODERATOR = 'CONTENT_MODERATOR',
  USER_MANAGER = 'USER_MANAGER',
  SUPPORT_AGENT = 'SUPPORT_AGENT',
}

/**
 * Admin User Type (corresponds to AdminUser in GraphQL)
 */
export interface AdminUser {
  _id: string;
  email: string;
  name: string;
  roles: AdminRoleGQL[];
  isActive: boolean;
  lastLoginAt?: string; // GraphQLISODateTime
  failedLoginAttempts: number;
  isLockedOut: boolean;
  permissions: string[];
  createdAt: string;     // GraphQLISODateTime
  updatedAt: string;     // GraphQLISODateTime
}

/**
 * Input types (DTOs) for Admin Users - useful for forms
 */

export interface CreateAdminUserInput {
  email: string;
  password: string;
  name: string;
  roles?: AdminRoleGQL[];
  isActive?: boolean;
  permissions?: string[];
}
  
  // Based on backend: PartialType(OmitType(CreateAdminUserInput, ['password'] as const))
  export type UpdateAdminUserInput = Partial<Omit<CreateAdminUserInput, 'password'>>;
  
  export interface AdminLoginInput {
    email: string;
    password: string;
  }
  
  export interface AdminLoginResponse {
    accessToken: string;
  }

  export interface VerifyAdminTokenInput {
    token: string;
  }

// You can define DTO types here like CreateAdminUserInput, UpdateAdminUserInput, etc.
// Example: export type CreateAdminUserInput = Omit<AdminUser, '_id' | 'createdAt' | 'updatedAt' | 'lastLoginAt' | 'failedLoginAttempts' | 'isLockedOut'> & { password?: string };