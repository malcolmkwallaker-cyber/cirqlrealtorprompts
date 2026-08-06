import { ShieldAlert } from "lucide-react";

export function DemoAuthNotice() {
  return (
    <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3 text-xs leading-relaxed text-amber-200/90">
      <ShieldAlert size={16} className="mt-0.5 flex-shrink-0" />
      <span>
        <strong>Demo authentication.</strong> This prototype does not check a real password or store credentials
        securely. Any email works. Do not enter a password you use elsewhere.
      </span>
    </div>
  );
}
