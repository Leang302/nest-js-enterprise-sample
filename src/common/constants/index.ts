export const API_VERSIONS = ['1'] as const;
export type ApiVersion = (typeof API_VERSIONS)[number];
