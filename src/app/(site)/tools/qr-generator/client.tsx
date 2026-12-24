"use client";

import { useState } from "react";
import { ToolLayout, ToolBtn } from "@/components/tools/ToolLayout";
import { ToolArticle } from "@/components/tools/ToolArticle";
import { TOOL_ARTICLES } from "@/data/toolArticles";
import { Download } from "lucide-react";


export default function QrGeneratorPage() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(256);
  const [qrUrl, setQrUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const { default: QRCode } = await import("qrcode");
      const url = await QRCode.toDataURL(text.trim(), {
        width: size,
        margin: 2,
        color: { dark: "#0a0a0a", light: "#ffffff" },
      });
      setQrUrl(url);
    } catch {
      alert("We couldn’t make a QR code. Try a shorter link or message.");
    }
    setLoading(false);
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = qrUrl;
    a.download = "qrcode.png";
    a.click();
  };

  const PRESETS = [
    { label: "URL", prefix: "https://" },
    { label: "Email", prefix: "mailto:" },
    { label: "Phone", prefix: "tel:+" },
    { label: "SMS", prefix: "sms:+" },
    { label: "WhatsApp", prefix: "https://wa.me/" },
  ];

  return (
    <ToolLayout
      title="QR Code Generator"
      description="Enter a link, message, email address or phone number and save the QR code as a PNG."
      article={<ToolArticle title="QR Code Generator" data={TOOL_ARTICLES["qr-generator"]} />}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              onClick={() => setText(p.prefix)}
              className="px-3 py-1 text-xs font-semibold rounded-full border border-border hover:border-neon/60 text-text-secondary transition"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div>
          <label className="text-sm text-text-secondary block mb-1">Text or URL</label>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setQrUrl("");
            }}
            placeholder="https://www.esystemlk.com"
            rows={3}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-neon resize-none"
          />
        </div>

        <div>
          <label className="text-sm text-text-secondary block mb-1">
            Size:{" "}
            <strong>
              {size}×{size}px
            </strong>
          </label>
          <input
            type="range"
            min={128}
            max={512}
            step={32}
            value={size}
            onChange={(e) => {
              setSize(+e.target.value);
              setQrUrl("");
            }}
            className="w-full accent-neon"
          />
        </div>

        <div className="flex gap-3 flex-wrap items-center">
          <ToolBtn onClick={generate} disabled={loading || !text.trim()}>
            {loading ? "Generating…" : "Generate QR Code"}
          </ToolBtn>
          {qrUrl && (
            <ToolBtn variant="outline" onClick={download}>
              <Download className="w-4 h-4" /> Download PNG
            </ToolBtn>
          )}
        </div>

        {qrUrl && (
          <div className="flex flex-col items-center gap-3">
            <div className="bg-white p-4 rounded-2xl shadow-lg inline-block">
              <img
                src={qrUrl}
                alt="Generated QR Code"
                width={size}
                height={size}
                className="block"
              />
            </div>
            <p className="text-xs text-text-muted">
              Right-click → Save image, or use the download button above.
            </p>
          </div>
        )}
        <p className="text-xs text-text-muted">
          ✓ Generated locally in your browser. ✓ No data sent to servers.
        </p>
      </div>
    </ToolLayout>
  );
}
