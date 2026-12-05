import { PublicHome } from "../components/public-home";
import { homeMetadata } from "../lib/seo";

export const metadata = homeMetadata("hi");

export default function HindiHome() {
  return <PublicHome lang="hi" />;
}
