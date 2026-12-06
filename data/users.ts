// Public demo accounts published on the login page of saucedemo.com.
// Real projects read credentials from environment variables or a secret store.
export const PASSWORD = process.env.DEMO_PASSWORD ?? 'secret_sauce';

export const users = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
  error: 'error_user',
  visual: 'visual_user',
} as const;

export type UserKey = keyof typeof users;
