// Builds the content editor into public/studio (served at /studio): `npx sanity build public/studio -y`
import { defineCliConfig } from "sanity/cli";
export default defineCliConfig({ api: { projectId: "1ycyuyrd", dataset: "production" }, project: { basePath: "/studio" } });
