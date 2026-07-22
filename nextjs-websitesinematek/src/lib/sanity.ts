import { createClient } from 'next-sanity';

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // server-side: use false if you need up-to-date data
  token: process.env.SANITY_API_TOKEN, // server-only token
};

export const sanityClient = createClient(sanityConfig);