import LiveSiteFrame from "@/components/LiveSiteFrame";
import { PortfolioClient } from "@/components/PortfolioClient";
import { fetchPortfolioSnapshot } from "@/lib/api";

export const revalidate = 60;

export default async function HomePage() {
  const { profile, projects, assets } = await fetchPortfolioSnapshot();

  return <PortfolioClient profile={profile} projects={projects} assets={assets} />;
}
