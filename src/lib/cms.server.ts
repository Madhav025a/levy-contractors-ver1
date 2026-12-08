// Server-only reads of published website content from Sanity (public dataset, no token).
import { createClient } from "@sanity/client";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "@/sanity/env";

export const sanity = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: false, // edits show immediately; traffic is low
  perspective: "published",
  timeout: 4000,
});
