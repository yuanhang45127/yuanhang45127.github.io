export { profile } from './site-copy';

export const roleKeys = ['llm', 'embedded'] as const;
export type RoleKey = (typeof roleKeys)[number];
