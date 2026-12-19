"use client";

import { useState } from "react";
import { ToolLayout, ToolBtn } from "@/components/tools/ToolLayout";
import { ToolArticle } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import { Copy } from "lucide-react";

export default function JsonFormatterPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [indent, setIndent] = useState(2);
  const [copied, setCopied] = useState(false);

  const format = (minify = false) => {
    setError("");
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, minify ? 0 : indent));
    } catch (e) {
      setOutput("");
      setError(e instanceof Error ? e.message : "Invalid JSON.");
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <ToolLayout
      title="JSON Formatter / Validator"
      description="Beautify, minify and validate JSON. Everything runs in your browser — nothing is uploaded."
      article={
        <ToolArticle title="JSON Formatter / Validator" data={TOOL_ARTICLES["json-formatter"]} />
      }
    >
      <div className="space-y-6">
        <div>
          <label className="text-sm text-text-secondary block mb-1">Input JSON</label>
          <textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError("");
            }}
            placeholder='{"hello":"world","items":[1,2,3]}'
            rows={7}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-neon resize-y"
          />
        </div>

        <div className="flex gap-3 flex-wrap items-center">
          <ToolBtn onClick={() => format(false)} disabled={!input}>
            Format
          </ToolBtn>
          <ToolBtn variant="outline" onClick={() => format(true)} disabled={!input}>
            Minify
          </ToolBtn>
          <label className="text-sm text-text-secondary flex items-center gap-2 ml-auto">
            Indent
            <select
              value={indent}
              onChange={(e) => setIndent(+e.target.value)}
              className="border border-border rounded-lg px-2 py-1 text-sm focus:outline-none focus:border-neon"
            >
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
            </select>
          </label>
        </div>

        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2 font-mono">
            {error}
          </p>
        )}

        {output && (
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-sm text-text-secondary">Result</label>
              <button
                onClick={copy}
                className="text-xs text-text-muted hover:text-neon flex items-center gap-1 transition"
              >
                <Copy className="w-3 h-3" /> {copied ? "Copied!" : "Copy"}
              </button>
            </div>
            <textarea
              readOnly
              value={output}
              rows={9}
              className="w-full border border-neon/30 rounded-lg px-3 py-2 text-sm font-mono bg-bg-blue/40 focus:outline-none resize-y"
            />
          </div>
        )}

        <p className="text-xs text-text-muted">
          ✓ Runs entirely in your browser. ✓ Nothing uploaded.
        </p>
      </div>
    </ToolLayout>
  );
}
