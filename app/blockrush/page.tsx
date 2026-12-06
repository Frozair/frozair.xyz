import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

// Short link for social bios: frozair.xyz/blockrush
// Phones go straight to their store; everyone else sees both buttons.
// Add ?s=<source> (tiktok, instagram, youtube) to tag the store visit.

const APP_STORE_URL = "https://apps.apple.com/app/id6759271120";
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=xyz.blockrush";

export const metadata: Metadata = {
  title: "Block Rush: Break the Loop - Free on iOS and Android",
  description: "Free roguelite brick breaker. Get it on the App Store or Google Play.",
  openGraph: {
    title: "Block Rush: Break the Loop",
    description: "Free roguelite brick breaker. Get it on the App Store or Google Play.",
    images: ["/blockrush-icon.png"],
  },
};

const redirectScript = `
(function () {
  try {
    var ua = navigator.userAgent || "";
    var s = (new URLSearchParams(location.search).get("s") || "bio").replace(/[^a-z0-9_-]/gi, "").slice(0, 30) || "bio";
    var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var android = /Android/i.test(ua);
    if (ios) {
      location.replace("${APP_STORE_URL}?ct=" + encodeURIComponent(s) + "&mt=8");
    } else if (android) {
      location.replace("${GOOGLE_PLAY_URL}&referrer=" + encodeURIComponent("utm_source=" + s + "&utm_medium=social"));
    }
  } catch (e) {}
})();
`;

export default function BlockRushStoreLinkPage() {
  return (
    <main className="flex-1">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <section className="pt-32 pb-24 px-4">
        <div className="max-w-md mx-auto glass-panel rounded-2xl p-8 text-center">
          <img
            src="/blockrush-icon.png"
            alt="Block Rush app icon"
            width={112}
            height={112}
            className="mx-auto mb-5 rounded-2xl"
          />
          <h1 className="text-3xl font-bold mb-2">Block Rush: Break the Loop</h1>
          <p className="mb-6 opacity-80">Free roguelite brick breaker. Pick your store:</p>
          <div className="flex flex-col items-center gap-3">
            <a href={APP_STORE_URL} aria-label="Download on the App Store">
              <img src="/apple-app-store.svg" alt="Download on the App Store" className="h-12" />
            </a>
            <a href={GOOGLE_PLAY_URL} aria-label="Get it on Google Play">
              <img src="/google-play-badge.png" alt="Get it on Google Play" className="h-12" />
            </a>
          </div>
          <p className="mt-6 text-sm opacity-70">
            <Link href="/apps/blockrush" className="underline">
              More about the game
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
