"use client";

import { useEffect, useState } from "react";

export default function CookieBanner({ forceShow = false }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (forceShow) {
      setVisible(true);
      return;
    }

    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setVisible(true);
    } else if (consent === "accepted") {
      loadAnalytics();
    }
  }, [forceShow]);

  const acceptCookies = () => {
    localStorage.setItem("cookieConsent", "accepted");
    loadAnalytics();
    setVisible(false);
    // Trigger custom event
    window.dispatchEvent(new Event("cookieConsentChanged"));
  };

  const rejectCookies = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setVisible(false);
    // Trigger custom event
    window.dispatchEvent(new Event("cookieConsentChanged"));
  };

  const loadAnalytics = () => {
    if (window.gtag) return; // don’t double-inject
    const gtagScript = document.createElement("script");
    gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=G-YXYJQJ2LRF"; // my GA4 ID
    gtagScript.async = true;
    document.head.appendChild(gtagScript);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", "G-YXYJQJ2LRF");
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 lg:left-auto lg:right-4 lg:bottom-4 lg:max-w-[560px] bg-white text-[#111] border border-dashed border-[#111] px-4 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-small font-mono z-50">
      {" "}
      <p className="m-0">
        This site uses Google Analytics 4 for statistics. You can accept or
        reject cookies.{" "}
        <a
          href="/privacy_policy.pdf"
          target="_blank"
          className="underline hover:bg-[#ffe500]"
        >
          Learn more
        </a>
      </p>
      <div className="flex gap-2">
        <button
          onClick={acceptCookies}
          className="bg-[#111] text-white border border-[#111] px-3 py-1.5 rounded-none cursor-pointer hover:bg-[#ffe500] hover:text-[#111]"
        >
          Accept
        </button>
        <button
          onClick={rejectCookies}
          className="bg-white text-[#111] border border-[#111] px-3 py-1.5 rounded-none cursor-pointer hover:bg-[#ffe500]"
        >
          Reject
        </button>
      </div>
    </div>
  );
}
