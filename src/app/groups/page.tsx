"use client";

import { useStore } from "@/store/configStore";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { useState } from "react";
import GroupEditor from "./GroupEditor";

export default function GroupsPage() {
  const { config, updateGroup, deleteGroup } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleAddGroup = () => {
    const newId = `group-${Date.now()}`;
    updateGroup(newId, {
      swap: true,
      exclusive: true,
      persistent: false,
      members: [],
    });
    setEditingId(newId);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Groups</h1>
          <p className="mt-2 text-muted-foreground">
            Group models together to control concurrent loading and unloading
            behaviors.
          </p>
        </div>
        <button
          onClick={handleAddGroup}
          className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Group
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(config.groups).map(([id, groupConfig]) => (
          <div
            key={id}
            className="flex flex-col justify-between rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow relative"
          >
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={() => setEditingId(id)}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                title="Edit Group"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  if (confirm(`Are you sure you want to delete ${id}?`)) {
                    deleteGroup(id);
                  }
                }}
                className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                title="Delete Group"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-card-foreground pr-16 truncate">
                {id}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {groupConfig.swap ? (
                  <span className="bg-destructive/10 text-destructive px-2 py-1 rounded">
                    Swap: True
                  </span>
                ) : (
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                    Swap: False
                  </span>
                )}
                {groupConfig.exclusive ? (
                  <span className="bg-secondary/80 px-2 py-1 rounded">
                    Exclusive
                  </span>
                ) : (
                  <span className="bg-secondary/40 px-2 py-1 rounded text-muted-foreground">
                    Non-exclusive
                  </span>
                )}
                {groupConfig.persistent && (
                  <span className="bg-accent text-accent-foreground px-2 py-1 rounded">
                    Persistent
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Members ({groupConfig.members?.length || 0})
              </span>
              <ul className="mt-2 space-y-1">
                {(groupConfig.members || []).slice(0, 3).map((member: string) => (
                  <li key={member} className="text-sm font-mono truncate text-card-foreground">
                    • {member}
                  </li>
                ))}
                {(groupConfig.members?.length || 0) > 3 && (
                  <li className="text-sm text-muted-foreground">
                    ...and {groupConfig.members.length - 3} more
                  </li>
                )}
                {(!groupConfig.members || groupConfig.members.length === 0) && (
                   <li className="text-sm italic text-muted-foreground">No members</li>
                )}
              </ul>
            </div>
          </div>
        ))}
        {Object.keys(config.groups).length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground border-2 border-dashed border-border rounded-lg">
            No groups configured yet. Click "Add New Group" to get started.
          </div>
        )}
      </div>

      {editingId && (
        <GroupEditor
          groupId={editingId}
          initialData={config.groups[editingId]}
          onSave={(newId, data) => {
            if (newId !== editingId) {
              deleteGroup(editingId);
            }
            updateGroup(newId, data);
            setEditingId(null);
          }}
          onClose={() => setEditingId(null)}
        />
      )}
    </div>
  );
}
