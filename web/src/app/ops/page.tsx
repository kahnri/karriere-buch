import React from "react";
import type { Metadata } from "next";
import { OpsCockpitClient } from "@/components/career-hub/OpsCockpitClient";

export const metadata: Metadata = {
  title: "Operations & Live-Status",
  robots: { index: false, follow: false },
};

export default function OpsPage() {
  return <OpsCockpitClient />;
}
