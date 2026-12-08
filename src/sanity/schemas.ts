// Sanity content types for the Levy Contractors website (content only — quotes stay in MySQL).
import { defineArrayMember, defineField, defineType } from "sanity";

const img = (name: string, title: string) =>
  defineField({ name, title, type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Alt text", type: "string" })] });

export const seo = defineType({
  name: "seo", title: "SEO", type: "object",
  fields: [
    defineField({ name: "title", title: "SEO title", type: "string", validation: (r) => r.max(70) }),
    defineField({ name: "description", title: "Meta description", type: "text", rows: 3, validation: (r) => r.max(170) }),
    img("ogImage", "Social share image"),
  ],
});

const seoField = defineField({ name: "seo", title: "SEO", type: "seo" });

export const siteSettings = defineType({
  name: "siteSettings", title: "Site Settings", type: "document",
  fields: [
    defineField({ name: "companyName", type: "string" }),
    img("logo", "Logo"),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "address", type: "text", rows: 3 }),
    defineField({ name: "socialLinks", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "label", type: "string" }), defineField({ name: "url", type: "url" }) ] })] }),
    defineField({ name: "footerText", type: "text", rows: 3 }),
    seoField,
  ],
});

export const homePage = defineType({
  name: "homePage", title: "Homepage", type: "document",
  fields: [
    defineField({ name: "heroEyebrow", title: "Hero small line", type: "string" }),
    defineField({ name: "heroHeadline", title: "Hero headline – line 1", type: "string" }),
    defineField({ name: "heroHeadlineLine2", title: "Hero headline – line 2", type: "string" }),
    defineField({ name: "heroAccentLine", title: "Hero headline – red line", type: "string" }),
    defineField({ name: "heroDescription", title: "Hero description", type: "text", rows: 3 }),
    defineField({ name: "heroTrustPoints", title: "Hero trust points (3)", type: "array", of: [defineArrayMember({ type: "string" })], validation: (r) => r.max(3) }),
    img("heroImage", "Hero image"),
    defineField({ name: "ctaHeadline", title: "Call-to-action headline", type: "string" }),
    defineField({ name: "ctaText", title: "Call-to-action text", type: "text", rows: 2 }),
    seoField,
  ],
});

export const aboutPage = defineType({
  name: "aboutPage", title: "About Page", type: "document",
  fields: [
    defineField({ name: "intro", title: "Company introduction", type: "text", rows: 4 }),
    defineField({ name: "story", title: "Company story", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "values", title: "Values", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "title", type: "string" }), defineField({ name: "description", type: "text", rows: 2 }) ] })] }),
    defineField({ name: "images", type: "array", of: [defineArrayMember({ type: "image", options: { hotspot: true } })] }),
    seoField,
  ],
});

export const service = defineType({
  name: "service", title: "Service", type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "summary", title: "Short description", type: "text", rows: 3 }),
    defineField({ name: "heroDescription", title: "Page hero description", type: "text", rows: 3 }),
    img("image", "Main image"),
    defineField({ name: "features", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "benefits", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "body", title: "Page content", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "order", title: "Display order", type: "number" }),
    seoField,
  ],
});

export const project = defineType({
  name: "project", title: "Project", type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({ name: "details", title: "Project details", type: "array", of: [defineArrayMember({ type: "block" })] }),
    defineField({ name: "images", type: "array", of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string" })] })] }),
    defineField({ name: "order", title: "Display order", type: "number" }),
    seoField,
  ],
});

export const testimonial = defineType({
  name: "testimonial", title: "Testimonial", type: "document",
  fields: [
    defineField({ name: "name", title: "Customer name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Title / designation", type: "string" }),
    defineField({ name: "company", type: "string" }),
    defineField({ name: "quote", title: "Testimonial", type: "text", rows: 5, validation: (r) => r.required() }),
    img("logo", "Company logo or photo"),
    defineField({ name: "order", title: "Display order", type: "number" }),
  ],
});

export const schemaTypes = [seo, siteSettings, homePage, aboutPage, service, project, testimonial];
export const singletonTypes = new Set(["siteSettings", "homePage", "aboutPage"]);
