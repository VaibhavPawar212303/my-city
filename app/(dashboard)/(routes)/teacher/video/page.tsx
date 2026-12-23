import { notFound } from "next/navigation";
import { isOwner } from "@/lib/owner";
import { VideoStudio } from "./_components/video-studio";

// Owner-only tool for tutorial and video creation (Wan 3.0 via OpenRouter).
export default async function VideoStudioPage() {
  if (!(await isOwner())) notFound();
  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-2xl font-semibold">Video studio</h1>
      <p className="text-sm text-muted-foreground mt-1">
        Short clips for tutorials with Wan 3.0 (OpenRouter). Each run uses paid credits; 480p for 5 seconds is the cheapest.
      </p>
      <VideoStudio />
    </div>
  );
}
