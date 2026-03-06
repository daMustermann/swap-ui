"use client";

import { useStore } from "@/store/configStore";
import { Download, Upload, Copy, Wand2 } from "lucide-react";
import yaml from "js-yaml";
import { useState } from "react";

export function TopNav() {
  const { config, setConfig } = useStore();
  const [showTemplates, setShowTemplates] = useState(false);

  const handleDownload = () => {
    const cleanConfig = JSON.parse(JSON.stringify(config));

    if (Object.keys(cleanConfig.models).length === 0) delete cleanConfig.models;
    if (Object.keys(cleanConfig.groups || {}).length === 0) delete cleanConfig.groups;
    if (Object.keys(cleanConfig.peers || {}).length === 0) delete cleanConfig.peers;
    if (cleanConfig.apiKeys?.length === 0) delete cleanConfig.apiKeys;
    if (!cleanConfig.hooks?.on_startup?.preload?.length) delete cleanConfig.hooks;

    const yamlStr = yaml.dump(cleanConfig, { indent: 2 });
    const blob = new Blob([yamlStr], { type: "text/yaml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "config.yaml";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const parsed = yaml.load(content) as any;
          if (parsed) {
            setConfig({
              models: parsed.models || {},
              groups: parsed.groups || {},
              hooks: parsed.hooks || { on_startup: { preload: [] } },
              peers: parsed.peers || {},
              apiKeys: parsed.apiKeys || [],
              logToStdout: parsed.logToStdout || "proxy",
            });
            alert("Config loaded successfully!");
          }
        } catch (error) {
          alert("Error parsing YAML file.");
        }
      };
      reader.readAsText(file);
    }
  };

  const handleCopy = () => {
     const cleanConfig = JSON.parse(JSON.stringify(config));
     const yamlStr = yaml.dump(cleanConfig, { indent: 2 });
     navigator.clipboard.writeText(yamlStr);
     alert("Config copied to clipboard!");
  };

  const applyTemplate = (type: "basic" | "docker" | "openrouter") => {
    let newConfig: any = {
      models: {},
      groups: {},
      hooks: { on_startup: { preload: [] } },
      peers: {},
      apiKeys: [],
      logToStdout: "proxy",
    };

    if (type === "basic") {
      newConfig.models = {
        "llama-3-8b": {
          cmd: "llama-server --port ${PORT} -m path/to/llama-3-8b.gguf",
          name: "Llama 3 8B",
          ttl: 300,
        },
      };
    } else if (type === "docker") {
      newConfig.models = {
        "docker-llama": {
          proxy: "http://127.0.0.1:${PORT}",
          cmd: "docker run --name ${MODEL_ID} --init --rm -p ${PORT}:8080 -v /path/to/models:/models ghcr.io/ggml-org/llama.cpp:server --model /models/llama-3-8b.gguf",
          cmdStop: "docker stop ${MODEL_ID}",
        },
      };
    } else if (type === "openrouter") {
      newConfig.peers = {
        openrouter: {
          proxy: "https://openrouter.ai/api",
          apiKey: "${env.OPENROUTER_API_KEY}",
          models: ["meta-llama/llama-3.1-8b-instruct", "openai/gpt-4o-mini"],
          filters: { stripParams: "temperature, top_p" },
        },
      };
    }

    if (confirm(`This will overwrite your current configuration with the ${type} template. Continue?`)) {
      setConfig(newConfig);
      setShowTemplates(false);
      alert("Template applied!");
    }
  };

  return (
    <div className="flex h-16 items-center justify-between border-b border-border bg-card px-6 relative">
      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
        <span>llama-swap Configuration Editor</span>
      </div>

      <div className="flex items-center space-x-3">
        <div className="relative">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-accent text-accent-foreground"
          >
            <Wand2 className="mr-2 h-4 w-4 text-primary" />
            Templates
          </button>

          {showTemplates && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-md border border-border bg-popover text-popover-foreground shadow-lg z-50">
              <div className="p-1">
                <button onClick={() => applyTemplate("basic")} className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
                  Basic Setup
                </button>
                <button onClick={() => applyTemplate("docker")} className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
                  Docker Example
                </button>
                <button onClick={() => applyTemplate("openrouter")} className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground">
                  OpenRouter Peer
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-border mx-2"></div>

        <label className="flex cursor-pointer items-center rounded-md bg-secondary px-3 py-2 text-sm font-medium hover:bg-secondary/80 text-secondary-foreground">
          <Upload className="mr-2 h-4 w-4" />
          Load YAML
          <input
            type="file"
            accept=".yaml,.yml"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
        <button
          onClick={handleCopy}
          className="flex items-center rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-accent text-accent-foreground"
        >
          <Copy className="mr-2 h-4 w-4" />
          Copy
        </button>
        <button
          onClick={handleDownload}
          className="flex items-center rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Download className="mr-2 h-4 w-4" />
          Download
        </button>
      </div>
    </div>
  );
}
