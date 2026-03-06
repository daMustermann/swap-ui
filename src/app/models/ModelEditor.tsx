import { useState } from "react";
import { X, Save } from "lucide-react";

interface Props {
  modelId: string;
  initialData: any;
  onSave: (id: string, data: any) => void;
  onClose: () => void;
}

export default function ModelEditor({
  modelId,
  initialData,
  onSave,
  onClose,
}: Props) {
  const [id, setId] = useState(modelId);
  const [data, setData] = useState(initialData || { cmd: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === "number") {
      setData({ ...data, [name]: Number(value) });
    } else if (type === "checkbox") {
      setData({ ...data, [name]: (e.target as HTMLInputElement).checked });
    } else {
      setData({ ...data, [name]: value });
    }
  };

  const handleArrayChange = (e: React.ChangeEvent<HTMLTextAreaElement>, fieldName: string) => {
    const val = e.target.value;
    setData({
      ...data,
      [fieldName]: val ? val.split("\n").map((s) => s.trim()).filter(Boolean) : [],
    });
  };

  const handleSave = () => {
    // Basic validation
    if (!id.trim()) {
      alert("Model ID cannot be empty");
      return;
    }
    if (!data.cmd?.trim()) {
      alert("Command (cmd) cannot be empty");
      return;
    }
    onSave(id, data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex h-[90vh] w-full max-w-4xl flex-col rounded-lg border border-border bg-card shadow-lg overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="text-xl font-bold">Edit Model</h2>
          <button onClick={onClose} className="rounded-md p-2 hover:bg-secondary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* General Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-border pb-2">General</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Model ID</label>
                <input
                  type="text"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="e.g. qwen-coder"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <input
                  name="name"
                  type="text"
                  value={data.name || ""}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="e.g. Qwen Coder 2.5"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <textarea
                name="description"
                value={data.description || ""}
                onChange={handleChange}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="A description for the model"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Command (cmd) <span className="text-destructive">*</span>
              </label>
              <p className="text-xs text-muted-foreground mb-1">
                The command to run to start the inference server. Use `{"${PORT}"}` for automatic port assignment.
              </p>
              <textarea
                name="cmd"
                value={data.cmd || ""}
                onChange={handleChange}
                className="flex min-h-[100px] font-mono text-xs w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="llama-server --port ${PORT} -m model.gguf"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Environment Variables (env)</label>
              <p className="text-xs text-muted-foreground mb-1">
                One per line, e.g., `CUDA_VISIBLE_DEVICES=0,1`
              </p>
              <textarea
                value={(data.env || []).join("\n")}
                onChange={(e) => handleArrayChange(e, "env")}
                className="flex min-h-[80px] font-mono text-xs w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="ENV_VAR=value"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Command Stop (cmdStop)</label>
              <p className="text-xs text-muted-foreground mb-1">
                Command to gracefully stop the model. Useful for Docker. `{"${MODEL_ID}"}` is available.
              </p>
              <input
                name="cmdStop"
                type="text"
                value={data.cmdStop || ""}
                onChange={handleChange}
                className="flex h-10 w-full font-mono text-xs rounded-md border border-input bg-background px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="docker stop ${MODEL_ID}"
              />
            </div>
          </div>

          {/* Advanced Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-border pb-2">Advanced</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Proxy</label>
                <input
                  name="proxy"
                  type="text"
                  value={data.proxy || ""}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="http://127.0.0.1:${PORT}"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">TTL (seconds)</label>
                <input
                  name="ttl"
                  type="number"
                  min="0"
                  value={data.ttl || 0}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="0 (no auto-unload)"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Aliases</label>
              <p className="text-xs text-muted-foreground mb-1">
                Alternative names for this model, one per line.
              </p>
              <textarea
                value={(data.aliases || []).join("\n")}
                onChange={(e) => handleArrayChange(e, "aliases")}
                className="flex min-h-[80px] font-mono text-xs w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="gpt-4o-mini&#10;gpt-3.5-turbo"
              />
            </div>

             <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Concurrency Limit</label>
                <input
                  name="concurrencyLimit"
                  type="number"
                  min="0"
                  value={data.concurrencyLimit || 0}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="0 (default 10)"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Check Endpoint</label>
                <input
                  name="checkEndpoint"
                  type="text"
                  value={data.checkEndpoint || ""}
                  onChange={handleChange}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="/health"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="unlisted"
                id="unlisted"
                checked={!!data.unlisted}
                onChange={handleChange}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
              />
              <label htmlFor="unlisted" className="text-sm font-medium">
                Unlisted (Hide from /v1/models response)
              </label>
            </div>

            <div className="space-y-2">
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
                placeholder="temperature, top_p, top_k"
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
            Save Model
          </button>
        </div>
      </div>
    </div>
  );
}
