import { redirect } from "next/navigation";
import { CapitalView } from "@/components/home/CapitalView";
import { SiteHome } from "@/components/home/SiteHome";

export const metadata = {
  title: { absolute: "North Echo" },
  description:
    "North Echo is an investment firm focused on the compute infrastructure behind AI. We work across equity, private credit, and advisory.",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ audience?: string }>;
}) {
  const { audience } = await searchParams;
  if (audience === "capacity") redirect("/capacity");

  return (
    <SiteHome>
      <CapitalView />
    </SiteHome>
  );
}
