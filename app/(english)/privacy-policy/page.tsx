import { PolicyPage, policyMetadata } from "../../components/policy-page";

export const metadata = policyMetadata("en", "privacy");

export default function PrivacyPolicyPage() {
  return <PolicyPage lang="en" policy="privacy" />;
}
