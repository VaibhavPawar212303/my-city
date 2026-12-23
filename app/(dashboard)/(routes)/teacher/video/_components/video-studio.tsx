"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const POLL_MS = 15000;
const MAX_POLLS = 60; // 15 minutes, as in the original script
const DONE = ["completed", "failed", "cancelled", "expired"];
const JOB_KEY = "dappled-video-job"; // keeps polling the same job after a page reload

type Job = { id: string; status: string; error?: string | null };

const select = "border rounded-md px-2 py-1.5 text-sm bg-background";

export function VideoStudio() {
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState(5);
  const [resolution, setResolution] = useState("480p");
  const [aspect, setAspect] = useState("16:9");
  const [job, setJob] = useState<Job | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const id = localStorage.getItem(JOB_KEY);
    if (id) setJob({ id, status: "checking" });
  }, []);

  useEffect(() => {
    if (!job || DONE.includes(job.status)) return;
    let polls = 0;
    const timer = setInterval(async () => {
      polls += 1;
      const res = await fetch(`/api/video/${job.id}`).catch(() => null);
      const data = res?.ok ? await res.json() : null;
      if (data?.status) setJob((j) => (j?.id === job.id ? { ...j, status: data.status, error: data.error } : j));
      if (DONE.includes(data?.status)) clearInterval(timer);
      else if (polls >= MAX_POLLS) {
        clearInterval(timer);
        setError("Still not finished after 15 minutes. Reload the page to keep checking.");
      }
    }, job.status === "checking" ? 1000 : POLL_MS);
    return () => clearInterval(timer);
  }, [job?.id, job?.status === "checking"]); // eslint-disable-line react-hooks/exhaustive-deps

  async function submit() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, duration, resolution, aspect_ratio: aspect }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? `Submit failed (${res.status})`);
      localStorage.setItem(JOB_KEY, data.id);
      setJob({ id: data.id, status: data.status });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Submit failed");
    } finally {
      setSubmitting(false);
    }
  }

  function clear() {
    localStorage.removeItem(JOB_KEY);
    setJob(null);
    setError("");
  }

  const running = !!job && !DONE.includes(job.status);

  return (
    <div className="mt-6 space-y-4">
      <label className="block text-sm font-medium" htmlFor="video-prompt">Prompt</label>
      <Textarea
        id="video-prompt"
        rows={4}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="A friendly robot running automated tests on a laptop in a cozy office, smooth camera pan"
      />
      <div className="flex flex-wrap gap-3 items-center text-sm">
        <label>Length <select className={select} value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
          <option value={5}>5 s</option><option value={10}>10 s</option>
        </select></label>
        <label>Quality <select className={select} value={resolution} onChange={(e) => setResolution(e.target.value)}>
          <option>480p</option><option>720p</option><option>1080p</option>
        </select></label>
        <label>Shape <select className={select} value={aspect} onChange={(e) => setAspect(e.target.value)}>
          <option value="16:9">16:9 (YouTube)</option><option value="9:16">9:16 (Shorts, Reels)</option><option value="1:1">1:1</option>
        </select></label>
        <Button onClick={submit} disabled={submitting || running || !prompt.trim()}>
          {submitting ? "Submitting…" : "Generate video"}
        </Button>
      </div>

      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

      {job && (
        <div className="border rounded-md p-4 space-y-3" aria-live="polite">
          <p className="text-sm">
            Job <code className="text-xs">{job.id}</code>: <strong>{job.status}</strong>
            {running && " (checking every 15 seconds; usually takes a few minutes)"}
            {job.error && ` — ${typeof job.error === "string" ? job.error : JSON.stringify(job.error)}`}
          </p>
          {job.status === "completed" && (
            <>
              <video src={`/api/video/${job.id}/content`} controls className="w-full rounded-md" />
              <a className="text-sm underline" href={`/api/video/${job.id}/content?download`}>Download MP4</a>
            </>
          )}
          {!running && <Button variant="outline" size="sm" onClick={clear}>Clear</Button>}
        </div>
      )}
    </div>
  );
}
