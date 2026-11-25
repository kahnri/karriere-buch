import React from "react";
import type { Metadata } from "next";
import { KuendigenClient } from "@/components/career-hub/KuendigenClient";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Verträge hier kündigen (§ 312k BGB)",
  description:
    "Online-Kündigung für Career OS Pro gemäß § 312k BGB in zwei Schritten ohne Login.",
  alternates: { canonical: `${SITE_URL}/kuendigen` },
};

export default function KuendigenPage() {
  return <KuendigenClient />;
}
