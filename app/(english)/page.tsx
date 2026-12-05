import { PublicHome } from "../components/public-home";
import { homeMetadata } from "../lib/seo";

export const metadata = homeMetadata("en");

export default function Home() {
  return <PublicHome lang="en" />;
}
