import { PolicyPage, policyMetadata } from "../../components/policy-page";

export const metadata = policyMetadata("hi", "terms");

export default function HindiTermsAndConditionsPage() {
  return <PolicyPage lang="hi" policy="terms" />;
}
