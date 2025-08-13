import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, PlayCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ResultItem {
  id: string;
  name: string;
  status: "match" | "dark";
}

const initialResults: ResultItem[] = [
  { id: "1", name: "Vessel 01 (AIS Match)", status: "match" },
  { id: "2", name: "Vessel 02 (Dark)", status: "dark" },
  { id: "3", name: "Vessel 03 (Dark)", status: "dark" },
];

export default function ControlPanel() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [results, setResults] = useState<ResultItem[]>(initialResults);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});

  const triggerUpload = () => inputRef.current?.click();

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
      setResults((r) => r);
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
            {results.map((r) => (
              <li key={r.id} className="flex items-center justify-between rounded-md border border-sidebar-border px-3 py-2">
                <span className="text-sm">{r.name}</span>
                <Checkbox
                  checked={!!selectedIds[r.id]}
                  onCheckedChange={(v) => setSelectedIds((s) => ({ ...s, [r.id]: !!v }))}
                  aria-label={`Select ${r.name}`}
                />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </aside>
  );
}
