import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GlobalScriptsRunner } from "@/components/GlobalScriptsRunner";
import { getGlobalScripts } from "@/lib/cms";
import { buildDynamicHeadSchemas } from "@/lib/seo";
import { SITE_INFO, SITE_URL } from "@/data/site";

const dmSans = localFont({
  src: "../fonts/dm-sans-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-dm-sans",
});

const robotoSlab = localFont({
  src: "../fonts/roboto-slab-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-roboto-slab",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Best Indian Restaurant in Canberra | Blu Ginger Indian Restaurant",
    template: "%s",
  },
  description:
    "Discover the best Indian food in Canberra. Known for authentic flavors, great service, and a dining experience that feels like home. Book your table today!",
  applicationName: SITE_INFO.name,
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      {
        url: "/media/2026/12/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

function parseHeadTags(rawHtml: string) {
  const metas: Record<string, string>[] = [];
  const links: Record<string, string>[] = [];
  const scripts: { attrs: Record<string, string>; inline: string }[] = [];
  const styles: string[] = [];

  if (!rawHtml.trim()) return { metas, links, scripts, styles };

  const parseAttrs = (str: string) => {
    const out: Record<string, string> = {};
    for (const m of str.matchAll(/([a-zA-Z0-9_:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
      out[m[1]] = m[2] ?? m[3] ?? "";
    }
    return out;
  };

  for (const m of rawHtml.matchAll(/<meta\b([^>]*)\/?>/gi)) {
    metas.push(parseAttrs(m[1]));
  }
  for (const m of rawHtml.matchAll(/<link\b([^>]*)\/?>/gi)) {
    links.push(parseAttrs(m[1]));
  }
  for (const m of rawHtml.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    if (m[1].trim()) styles.push(m[1]);
  }
  for (const m of rawHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    scripts.push({ attrs: parseAttrs(m[1]), inline: m[2] });
  }

  return { metas, links, scripts, styles };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hdrs = await headers();
  const pathname = hdrs.get("x-pathname") || "/";
  const isAdminRoute = pathname.startsWith("/admin");
  const is404Route = pathname === "/404";

  const [{ headerScripts, footerScripts }, headSchemas] = isAdminRoute
    ? [{ headerScripts: "", footerScripts: "" }, []]
    : await Promise.all([
        getGlobalScripts(),
        is404Route ? Promise.resolve([]) : buildDynamicHeadSchemas(pathname),
      ]);

  const parsedHead = parseHeadTags(headerScripts);

  return (
    <html lang="en-US" className={`${dmSans.variable} ${robotoSlab.variable}`}>
      <head>
        {!isAdminRoute &&
          headSchemas.map((schema, idx) => (
            <script
              key={`ld-json-${idx}`}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
          ))}
        {!isAdminRoute &&
          parsedHead.metas.map((attrs, i) => <meta key={`gm-${i}`} {...attrs} />)}
        {!isAdminRoute &&
          parsedHead.links.map((attrs, i) => <link key={`gl-${i}`} {...attrs} />)}
        {!isAdminRoute &&
          parsedHead.styles.map((css, i) => (
            <style
              key={`gs-${i}`}
              dangerouslySetInnerHTML={{ __html: css }}
            />
          ))}
        {!isAdminRoute &&
          parsedHead.scripts.map((sc, i) =>
            sc.attrs.src ? (
              <script key={`gsc-${i}`} {...sc.attrs} />
            ) : (
              <script
                key={`gsc-${i}`}
                {...sc.attrs}
                dangerouslySetInnerHTML={{ __html: sc.inline }}
              />
            )
          )}
      </head>
      <body
        className={
          isAdminRoute
            ? "min-h-screen bg-slate-50 text-slate-900 antialiased"
            : "min-h-screen bg-black text-white antialiased"
        }
      >
        {isAdminRoute ? (
          children
        ) : (
          <>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
            {footerScripts.trim() ? (
              <GlobalScriptsRunner html={footerScripts} slot="footer" />
            ) : null}
          </>
        )}
      </body>
    </html>
  );
}
