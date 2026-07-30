import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

const ga4Id = import.meta.env.VITE_GA4_ID as string | undefined;
const clarityId = import.meta.env.VITE_CLARITY_ID as string | undefined;
const metaPixelId = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
const searchConsoleId = import.meta.env.VITE_GSC_VERIFICATION as string | undefined;

export const AnalyticsBootstrap = () => {
  useEffect(() => {
    if (searchConsoleId) {
      const existing = document.head.querySelector('meta[name="google-site-verification"]');
      if (!existing) {
        const meta = document.createElement('meta');
        meta.name = 'google-site-verification';
        meta.content = searchConsoleId;
        document.head.append(meta);
      }
    }

    if (ga4Id) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`;
      document.head.append(script);

      window.dataLayer = window.dataLayer || [];
      function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      }

      gtag('js', new Date());
      gtag('config', ga4Id);
    }

    if (clarityId) {
      const clarityScript = document.createElement('script');
      clarityScript.text = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window, document, "clarity", "script", "${clarityId}");`;
      document.head.append(clarityScript);
    }

    if (metaPixelId) {
      const metaScript = document.createElement('script');
      metaScript.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init', '${metaPixelId}');fbq('track', 'PageView');`;
      document.head.append(metaScript);
    }
  }, []);

  return null;
};