import { createClient } from 'next-sanity'

const readToken = process.env.SANITY_API_READ_TOKEN

export const client = createClient({
  projectId: 't6d4agtm', 
  dataset: 'production',
  apiVersion:'2026-05-15',
  useCdn: process.env.NODE_ENV === 'production',
  token: readToken || undefined,
})