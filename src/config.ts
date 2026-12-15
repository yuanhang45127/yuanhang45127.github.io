export { profile } from './site-copy';

export const roleKeys = ['llm', 'algo', 'embedded'] as const;
export type RoleKey = (typeof roleKeys)[number];
