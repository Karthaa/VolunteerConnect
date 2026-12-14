"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import { demoRecords } from "@/lib/demo-data";
import { IconAward, IconCheck, IconClock, IconQr } from "@/components/icons";

/** Demo windows are 20 seconds so the rotation is visible; real codes rotate every 60. */
const WINDOW = 20;
const codeFor = (w: number) => String(100000 + ((w * 7919 + 4243) % 900000));
const nowWindow = () => Math.floor(Date.now() / 1000 / WINDOW);

type Stage = "scan" | "checked" | "verified";
const STAGES: { id: Stage; label: string }[] = [
  { id: "scan", label: "Check in" },
  { id: "checked", label: "Host confirms" },
  { id: "verified", label: "Certificate" },
];

const SAMPLE = demoRecords[0]!;

export function CheckinJourney({ demo }: { demo: boolean }) {
  const [w, setW] = useState<number | null>(null);
  const [left, setLeft] = useState(WINDOW);
  const [svg, setSvg] = useState("");
  const [entry, setEntry] = useState("");
  const [stage, setStage] = useState<Stage>("scan");
  const [error, setError] = useState<string | null>(null);

  const tick = useCallback(() => {
    const s = Date.now() / 1000;
    setW(Math.floor(s / WINDOW));
    setLeft(Math.ceil(WINDOW - (s % WINDOW)));
  }, []);
  useEffect(() => {
    tick();
    const t = setInterval(tick, 250);
    return () => clearInterval(t);
  }, [tick]);
  useEffect(() => {
    if (w === null) return;
    QRCode.toString(`volunteer-connect demo check-in ${codeFor(w)}`, { type: "svg", margin: 0, color: { dark: "#0b0e1f", light: "#ffffff" } }).then(setSvg);
  }, [w]);

  const code = w === null ? "······" : codeFor(w);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cur = nowWindow();
    const v = entry.replace(/\D/g, "");
    if (v === codeFor(cur) || v === codeFor(cur - 1)) { setStage("checked"); setError(null); }
    else setError(v.length === 6 ? "That code has expired or is wrong. Codes only last one window, so a forwarded photo stops working." : "Enter the six digits shown on the screen.");
  };
  const reset = () => { setStage("scan"); setEntry(""); setError(null); };
  const stageIndex = STAGES.findIndex((s) => s.id === stage);

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-lift)] lg:grid-cols-2">
      {/* Organiser's screen */}
      <div className="flex flex-col items-center justify-center bg-brand-950 px-6 py-10 text-white">
        <p className="text-sm font-medium text-brand-200">On the organiser&rsquo;s screen</p>
        <div className="relative mt-5 rounded-2xl bg-white p-3">
          <div className="h-40 w-40 [&>svg]:h-full [&>svg]:w-full" role="img" aria-label="Sample check-in QR code" dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
        <p className="mt-6 font-mono text-4xl font-semibold tracking-[0.25em]" aria-live="polite">{code}</p>
        <div className="mt-4 flex items-center gap-3 text-sm text-brand-200">
          <Ring value={left / WINDOW} />
          New code in {left}s
        </div>
        <p className="mt-6 max-w-xs text-center text-xs text-white/60">Sample code, sped up to {WINDOW} seconds. Real codes change every minute and only work for accepted volunteers.</p>
      </div>

      {/* Volunteer's phone */}
      <div className="flex flex-col p-6 sm:p-8">
        <ol className="flex items-center gap-2 text-xs font-medium" aria-label="Progress">
          {STAGES.map((s, i) => (
            <li key={s.id} className="flex flex-1 items-center gap-2">
              <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${i <= stageIndex ? "bg-brand-600 text-white" : "bg-sand text-muted"}`}>
                {i < stageIndex ? <IconCheck className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
              </span>
              <span className={i <= stageIndex ? "text-ink" : "text-muted"}>{s.label}</span>
              {i < STAGES.length - 1 && <span className={`h-px flex-1 ${i < stageIndex ? "bg-brand-600" : "bg-line"}`} />}
            </li>
          ))}
        </ol>

        <div className="mt-8 flex-1">
          {stage === "scan" && (
            <form onSubmit={submit} className="animate-rise">
              <IconQr className="h-8 w-8 text-brand-600" />
              <h3 className="display mt-3 text-2xl">You&rsquo;ve arrived. Check in.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">Scan the QR code, or type the code from the screen. Try it now.</p>
              <div className="mt-5 flex gap-2">
                <label htmlFor="cj-code" className="sr-only">Check-in code</label>
                <input id="cj-code" inputMode="numeric" autoComplete="off" maxLength={7} value={entry} onChange={(e) => setEntry(e.target.value)} placeholder="6-digit code"
                  className="input max-w-[12rem] font-mono text-lg tracking-[0.2em]" />
                <button className="btn-primary">Check in</button>
              </div>
              <button type="button" onClick={() => setEntry(code)} className="mt-3 text-sm font-medium text-brand-700 underline-offset-4 hover:underline">Copy the code from the screen for me</button>
              {error && <p role="alert" className="mt-3 rounded-xl bg-danger-50 px-3 py-2 text-sm text-danger">{error}</p>}
            </form>
          )}
          {stage === "checked" && (
            <div className="animate-rise">
              <IconClock className="h-8 w-8 text-brand-600" />
              <h3 className="display mt-3 text-2xl">Checked in. Not verified yet.</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">A check-in proves you turned up. Hours only count once the organisation confirms them, so nobody can award themselves time.</p>
              <button type="button" onClick={() => setStage("verified")} className="btn-accent mt-5">Play the host: confirm {SAMPLE.hours} hours</button>
            </div>
          )}
          {stage === "verified" && (
            <div className="animate-rise">
              <div className="rounded-2xl border border-line p-5">
                <div className="flex items-center justify-between">
                  <IconAward className="h-8 w-8 text-coral-600" />
                  <span className="inline-flex items-center gap-1 rounded-full bg-verified-50 px-2.5 py-0.5 text-xs font-semibold text-verified"><IconCheck className="h-3.5 w-3.5" /> Verified</span>
                </div>
                <p className="display mt-3 text-xl">Certificate of participation</p>
                <p className="mt-1 text-sm text-muted">{SAMPLE.hours} hours · {SAMPLE.opportunity?.title} (sample)</p>
                <p className="mt-3 font-mono text-sm text-ink-soft">Code {SAMPLE.certificate_code}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {demo ? <Link href={`/verify/${SAMPLE.certificate_code}`} className="btn-primary btn-sm">Check it like an employer would</Link> : <Link href="/verify" className="btn-primary btn-sm">How certificates are checked</Link>}
                <button type="button" onClick={reset} className="btn-ghost btn-sm">Start again</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Ring({ value }: { value: number }) {
  const r = 9, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 -rotate-90" aria-hidden>
      <circle cx="12" cy="12" r={r} fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="3" />
      <circle cx="12" cy="12" r={r} fill="none" stroke="#ff6b45" strokeWidth="3" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value)} className="transition-[stroke-dashoffset] duration-300" />
    </svg>
  );
}
