import { PolicyPage, policyMetadata } from "../../components/policy-page";

export const metadata = policyMetadata("hi", "privacy");

export default function HindiPrivacyPolicyPage() {
  return <PolicyPage lang="hi" policy="privacy" />;
}
