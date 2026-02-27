export declare const ROLES: {
    readonly ADMIN: "admin";
    readonly USER: "user";
    readonly MODERATOR: "moderator";
};
export type RoleName = (typeof ROLES)[keyof typeof ROLES];
