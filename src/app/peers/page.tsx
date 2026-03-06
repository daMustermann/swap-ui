"use client";

import { useStore } from "@/store/configStore";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { useState } from "react";
import PeerEditor from "./PeerEditor";

export default function PeersPage() {
  const { config, updatePeer, deletePeer } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddPeer = () => {
    const newId = `peer-${Date.now()}`;
    updatePeer(newId, {
      proxy: "http://example.com/api",
      models: [],
    });
    setEditingId(newId);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Peers</h1>
          <p className="mt-2 text-muted-foreground">
            Configure remote peers (another llama-swap or any OpenAI API
            compatible server) to route requests to.
          </p>
        </div>
        <button
          onClick={handleAddPeer}
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Peer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(config.peers).map(([id, peerConfig]) => (
          <div
            key={id}
            className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow relative"
          >
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={() => setEditingId(id)}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                title="Edit Peer"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  if (confirm(`Are you sure you want to delete peer ${id}?`)) {
                    deletePeer(id);
                  }
                }}
                className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                title="Delete Peer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-card-foreground pr-16 truncate">
                {id}
              </h3>
              <div className="mt-2 text-sm text-muted-foreground truncate">
                Proxy: {peerConfig.proxy}
              </div>
              {peerConfig.apiKey && (
                <div className="mt-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded w-max">
                  Requires API Key
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Served Models ({peerConfig.models?.length || 0})
              </span>
              <ul className="mt-2 space-y-1">
                {(peerConfig.models || []).slice(0, 3).map((model: string) => (
                  <li key={model} className="text-sm font-mono truncate text-card-foreground">
                    • {model}
                  </li>
                ))}
                {(peerConfig.models?.length || 0) > 3 && (
                  <li className="text-sm text-muted-foreground">
                    ...and {peerConfig.models.length - 3} more
                  </li>
                )}
                {(!peerConfig.models || peerConfig.models.length === 0) && (
                   <li className="text-sm italic text-muted-foreground">No models</li>
                )}
              </ul>
            </div>
          </div>
        ))}
        {Object.keys(config.peers).length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed border-border rounded-lg">
            No peers configured yet. Click "Add New Peer" to get started.
          </div>
        )}
      </div>

      {editingId && (
        <PeerEditor
          peerId={editingId}
          initialData={config.peers[editingId]}
          onSave={(newId, data) => {
            if (newId !== editingId) {
              deletePeer(editingId);
            }
            updatePeer(newId, data);
            setEditingId(null);
          }}
          onClose={() => setEditingId(null)}
        />
      )}
    </div>
  );
}
