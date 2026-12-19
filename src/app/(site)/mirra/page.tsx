import { pageMeta } from "@/lib/seo";
import { MIRRA_DESCRIPTION } from "@/data/mirra";
import MirraPage from "./client";

const TITLE = "MIRRA — Android Screen Mirroring for Streamers | ESYSTEMLK";

export const metadata = pageMeta({
  title: TITLE,
  description: MIRRA_DESCRIPTION,
  ogTitle: TITLE,
  ogDescription: MIRRA_DESCRIPTION,
  url: "https://www.esystemlk.com/mirra",
});

export default MirraPage;
