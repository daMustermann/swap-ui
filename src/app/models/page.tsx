"use client";

import { useStore } from "@/store/configStore";
import { Plus, Trash2, Edit2, Copy } from "lucide-react";
import { useState } from "react";
import ModelEditor from "./ModelEditor";

export default function ModelsPage() {
  const { config, updateModel, deleteModel } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddModel = () => {
    const newId = `model-${Date.now()}`;
    updateModel(newId, { cmd: "llama-server --port ${PORT} -m model.gguf" });
    setEditingId(newId);
  };

  const handleDuplicateModel = (id: string, modelConfig: any) => {
    const newId = `${id}-copy`;
    updateModel(newId, JSON.parse(JSON.stringify(modelConfig)));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Models</h1>
          <p className="mt-2 text-muted-foreground">
            Configure the local AI models that llama-swap will manage and proxy.
          </p>
        </div>
        <button
          onClick={handleAddModel}
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Model
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(config.models).map(([id, modelConfig]) => (
          <div
            key={id}
            className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow relative"
          >
             <div className="absolute top-4 right-4 flex space-x-2">
                 <button
                    onClick={() => handleDuplicateModel(id, modelConfig)}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    title="Duplicate Model"
                 >
                    <Copy className="h-4 w-4" />
                 </button>
                 <button
                    onClick={() => setEditingId(id)}
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    title="Edit Model"
                 >
                    <Edit2 className="h-4 w-4" />
                 </button>
                 <button
                    onClick={() => {
                        if (confirm(`Are you sure you want to delete ${id}?`)) {
                           deleteModel(id);
                        }
                    }}
                    className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                    title="Delete Model"
                 >
                    <Trash2 className="h-4 w-4" />
                 </button>
             </div>

             <div>
                <h3 className="font-semibold text-lg text-card-foreground break-all pr-24">{id}</h3>
                {modelConfig.name && <p className="text-sm text-muted-foreground mt-1">{modelConfig.name}</p>}

                <div className="mt-4 bg-secondary/30 p-3 rounded-md overflow-hidden text-xs font-mono text-muted-foreground line-clamp-3">
                   {modelConfig.cmd || "No command set"}
                </div>
             </div>

             <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {modelConfig.proxy && (
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">Proxy: {modelConfig.proxy}</span>
                )}
                {modelConfig.ttl > 0 && (
                  <span className="bg-secondary px-2 py-1 rounded">TTL: {modelConfig.ttl}s</span>
                )}
                {modelConfig.aliases && modelConfig.aliases.length > 0 && (
                  <span className="bg-secondary px-2 py-1 rounded">{modelConfig.aliases.length} aliases</span>
                )}
             </div>
          </div>
        ))}
        {Object.keys(config.models).length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed border-border rounded-lg">
            No models configured yet. Click "Add New Model" to get started.
          </div>
        )}
      </div>

      {editingId && (
        <ModelEditor
          modelId={editingId}
          initialData={config.models[editingId]}
          onSave={(newId, data) => {
             // Handle ID rename
             if (newId !== editingId) {
                deleteModel(editingId);
             }
             updateModel(newId, data);
             setEditingId(null);
          }}
          onClose={() => setEditingId(null)}
        />
      )}
    </div>
  );
}
