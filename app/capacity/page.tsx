import { CapacityView } from "@/components/home/CapacityView";
import { SiteHome } from "@/components/home/SiteHome";

export const metadata = {
  title: "Capacity",
  description:
    "We deploy the cluster behind production workloads. Bare metal access for inference and training.",
};

export default function CapacityPage() {
  return (
    <SiteHome active="capacity">
      <CapacityView />
    </SiteHome>
  );
}
