"use client";

import { useStore } from "@/store/configStore";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { config, setConfig } = useStore();
  const [newKey, setNewKey] = useState("");

  const handleAddApiKey = () => {
    if (newKey && !config.apiKeys.includes(newKey)) {
      setConfig({ apiKeys: [...config.apiKeys, newKey] });
      setNewKey("");
    }
  };

  const handleRemoveApiKey = (key: string) => {
    setConfig({ apiKeys: config.apiKeys.filter((k) => k !== key) });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Global Settings</h1>
        <p className="mt-2 text-muted-foreground">
          Configure general behavior for llama-swap.
        </p>
      </div>

      <div className="space-y-6 rounded-lg border border-border bg-card p-6 shadow-sm">
        <div>
          <label className="text-sm font-medium leading-none mb-2 block">
            Log to Stdout
          </label>
          <p className="text-sm text-muted-foreground mb-4">
            Controls what is logged to stdout.
          </p>
          <select
            value={config.logToStdout}
            onChange={(e) =>
              setConfig({
                logToStdout: e.target.value as
                  | "proxy"
                  | "upstream"
                  | "both"
                  | "none",
              })
            }
            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 max-w-xs"
          >
            <option value="proxy">proxy (llama-swap logs)</option>
            <option value="upstream">upstream (inference server logs)</option>
            <option value="both">both</option>
            <option value="none">none</option>
          </select>
        </div>

        <div className="pt-6 border-t border-border">
          <label className="text-sm font-medium leading-none mb-2 block">
            API Keys
          </label>
          <p className="text-sm text-muted-foreground mb-4">
            Require an API key when making requests to inference endpoints. When
            empty, authorization will not be checked.
          </p>

          <div className="space-y-4 max-w-md">
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="sk-your-api-key"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddApiKey()}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 flex-1"
              />
              <button
                onClick={handleAddApiKey}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add
              </button>
            </div>

            {config.apiKeys.length > 0 && (
              <ul className="space-y-2">
                {config.apiKeys.map((key) => (
                  <li
                    key={key}
                    className="flex items-center justify-between rounded-md border border-border bg-secondary/50 px-3 py-2"
                  >
                    <span className="text-sm font-mono truncate mr-2 text-secondary-foreground">{key}</span>
                    <button
                      onClick={() => handleRemoveApiKey(key)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      title="Remove key"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
