import { createPagesAuthHandler } from '@agentcore/website-auth/cloudflare-pages';
export const onRequest = createPagesAuthHandler({
  appSlug: 'coffeeframe',
  bindingName: 'AUTH_SUPABASE_APP'
});
