import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Upload, PlayCircle, LocateFixed } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ResultItem {
  id: string;
  name: string;
  status: "match" | "dark";
  lat: number;
  lon: number;
}


export default function ControlPanel({ vessels, onLocate }: { vessels: ResultItem[]; onLocate: (id: string) => void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const triggerUpload = () => inputRef.current?.click();

  const formatCoord = (lat: number, lon: number) => {
    const ns = lat >= 0 ? "N" : "S";
    const ew = lon >= 0 ? "E" : "W";
    const alat = Math.abs(lat).toFixed(5);
    const alon = Math.abs(lon).toFixed(5);
    return `LAT ${alat}°${ns}  LON ${alon}°${ew}`;
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    toast({ title: "Image uploaded", description: `${file.name} ready for analysis` });
  };

  const onAnalyze = () => {
    toast({ title: "Analyzing…", description: "Running detection on uploaded image" });
    // Simulate a tiny update for the demo
    setTimeout(() => {
      
      toast({ title: "Analysis complete", description: "3 vessels detected" });
    }, 900);
  };

  return (
    <aside aria-label="Control Panel" className="h-full">
      <Card className="bg-sidebar border border-sidebar-border">
        <CardHeader>
          <CardTitle className="tracking-[0.08em] text-sm text-muted-foreground">CONTROL PANEL</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-md border border-dashed border-sidebar-border p-4">
            <div className="mb-2 text-sm text-muted-foreground">[ Project MARS ]</div>
            <div className="flex items-center gap-2">
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                ref={inputRef}
                onChange={onFileChange}
              />
              <Button variant="soft" onClick={triggerUpload} aria-label="Upload satellite image">
                <Upload className="opacity-90" />
                Upload Satellite Image
              </Button>
            </div>
            {fileName && (
              <div className="mt-2 text-xs text-muted-foreground truncate" title={fileName}>
                {fileName}
              </div>
            )}
          </div>

          <Button variant="hero" className="w-full" onClick={onAnalyze} aria-label="Analyze image">
            <PlayCircle /> Analyze
          </Button>

          <Separator />
          <div className="text-sm text-muted-foreground">— Results —</div>

          <ul className="space-y-2">
            {vessels.map((r) => (
              <li key={r.id} className="flex items-center justify-between rounded-md border border-sidebar-border px-3 py-2">
                <div>
                  <span className="text-sm">{r.name}</span>
                  <div className="mt-1 text-xs retro-text text-sidebar-foreground/90">
                    {formatCoord(r.lat, r.lon)}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {r.status === "match" ? (
                    <Badge variant="success">AIS</Badge>
                  ) : (
                    <Badge variant="destructive">Dark</Badge>
                  )}
                  <Button variant="soft" size="icon" onClick={() => onLocate(r.id)} aria-label={`Locate ${r.name}`}>
                    <LocateFixed className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </aside>
  );
}
