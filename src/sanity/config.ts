// Sanity Studio served at /studio. Editors sign in with their Sanity accounts (separate from /admin).
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, singletonTypes } from "./schemas";
import { sanityDataset, sanityProjectId } from "./env";

const singletons: [string, string][] = [["siteSettings", "Site Settings"], ["homePage", "Homepage"], ["aboutPage", "About Page"]];

export default defineConfig({
  name: "default",
  title: "Levy Contractors",
  projectId: sanityProjectId,
  dataset: sanityDataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list().title("Content").items([
          ...singletons.map(([id, title]) => S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id))),
          S.divider(),
          S.documentTypeListItem("service").title("Services"),
          S.documentTypeListItem("project").title("Projects"),
          S.documentTypeListItem("testimonial").title("Testimonials"),
        ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (t) => t.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (input, ctx) => (singletonTypes.has(ctx.schemaType) ? input.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action)) : input),
  },
});
