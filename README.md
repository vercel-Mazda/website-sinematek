# Sinematek Website

This workspace contains the two parts of the site:

- nextjs-websitesinematek — the public website (Next.js + React)
- studio-websitesinematek — the Sanity Studio for managing content

The site is set up to show:

- Static sections: About, Organizations, Building Information, Library, Contact
- Dynamic sections: News and Articles
- Extra organization and building pages
- A library page that links out to an external Supabase-based database

---

## How the project works

### 1. Next.js site
The public website lives in:

- nextjs-websitesinematek/

This is the part visitors see in the browser.

Main folders:

- src/app/ — all pages and routes
- src/components/ — shared layout and reusable UI parts
- src/lib/ — site content and text data
- src/sanity/ — Sanity connection setup

The current home page is built from the app router in Next.js.

### 2. Sanity Studio
The content management system lives in:

- studio-websitesinematek/

This is where you add and edit content such as:

- About page text
- Building information
- Organization content
- News articles
- Articles

The schema definitions are in:

- studio-websitesinematek/schemaTypes/

---

## How to run it locally

### Run the website

```bash
cd nextjs-websitesinematek
npm install
npm run dev
```

Open:

- http://localhost:3000

### Run Sanity Studio

```bash
cd studio-websitesinematek
npm install
npm run dev
```

Open the local Studio URL shown in the terminal.

---

## How to update content

### Change text on the site
You can update the static text in:

- nextjs-websitesinematek/src/lib/siteContent.ts

This file contains the default text used for navigation, sections, and the sample content blocks.

### Change content in Sanity
If you want to manage content from the Studio instead of editing code directly:

1. Start Sanity Studio
2. Open the relevant document type
3. Update the fields
4. Save the content

The Next.js site will fetch that content through the Sanity client in:

- nextjs-websitesinematek/src/sanity/client.ts

---

## How to add photos

Photos are usually added through Sanity Studio using image fields.

### Option A — Add a photo field to a Sanity schema
For example, in a schema file under:

- studio-websitesinematek/schemaTypes/

add a field like this:

```ts
defineField({
  name: 'heroImage',
  title: 'Hero Image',
  type: 'image',
  options: { hotspot: true },
})
```

Then restart Sanity Studio and upload an image from the document form.

### Option B — Display the photo in the Next.js page
Once the image field exists in Sanity, you can fetch it in the Next.js page and show it with the Sanity image URL builder.

Example idea:

```ts
const imageUrl = image
  ? createImageUrlBuilder({ projectId, dataset }).image(image).url()
  : null
```

Then use it in your page with an img tag.

### Important note
The current schema already includes image support for the About and Building content. If you want images on News, Articles, or Organizations, add an image field to those schema files as well.

---

## How to add a new page

You can add a new page in two common ways:

### Option 1 — Add a simple static page
If the page is mostly text and links, create a new folder under:

- nextjs-websitesinematek/src/app/

For example, to create a new page called "Programs":

1. Create a folder named `programs`
2. Add a file named `page.tsx`
3. Use the same layout pattern as the existing pages

Example structure:

```tsx
import { SiteShell } from '@/components/site-shell'

export default function ProgramsPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-semibold text-white">Programs</h1>
        <p className="mt-4 text-slate-200">Add your page content here.</p>
      </section>
    </SiteShell>
  )
}
```

After that, the page will be available at:

- /programs

### Option 2 — Add a Sanity-managed page
If you want the page to be editable from Sanity Studio:

1. Create a new schema file in:
   - studio-websitesinematek/schemaTypes/
2. Register it in:
   - studio-websitesinematek/schemaTypes/index.ts
3. Create a page in Next.js that fetches the document with the Sanity client

Example schema pattern:

```ts
import { defineField, defineType } from 'sanity'

export const programType = defineType({
  name: 'program',
  title: 'Program',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'summary', title: 'Summary', type: 'text' }),
    defineField({ name: 'heroImage', title: 'Hero Image', type: 'image' }),
  ],
})
```

Then connect it to your page with the same Sanity fetch pattern used in the app.

### Quick rule of thumb
- Use a simple page in Next.js for one-off layout or static content.
- Use Sanity when you want the page to be editable by the content team.

---

## How to deploy to Vercel

The website is already set up for deployment.

From the Next.js folder:

```bash
cd nextjs-websitesinematek
npx vercel --prod --yes
```

This will publish the public site to Vercel.

If you want to update the Sanity Studio separately, use the Sanity deployment commands in the Studio folder.

---

## Useful files to know

- nextjs-websitesinematek/src/app/page.tsx — homepage
- nextjs-websitesinematek/src/app/organizations/page.tsx — organizations section
- nextjs-websitesinematek/src/app/building/page.tsx — building information section
- nextjs-websitesinematek/src/app/library/page.tsx — library and external database link
- nextjs-websitesinematek/src/app/news/page.tsx — news section
- nextjs-websitesinematek/src/app/articles/page.tsx — articles section
- studio-websitesinematek/schemaTypes/ — content model definitions
- nextjs-websitesinematek/src/sanity/client.ts — Sanity connection

---

## Quick tips

- Use Sanity Studio for content editing.
- Use the Next.js app for layout, design, and page routes.
- If you want more photos or richer content, add fields in Sanity first, then update the page to display them.
- If you want to connect the library section to a real Supabase database, replace the placeholder link in the library page with your live Supabase URL.

If you want, I can next help you add real photo fields and connect the pages to actual Sanity content instead of the sample text.
