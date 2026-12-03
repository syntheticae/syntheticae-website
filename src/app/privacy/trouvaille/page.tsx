import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Trouvaille Privacy Policy — Syntheticae",
  description:
    "Privacy policy for Trouvaille: Camera & Editor, an on-device 35mm film camera and composition studio by Syntheticae.",
};

export default function TrouvaillePrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#edeae4] py-20 px-6 sm:px-12">
      <div className="max-w-2xl mx-auto space-y-8">
        <Link
          href="/#apps"
          className="inline-flex items-center gap-2 text-sm text-[#edeae4]/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Syntheticae</span>
        </Link>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium tracking-wide bg-white/10 text-white/80 border border-white/15">
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-white">
            Trouvaille<span className="text-[#9ab7d6]">.</span>
          </h1>
          <p className="text-xl sm:text-2xl text-[#edeae4]/70 font-serif-italic">
            In the quiet light.
          </p>
        </div>

        <div className="w-full h-px bg-white/10 my-8" />

        <div className="space-y-6 text-[#edeae4]/80 text-base sm:text-lg font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-normal text-white">Overview</h2>
            <p>
              Trouvaille is a 35mm film camera, darkroom, and editorial composition studio for iPhone. Capture, color grading, film grain, optical effects, and print exports execute locally on your device.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-normal text-white">On-Device Photos &amp; Optional Accounts</h2>
            <p>
              Original photos, edits, and compositions stay inside your local Roll on your device and are not uploaded to Trouvaille servers. If you sign in via Apple or Google through Supabase or unlock Trouvaille Pro via Apple App Store and RevenueCat, only minimal account and entitlement records are processed.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-normal text-white">Full Policy &amp; Contact</h2>
            <p>
              Official website:{" "}
              <a
                href="https://trouvaille-web.trouvaillee-app.workers.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#9ab7d6] transition-colors"
              >
                trouvaille-web.trouvaillee-app.workers.dev
              </a>{" "}
              &bull; Full policy:{" "}
              <a
                href="https://trouvaille-web.trouvaillee-app.workers.dev/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#9ab7d6] transition-colors"
              >
                trouvaille-web.trouvaillee-app.workers.dev/privacy
              </a>
            </p>
            <p>
              Support:{" "}
              <a
                href="mailto:trouvaillee.app@gmail.com"
                className="text-white underline underline-offset-4 hover:text-[#9ab7d6] transition-colors"
              >
                trouvaillee.app@gmail.com
              </a>{" "}
              &bull; Studio Instagram:{" "}
              <a
                href="https://www.instagram.com/synthetic.ae/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#9ab7d6] transition-colors"
              >
                @synthetic.ae
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
