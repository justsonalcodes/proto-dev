import { HeroStage } from "@/app/(landing)/HeroStage";
import { AnnouncementDialog } from "@/components/AnnouncementDialog";

export default function Home() {
  return (
    <main>
      <HeroStage />
      <AnnouncementDialog />
    </main>
  );
}
