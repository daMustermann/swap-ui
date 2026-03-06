"use client";

import { useStore } from "@/store/configStore";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

export default function HooksPage() {
  const { config, setConfig } = useStore();
  const preload = config.hooks?.on_startup?.preload || [];
  const [newPreload, setNewPreload] = useState("");

  const handleAddPreload = () => {
    if (newPreload && !preload.includes(newPreload)) {
      setConfig({
        hooks: {
          on_startup: {
            preload: [...preload, newPreload],
          },
        },
      });
      setNewPreload("");
    }
  };

  const handleRemovePreload = (modelId: string) => {
    setConfig({
      hooks: {
        on_startup: {
          preload: preload.filter((m) => m !== modelId),
        },
      },
    });
  };

  const allModelIds = Object.keys(config.models || {});

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Hooks</h1>
        <p className="mt-2 text-muted-foreground">
          Configure actions to perform on specific events, like startup.
        </p>
      </div>

      <div className="space-y-6 rounded-lg border border-border bg-card p-6 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold leading-none mb-2 block">
            On Startup Preload
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            A list of model IDs to load automatically on startup. When preloading
            multiple models, define a group for them to prevent swapping.
          </p>

          <div className="space-y-4 max-w-md">
            <div className="flex space-x-2">
              <select
                value={newPreload}
                onChange={(e) => setNewPreload(e.target.value)}
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select a model...</option>
                {allModelIds.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
              <button
                onClick={handleAddPreload}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 whitespace-nowrap"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add
              </button>
            </div>

            {preload.length > 0 && (
              <ul className="space-y-2">
                {preload.map((modelId) => (
                  <li
                    key={modelId}
                    className="flex items-center justify-between rounded-md border border-border bg-secondary/50 px-3 py-2"
                  >
                    <span className="text-sm font-medium text-secondary-foreground">{modelId}</span>
                    <button
                      onClick={() => handleRemovePreload(modelId)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      title="Remove model from preload"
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
