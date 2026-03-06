import { create } from "zustand";

interface LlamaSwapConfig {
  models: Record<string, any>;
  groups: Record<string, any>;
  hooks: { on_startup: { preload: string[] } };
  peers: Record<string, any>;
  apiKeys: string[];
  logToStdout: "proxy" | "upstream" | "both" | "none";
}

interface ConfigState {
  config: LlamaSwapConfig;
  setConfig: (config: Partial<LlamaSwapConfig>) => void;
  updateModel: (id: string, modelConfig: any) => void;
  deleteModel: (id: string) => void;
  updateGroup: (id: string, groupConfig: any) => void;
  deleteGroup: (id: string) => void;
  updatePeer: (id: string, peerConfig: any) => void;
  deletePeer: (id: string) => void;
}

export const useStore = create<ConfigState>((set) => ({
  config: {
    models: {},
    groups: {},
    hooks: { on_startup: { preload: [] } },
    peers: {},
    apiKeys: [],
    logToStdout: "proxy",
  },
  setConfig: (newConfig) =>
    set((state) => ({ config: { ...state.config, ...newConfig } })),
  updateModel: (id, modelConfig) =>
    set((state) => ({
      config: {
        ...state.config,
        models: { ...state.config.models, [id]: modelConfig },
      },
    })),
  deleteModel: (id) =>
    set((state) => {
      const newModels = { ...state.config.models };
      delete newModels[id];
      return { config: { ...state.config, models: newModels } };
    }),
  updateGroup: (id, groupConfig) =>
    set((state) => ({
      config: {
        ...state.config,
        groups: { ...state.config.groups, [id]: groupConfig },
      },
    })),
  deleteGroup: (id) =>
    set((state) => {
      const newGroups = { ...state.config.groups };
      delete newGroups[id];
      return { config: { ...state.config, groups: newGroups } };
    }),
  updatePeer: (id, peerConfig) =>
    set((state) => ({
      config: {
        ...state.config,
        peers: { ...state.config.peers, [id]: peerConfig },
      },
    })),
  deletePeer: (id) =>
    set((state) => {
      const newPeers = { ...state.config.peers };
      delete newPeers[id];
      return { config: { ...state.config, peers: newPeers } };
    }),
}));
