import { useState } from "react";
import { X, Save } from "lucide-react";

interface Props {
  peerId: string;
  initialData: any;
  onSave: (id: string, data: any) => void;
  onClose: () => void;
}

export default function PeerEditor({
  peerId,
  initialData,
  onSave,
  onClose,
}: Props) {
  const [id, setId] = useState(peerId);
  const [data, setData] = useState({
    proxy: "",
    apiKey: "",
    models: [] as string[],
    filters: { stripParams: "" },
    ...initialData,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleArrayChange = (e: React.ChangeEvent<HTMLTextAreaElement>, fieldName: string) => {
    const val = e.target.value;
    setData({
      ...data,
      [fieldName]: val ? val.split("\n").map((s) => s.trim()).filter(Boolean) : [],
    });
  };

  const handleSave = () => {
    if (!id.trim()) {
      alert("Peer ID cannot be empty");
      return;
    }
    if (!data.proxy?.trim()) {
      alert("Proxy URL cannot be empty");
      return;
    }
    onSave(id, data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex h-auto max-h-[90vh] w-full max-w-2xl flex-col rounded-lg border border-border bg-card shadow-lg overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="text-xl font-bold">Edit Peer</h2>
          <button onClick={onClose} className="rounded-md p-2 hover:bg-secondary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Peer ID</label>
              <input
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="e.g. openrouter"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Proxy URL <span className="text-destructive">*</span>
              </label>
              <p className="text-xs text-muted-foreground mb-1">
                A valid base URL to proxy requests to (e.g., https://openrouter.ai/api).
              </p>
              <input
                name="proxy"
                type="url"
                value={data.proxy || ""}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="https://api.openai.com/v1"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">API Key (Optional)</label>
              <p className="text-xs text-muted-foreground mb-1">
                A string key injected into Authorization and x-api-key headers. Can be a macro like `${`{env.OPENROUTER_API_KEY}`}`.
              </p>
              <input
                name="apiKey"
                type="text"
                value={data.apiKey || ""}
                onChange={handleChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="sk-..."
              />
            </div>

            <div className="space-y-2 pt-4 border-t border-border">
              <label className="text-sm font-medium">Served Models</label>
              <p className="text-xs text-muted-foreground mb-1">
                A list of models served by this peer, one per line.
              </p>
              <textarea
                value={(data.models || []).join("\n")}
                onChange={(e) => handleArrayChange(e, "models")}
                className="flex min-h-[120px] font-mono text-xs w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="meta-llama/llama-3.1-8b-instruct&#10;openai/gpt-4o"
              />
            </div>

            <div className="space-y-2 pt-4 border-t border-border">
              <label className="text-sm font-medium">Filters (stripParams)</label>
               <p className="text-xs text-muted-foreground mb-1">
                Comma separated list of parameters to remove from request.
              </p>
              <input
                type="text"
                value={data.filters?.stripParams || ""}
                onChange={(e) => setData({
                    ...data,
                    filters: { ...data.filters, stripParams: e.target.value }
                })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="temperature, top_p"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-2 border-t border-border bg-card p-6">
          <button
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          >
            <Save className="mr-2 h-4 w-4" />
            Save Peer
          </button>
        </div>
      </div>
    </div>
  );
}
