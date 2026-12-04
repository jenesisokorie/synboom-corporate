import type { Metadata } from "next";
import { SpecsDeleteAccountContent } from "@/src/components/legal/SpecsDeleteAccountContent";

export const metadata: Metadata = {
  title: {
    absolute: "Specs Account & Data Deletion | Synboom Limited",
  },
  description:
    "Learn how to permanently delete your Specs account and associated data, request deletion by email, and review Synboom Limited's data retention policy.",
  alternates: {
    canonical: "/specs/delete-account",
  },
};

export default function SpecsDeleteAccountAliasPage() {
  return <SpecsDeleteAccountContent />;
}
