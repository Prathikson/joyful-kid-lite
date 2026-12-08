"use client";
import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Check, CreditCard, Lock, QrCode, TriangleAlert } from "lucide-react";
import { PRODUCT, SITE } from "@/lib/content";
import { TEST_COUNTRIES, money, type PayOptions } from "@/lib/pay-format";

type Method = "card" | "upi";

const newRef = () => "RJK-" + Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();

export default function Checkout() {
  const [opts, setOpts] = useState<PayOptions | null>(null);
  const [failed, setFailed] = useState(false);
  const [testCountry, setTestCountry] = useState("");

  // Ask our server which options this visitor gets (it reads the country from Vercel).
  useEffect(() => {
    let live = true;
    fetch("/api/pay-options" + (testCountry ? `?country=${testCountry}` : ""), { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((o: PayOptions) => { if (live) { setOpts(o); setFailed(false); } })
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [testCountry]);

  if (failed || !opts) {
    return <div className="card mx-auto w-full max-w-xl p-8 text-center">{failed ? "We couldn't load the payment options. Please refresh, or email us." : <div className="mx-auto h-40 animate-pulse rounded-2xl bg-lilac/40" role="status" aria-label="Loading payment options" />}</div>;
  }
  return <Panel key={opts.country + opts.selected} opts={opts} testCountry={testCountry} setTestCountry={setTestCountry} />;
}

function Panel({ opts, testCountry, setTestCountry }: { opts: PayOptions; testCountry: string; setTestCountry: (c: string) => void }) {
  const currency = opts.selected; // set by the visitor's country, not by a button
  const [method, setMethod] = useState<Method>("card");
  const [agreed, setAgreed] = useState(false);
  const [ref] = useState(newRef);
  const [qr, setQr] = useState("");
  const [name, setName] = useState("");
  const [utr, setUtr] = useState("");

  const CARD_LINKS = opts.links;
  const CONTACT = opts.contact;
  const UPI = opts.upi;
  const TEST_MODE = opts.testMode;
  const link = CARD_LINKS.find((l) => l.currency === currency);
  const upiOn = !!UPI && currency === "INR";
  const mode: Method = upiOn && (method === "upi" || !link) ? "upi" : "card";
  const cardReady = !!link;
  const UPI_AMOUNT = UPI?.amount ?? 0;

  const upiUri = useMemo(() => {
    if (!ref || !UPI) return "";
    const q: Record<string, string> = { pa: UPI?.id ?? "", pn: UPI?.name ?? "", am: UPI_AMOUNT.toFixed(2), cu: "INR", tn: ref };
    return "upi://pay?" + Object.entries(q).map(([k, v]) => `${k}=${encodeURIComponent(v).replace(/%40/g, "@")}`).join("&");
  }, [ref, UPI, UPI_AMOUNT]);

  useEffect(() => {
    if (mode !== "upi" || !upiUri) return;
    // Drawn here in the browser: the payment details never go to a QR website.
    QRCode.toDataURL(upiUri, { width: 480, margin: 1, color: { dark: "#3d3456", light: "#ffffff" } }).then(setQr, () => setQr(""));
  }, [mode, upiUri]);

  const message = `Hi, I paid for the ${PRODUCT.name}.\nReference: ${ref}\nAmount: ${money(UPI_AMOUNT, "INR")} by UPI\nUTR: ${utr}\nName: ${name}`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent("UPI payment " + ref)}&body=${encodeURIComponent(message)}`;
  const wa = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` : "";
  const utrOk = /^\d{12}$/.test(utr);

  return (
    <div className="card mx-auto w-full max-w-xl space-y-6 p-6 sm:p-10">
      {TEST_MODE && (
        <div role="note" className="space-y-2 rounded-2xl bg-butter p-3 text-sm">
          <p className="flex gap-2 font-bold"><TriangleAlert className="size-5 shrink-0" aria-hidden />Test mode: small real payments. Detected country: <span data-testid="country">{opts.country ?? "unknown"}</span></p>
          <label className="flex items-center gap-2">Pretend I&apos;m in
            <select value={testCountry} onChange={(e) => setTestCountry(e.target.value)} className="field !w-auto !py-1">
              <option value="">My real location</option>
              {TEST_COUNTRIES.map(([c, n]) => <option key={c} value={c}>{n}</option>)}
            </select>
          </label>
        </div>
      )}
      <div>
        <h3 className="font-display text-3xl">{PRODUCT.name}</h3>
        <ul className="mt-4 space-y-2">{PRODUCT.features.map((f) => <li key={f} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint"><Check className="size-3.5" aria-hidden /></span>{f}</li>)}</ul>
      </div>

      {upiOn && !!link && (
        <fieldset>
          <legend className="text-sm font-bold">How would you like to pay?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {([["card", "Card / online", CreditCard, link ? money(link.amount, link.currency) : ""], ["upi", "UPI QR", QrCode, money(UPI_AMOUNT, "INR")]] as const).map(([id, label, Icon, price]) => (
              <label key={id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 ${mode === id ? "border-plum bg-lilac/50" : "border-ink/10"}`}>
                <span className="flex items-center gap-3 font-bold"><input type="radio" name="method" checked={mode === id} onChange={() => setMethod(id)} /><Icon className="size-4" aria-hidden />{label}</span><span>{price}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex items-center justify-between rounded-2xl bg-butter px-5 py-4 font-bold">
        <span>Total</span><span className="font-display text-3xl" data-testid="total">{mode === "upi" ? money(UPI_AMOUNT, "INR") : link ? money(link.amount, link.currency) : ""}</span>
      </div>

      <label className="flex gap-3 text-sm"><input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1" />
        <span>I agree to the <a className="underline" href="/terms">terms</a>, <a className="underline" href="/privacy">privacy policy</a> and <a className="underline" href="/refunds">refund policy</a>.</span></label>

      {mode === "card" ? (
        <div>
          {cardReady ? (
            <a role="link" href={agreed ? link.url : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!agreed} onClick={(e) => !agreed && e.preventDefault()}
              className={`btn-main w-full !py-4 text-lg ${agreed ? "" : "pointer-events-none opacity-50"}`}><Lock className="size-4" aria-hidden />Continue to secure payment</a>
          ) : (
            <p role="alert" className="rounded-2xl bg-blush p-4 text-sm font-bold">Online payment for this region isn&apos;t switched on yet. Please <a className="underline" href={`mailto:${CONTACT.email}`}>email us</a> and we&apos;ll sort it out.</p>
          )}
          <p className="mt-3 text-sm text-muted">You&apos;ll pay on our secure payment page (opens in a new tab). Use the email you want your booking link sent to. We never see your card.</p>
        </div>
      ) : (
        <div className={`space-y-4 ${agreed ? "" : "pointer-events-none opacity-50"}`} aria-disabled={!agreed}>
          <div className="rounded-3xl bg-white p-5 text-center shadow-inner">
            {qr ? /* eslint-disable-next-line @next/next/no-img-element */ <img src={qr} alt={`UPI QR code for ${money(UPI_AMOUNT, "INR")}`} width={240} height={240} className="mx-auto" /> : <div className="mx-auto size-60 animate-pulse rounded-2xl bg-lilac/40" />}
            <p className="mt-3 text-sm text-muted">Scan with any UPI app. Paying to <b>{UPI?.name}</b><br />{UPI?.id}<br />Reference <b>{ref}</b></p>
            <a href={upiUri} className="btn-main mt-4 w-full">Open my UPI app</a>
            <p className="mt-2 text-xs text-muted">On a computer, scan the QR with your phone.</p>
          </div>
          <div className="space-y-3 rounded-3xl bg-lilac/40 p-5">
            <p className="font-bold">After paying, send us the proof</p>
            <input className="field" placeholder="Your name" aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="field" placeholder="12-digit UTR from your UPI app" aria-label="UTR number" inputMode="numeric" maxLength={12} value={utr} onChange={(e) => setUtr(e.target.value.replace(/\D/g, ""))} />
            <div className="flex flex-wrap gap-2">
              <a role="link" href={utrOk ? mail : undefined} aria-disabled={!utrOk} onClick={(e) => !utrOk && e.preventDefault()} className={`btn-main ${utrOk ? "" : "pointer-events-none opacity-50"}`}>Email my payment details</a>
              {wa && <a role="link" href={utrOk ? wa : undefined} aria-disabled={!utrOk} onClick={(e) => !utrOk && e.preventDefault()} target="_blank" rel="noopener noreferrer" className={`btn-soft ${utrOk ? "" : "pointer-events-none opacity-50"}`}>WhatsApp instead</a>}
            </div>
            <p className="text-sm text-muted">We check the payment by hand, then email your booking link. This can take a few hours.</p>
          </div>
        </div>
      )}
      <p className="text-center text-xs text-muted">{SITE.name} · one payment covers one {PRODUCT.minutes}-minute call</p>
    </div>
  );
}
