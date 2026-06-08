import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'preetham-ai-portfolio-8zsc5msd',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_ONXhawpcWjP-Lsd2j_X7Y_n_IZO41Muq',
  authRequired: false,
  auth: { mode: 'managed' },
})
