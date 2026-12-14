"use client";
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import { getCheckinCode } from "@/lib/actions/checkin";

export function LiveCode({ sessionId, siteUrl, demo }: { sessionId: string; siteUrl: string; demo: boolean }) {
  const [code, setCode] = useState<string | null>(null);
  const [left, setLeft] = useState(60);
  const [svg, setSvg] = useState("");
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const r = demo
      ? { ok: true as const, code: String(100000 + (Math.floor(Date.now() / 60000) * 7919) % 900000), seconds: 60 - (Math.floor(Date.now() / 1000) % 60) }
      : await getCheckinCode(sessionId);
    if (!r.ok) return setError(r.error);
    setError(null);
    setCode(r.code);
    setLeft(r.seconds);
    const url = `${siteUrl}/check-in?s=${sessionId}&c=${r.code}`;
    setSvg(await QRCode.toString(url, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0f1c2b", light: "#ffffff" } }));
  }, [demo, sessionId, siteUrl]);

  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => {
    const t = setInterval(() => setLeft((l) => {
      if (l <= 1) { refresh(); return 60; }
      return l - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [refresh]);

  if (error) return <p role="alert" className="mt-8 rounded-xl bg-danger-50 p-4 text-sm text-danger">{error}</p>;
  return (
    <div className="mt-8">
      <div className="mx-auto aspect-square w-full max-w-[300px] rounded-2xl border border-line bg-white p-3" role="img" aria-label="QR code for check-in" dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="display mt-6 font-mono text-5xl tracking-[0.3em] text-ink" aria-live="polite">{code ?? "······"}</p>
      <div className="mx-auto mt-4 h-1.5 max-w-[300px] overflow-hidden rounded-full bg-sand" aria-hidden>
        <div className="h-full rounded-full bg-peacock-600 transition-[width] duration-1000 ease-linear" style={{ width: `${(left / 60) * 100}%` }} />
      </div>
      <p className="mt-2 text-xs text-muted">New code in {left}s{demo ? " · demo code, not valid" : ""}</p>
    </div>
  );
}
