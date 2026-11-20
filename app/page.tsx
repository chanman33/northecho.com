import { Suspense } from "react";
import { CapitalView } from "@/components/home/CapitalView";
import { CapacityView } from "@/components/home/CapacityView";
import { SiteHome } from "@/components/home/SiteHome";

export default function HomePage() {
  return (
    <Suspense>
      <SiteHome capacity={<CapacityView />} capital={<CapitalView />} />
    </Suspense>
  );
}
