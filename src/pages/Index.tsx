import { useEffect, useState } from "react";
import ControlPanel from "@/components/mars/ControlPanel";
import MapView from "@/components/mars/MapView";

const Index = () => {
  const initialVessels: { id: string; name: string; status: "match" | "dark"; lat: number; lon: number }[] = [
    { id: "1", name: "Vessel 01 (AIS Match)", status: "match", lat: 36.7783, lon: -122.4179 },
    { id: "2", name: "Vessel 02 (Dark)", status: "dark", lat: -12.4634, lon: 130.8456 },
    { id: "3", name: "Vessel 03 (Dark)", status: "dark", lat: 1.3521, lon: 103.8198 },
  ];
  const [vessels] = useState(initialVessels);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    // Force dark theme for the immersive UI
    document.documentElement.classList.add("dark");

    // Basic SEO for this page
    document.title = "Project MARS – Maritime Analysis UI";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Upload satellite images and analyze vessel detections on an interactive map.");
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", window.location.href);
  }, []);

  return (
    <div className="min-h-screen w-full">
      <header className="container py-8">
        <h1 className="text-3xl font-semibold tracking-tight">Project MARS – Control Center</h1>
      </header>
      <main className="container pb-12">
        <section className="grid gap-6 md:grid-cols-[360px,1fr]">
          <ControlPanel vessels={vessels} onLocate={setSelectedId} />
          <MapView vessels={vessels} selectedId={selectedId} />
        </section>
      </main>
    </div>
  );
};

export default Index;
