import { useState } from "react";
import { X, Save, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/store/configStore";

interface Props {
  groupId: string;
  initialData: any;
  onSave: (id: string, data: any) => void;
  onClose: () => void;
}

export default function GroupEditor({
  groupId,
  initialData,
  onSave,
  onClose,
}: Props) {
  const { config } = useStore();
  const [id, setId] = useState(groupId);
  const [data, setData] = useState({
    swap: true,
    exclusive: true,
    persistent: false,
    members: [],
    ...initialData,
  });
  const [newMember, setNewMember] = useState("");

  const allModelIds = Object.keys(config.models || {});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setData({ ...data, [name]: checked });
  };

  const handleAddMember = () => {
    if (newMember && !data.members.includes(newMember)) {
      setData({ ...data, members: [...data.members, newMember] });
      setNewMember("");
    }
  };

  const handleRemoveMember = (member: string) => {
    setData({
      ...data,
      members: data.members.filter((m: string) => m !== member),
    });
  };

  const handleSave = () => {
    if (!id.trim()) {
      alert("Group ID cannot be empty");
      return;
    }
    onSave(id, data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex h-auto max-h-[90vh] w-full max-w-2xl flex-col rounded-lg border border-border bg-card shadow-lg overflow-hidden">
        <div className="flex items-center justify-between border-b border-border p-6">
          <h2 className="text-xl font-bold">Edit Group</h2>
          <button onClick={onClose} className="rounded-md p-2 hover:bg-secondary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Group ID</label>
              <input
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="e.g. group1"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-border">
              <label className="flex flex-col space-y-2 cursor-pointer items-start p-4 rounded-md border border-border bg-background hover:bg-secondary/50">
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm font-semibold">Swap</span>
                  <input
                    type="checkbox"
                    name="swap"
                    checked={data.swap}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  True: only one model runs at a time. False: all models can run
                  together.
                </p>
              </label>

              <label className="flex flex-col space-y-2 cursor-pointer items-start p-4 rounded-md border border-border bg-background hover:bg-secondary/50">
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm font-semibold">Exclusive</span>
                  <input
                    type="checkbox"
                    name="exclusive"
                    checked={data.exclusive}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  True: causes all other groups to unload when this group runs a model.
                </p>
              </label>

              <label className="flex flex-col space-y-2 cursor-pointer items-start p-4 rounded-md border border-border bg-background hover:bg-secondary/50">
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm font-semibold">Persistent</span>
                  <input
                    type="checkbox"
                    name="persistent"
                    checked={data.persistent}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  True: Prevents other groups from unloading the models in this group.
                </p>
              </label>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="text-lg font-semibold">Members</h3>
            <p className="text-sm text-muted-foreground">
              Add models to this group. A model can only be a member of one group.
            </p>

            <div className="flex space-x-2">
              <select
                value={newMember}
                onChange={(e) => setNewMember(e.target.value)}
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="">Select a model...</option>
                {allModelIds.map((modelId) => (
                  <option key={modelId} value={modelId}>
                    {modelId}
                  </option>
                ))}
              </select>
              <button
                onClick={handleAddMember}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 whitespace-nowrap"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add
              </button>
            </div>

            {data.members.length > 0 && (
              <ul className="space-y-2 mt-4">
                {data.members.map((member: string) => (
                  <li
                    key={member}
                    className="flex items-center justify-between rounded-md border border-border bg-secondary/50 px-3 py-2"
                  >
                    <span className="text-sm font-medium text-secondary-foreground">{member}</span>
                    <button
                      onClick={() => handleRemoveMember(member)}
                      className="text-muted-foreground hover:text-destructive transition-colors"
                      title="Remove member"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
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
            Save Group
          </button>
        </div>
      </div>
    </div>
  );
}
