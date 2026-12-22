import "./globals.css";
import Script from "next/script";
import { Suspense } from "react";
import { getMarkdownContent } from "./lib/queries";
import { LayoutSlotsProvider } from "./lib/layoutSlots";
import { LayoutFrame } from "./components/LayoutFrame";
import { AnchorScrollManager } from "./components/ScrollManager";
import { CodeBlockCopy } from "./components/CodeBlockCopy";

export async function generateMetadata({ params }, parent) {
  const config = await getMarkdownContent("config.md");
  const metadata = config.frontMatter.site_metadata;
  const description = metadata?.description || "";

  const metadataBase = metadata?.canonicalUrl ? new URL(metadata.canonicalUrl) : undefined;

  return {
    title: `${config.frontMatter.title} — ${config.frontMatter.subtitle}`,
    description,
    metadataBase,
    icons: {
      icon: [
        { url: '/icons/favicons/favicon-light.svg', media: '(prefers-color-scheme: light)' },
        { url: '/icons/favicons/favicon-dark.svg', media: '(prefers-color-scheme: dark)' },
      ],
    },
    openGraph: {
      images: [
        {
          url: `${metadata.meta_image}`,
          alt: `${metadata.meta_image_alt}`,
          width: 1200,
          height: 630,
        },
      ]
    },
  };
}

export default async function RootLayout({ children }) {
  const config = await getMarkdownContent("config.md");

  // Load both urbit-explained and running-urbit sections for OverviewSubmenu
  const urbitExplainedConfig = await getMarkdownContent("overview/urbit-explained/config.md");
  const runningUrbitConfig = await getMarkdownContent("overview/running-urbit/config.md");

  // Build section arrays with slugs and titles
  const urbitExplainedSections = [];
  for (const slug of urbitExplainedConfig.frontMatter.sections || []) {
    try {
      const data = await getMarkdownContent(`overview/urbit-explained/${slug}.md`);
      urbitExplainedSections.push({ slug, title: data.frontMatter.title });
    } catch (error) {
      console.error(`Error loading section ${slug}:`, error);
    }
  }

  const runningUrbitSections = [];
  for (const slug of runningUrbitConfig.frontMatter.sections || []) {
    try {
      const data = await getMarkdownContent(`overview/running-urbit/${slug}.md`);
      runningUrbitSections.push({ slug, title: data.frontMatter.title });
    } catch (error) {
      console.error(`Error loading section ${slug}:`, error);
    }
  }

  const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || "bf47fa30-3b27-43fc-af86-e6bfcb739881";

  return (
    <html lang="en" className="light">
      <head>
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {"if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; } if (!location.hash) { window.scrollTo(0, 0); }"}
        </Script>
        <link rel="alternate" type="text/plain" title="llms.txt" href="/llms.txt" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <Script id="umami-event-guard" src="/umami-event-guard.js" strategy="beforeInteractive" />
        <script defer src="/umami-script.js" data-website-id={umamiWebsiteId}></script>
        <link
          rel="preload"
          href="/fonts/SLTFSkylingVF.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Awesome Serif VAR-VF.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/SpaceMono-Regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />

        {/* Preload hero background images based on screen size */}
        <link
          rel="preload"
          as="image"
          href="/images/galactic-dither-small.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/galactic-dither-medium.webp"
          media="(min-width: 768px) and (max-width: 1535px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/galactic-dither-large.webp"
          media="(min-width: 1536px) and (max-width: 2559px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/galactic-dither-xl.webp"
          media="(min-width: 2560px)"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-[100svh] w-full relative" id="observer-root">
        <CodeBlockCopy />
        <LayoutSlotsProvider>
          <Suspense fallback={null}>
            <AnchorScrollManager />
          </Suspense>
          <LayoutFrame
            nav={config.frontMatter?.nav}
            homepage={config.frontMatter?.homepage}
            footerData={config.frontMatter?.footer}
            mobileNav={config.frontMatter?.mobileNav}
            announcements={config.frontMatter?.announcements}
            urbitExplainedSections={urbitExplainedSections}
            runningUrbitSections={runningUrbitSections}
          >
            {children}
          </LayoutFrame>
        </LayoutSlotsProvider>
      </body>
    </html>
  );
}
