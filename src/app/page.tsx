import { HomeExperience } from "@/components/site/HomeExperience";

export default function HomePage() {
  return <HomeExperience year={new Date().getFullYear()} />;
}
