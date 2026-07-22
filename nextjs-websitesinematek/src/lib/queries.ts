// lib/queries.ts

export const FLOOR_LIST_QUERY = `*[_type == "floor"] | order(order asc){
  _id,
  Floor,
  "slug": slug.current,
  order,
  heroImage,
  gallery,
  deskripsi
}`;

export const FLOOR_BY_SLUG = `*[_type == "floor" && slug.current == $slug][0]{
  _id,
  Floor,
  "slug": slug.current,
  order,
  heroImage,
  gallery,
  deskripsi
}`;

export const FACILITY_LIST_BY_LANTAI = `*[_type == "facility"] | order(Lantai asc, name asc){
  _id,
  name,
  description,
  Lantai,
  category,
  "slug": slug.current,
  photo,
  gallery
}`;

export const FACILITY_BY_SLUG = `*[_type == "facility" && slug.current == $slug][0]{
  _id,
  name,
  description,
  Lantai,
  "slug": slug.current,
  photo,
  gallery
}`;

export const CONTACT_QUERY = `*[_type == "contact"][0]{email, phone, address}`;