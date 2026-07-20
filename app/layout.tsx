import type { Metadata } from "next";
import "./globals.css";
import layoutData from "../lib/layout.json";
import MiracleWebBot from "@/components/MiracleWebBot";

export const metadata: Metadata = {
  title: "Vigilant IT Solution — Enterprise Sovereign OS Solutions",
  description: "Elite ERP and operational single-database solutions for resort hospitality, F&B retail POS, and logistics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const analytics = (layoutData as any).analyticsSettings || {};

  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        {analytics.googleTagId && (
          <>
            {/* Google tag (gtag.js) — Measurement ID: {analytics.googleTagId} */}
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${analytics.googleTagId}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${analytics.googleTagId}');
                `
              }}
            />
          </>
        )}
        {analytics.fbPixelId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${analytics.fbPixelId}');
                fbq('track', 'PageView');
              `
            }}
          />
        )}
        {analytics.linkedinInsightId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                _linkedin_partner_id = "${analytics.linkedinInsightId}";
                window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
                window._linkedin_data_partner_ids.push(_linkedin_partner_id);
                (function(l) {
                if (!l) {window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
                window.lintrk.q=[]}
                var s = document.getElementsByTagName("script")[0];
                var b = document.createElement("script");
                b.type = "text/javascript";b.async = true;
                b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
                s.parentNode.insertBefore(b, s);})(window.lintrk);
              `
            }}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-[#030712] text-gray-200" suppressHydrationWarning>
        {children}
        {/* Miracle AI — Global Website Sales Intelligence Bot */}
        <MiracleWebBot />
      </body>
    </html>
  );
}
