import { PolicyPage, policyMetadata } from "../../components/policy-page";

export const metadata = policyMetadata("en", "terms");

export default function TermsAndConditionsPage() {
  return <PolicyPage lang="en" policy="terms" />;
}
