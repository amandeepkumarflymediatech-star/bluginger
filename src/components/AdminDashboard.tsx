"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { CKEditorField } from "@/components/admin/CKEditorField";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { PaginationBar } from "@/components/admin/PaginationBar";
import { SITE_INFO } from "@/data/site";

type SectionId =
  | "overview"
  | "blogs"
  | "seo"
  | "faqs"
  | "scripts"
  | "turnstile"
  | "submissions";

interface BlogItem {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  author: string;
  status: "draft" | "published";
  view_count: number;
  seo_title: string | null;
  seo_description: string | null;
  og_image: string | null;
  canonical_url: string | null;
  robots: string | null;
  updated_at: string;
}

interface SeoItem {
  route: string;
  title: string;
  description: string;
  og_title: string;
  og_description: string;
  og_image: string;
  canonical_url: string;
  robots: string;
  json_ld: string;
  customized: boolean;
}

interface FaqDbItem {
  id: number;
  page_route: string;
  question: string;
  answer: string;
  sort_order: number;
  is_active: number;
}

interface BookingItem {
  id: number;
  name: string;
  phone: string;
  email: string;
  booking_date: string;
  booking_time: string;
  guests: number;
  seating: string;
  special_requests: string | null;
  status: "pending" | "confirmed" | "cancelled";
  email_sent: number;
  created_at: string;
}

interface EnquiryItem {
  id: number;
  name: string | null;
  phone: string | null;
  email: string;
  message: string | null;
  email_sent: number;
  created_at: string;
}

const EMPTY_BLOG = {
  id: 0,
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  featured_image: "/media/2026/12/IMG_9322-scaled.webp",
  author: "Blu Ginger Team",
  status: "published" as "draft" | "published",
  view_count: 0,
  seo_title: "",
  seo_description: "",
  og_image: "",
  canonical_url: "",
  robots: "index, follow",
};

const EMPTY_SEO: SeoItem = {
  route: "",
  title: "",
  description: "",
  og_title: "",
  og_description: "",
  og_image: "",
  canonical_url: "",
  robots: "index, follow",
  json_ld: "",
  customized: false,
};

const EMPTY_FAQ = {
  id: 0,
  page_route: "/",
  question: "",
  answer: "",
  sort_order: 1,
  is_active: true,
};

const NAV_ITEMS: { id: SectionId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "blogs", label: "Blogs & Articles", icon: FileText },
  { id: "seo", label: "Dynamic Page SEO", icon: Globe },
  { id: "faqs", label: "FAQ Manager", icon: HelpCircle },
  { id: "scripts", label: "Scripts, Robots & LLMs", icon: Code2 },
  { id: "turnstile", label: "Turnstile CAPTCHA", icon: ShieldCheck },
  { id: "submissions", label: "Bookings & Enquiries", icon: Inbox },
];

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#F6A704] focus:outline-none focus:ring-1 focus:ring-[#F6A704]";

export function AdminDashboard({
  adminEmail,
  mysqlConfigured,
}: {
  adminEmail: string;
  mysqlConfigured: boolean;
}) {
  const router = useRouter();
  const [section, setSection] = useState<SectionId>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Blogs
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [blogView, setBlogView] = useState<"list" | "edit">("list");
  const [blogEditTab, setBlogEditTab] = useState<"content" | "seo">("content");
  const [blogForm, setBlogForm] = useState(EMPTY_BLOG);
  const [blogEditorNonce, setBlogEditorNonce] = useState(1);
  const [blogSearch, setBlogSearch] = useState("");
  const [blogPage, setBlogPage] = useState(1);

  // SEO
  const [seoRoutes, setSeoRoutes] = useState<SeoItem[]>([]);
  const [seoView, setSeoView] = useState<"list" | "edit">("list");
  const [seoIsNew, setSeoIsNew] = useState(false);
  const [seoForm, setSeoForm] = useState<SeoItem>(EMPTY_SEO);
  const [seoSearch, setSeoSearch] = useState("");
  const [seoPage, setSeoPage] = useState(1);

  // FAQs
  const [faqs, setFaqs] = useState<FaqDbItem[]>([]);
  const [faqView, setFaqView] = useState<"list" | "edit">("list");
  const [faqForm, setFaqForm] = useState(EMPTY_FAQ);
  const [faqRouteFilter, setFaqRouteFilter] = useState("ALL");
  const [faqPage, setFaqPage] = useState(1);

  // Scripts / Robots / LLMs / Turnstile
  const [scriptsSubTab, setScriptsSubTab] = useState<"scripts" | "robots" | "llms">("scripts");
  const [headerScripts, setHeaderScripts] = useState("");
  const [footerScripts, setFooterScripts] = useState("");
  const [robotsAllow, setRobotsAllow] = useState("/");
  const [robotsDisallow, setRobotsDisallow] = useState("/admin/\n/api/");
  const [llmsTxt, setLlmsTxt] = useState("");
  const [turnstileEnabled, setTurnstileEnabled] = useState(false);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState("");
  const [turnstileSecretKey, setTurnstileSecretKey] = useState("");

  // Submissions
  const [subTab, setSubTab] = useState<"bookings" | "enquiries">("bookings");
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [bookingsPage, setBookingsPage] = useState(1);
  const [enquiriesPage, setEnquiriesPage] = useState(1);

  function notify(type: "ok" | "err", text: string) {
    setToast({ type, text });
    setTimeout(() => setToast(null), 5000);
  }

  async function loadBlogs() {
    const res = await fetch("/api/admin/blogs");
    if (res.ok) {
      const data = await res.json();
      setBlogs(data.blogs || []);
    }
  }

  async function loadSeo() {
    const res = await fetch("/api/admin/seo");
    if (res.ok) {
      const data = await res.json();
      setSeoRoutes(data.routes || []);
    }
  }

  async function loadFaqs() {
    const res = await fetch("/api/admin/faqs");
    if (res.ok) {
      const data = await res.json();
      setFaqs(data.faqs || []);
    }
  }

  async function loadSettings() {
    const res = await fetch("/api/admin/settings");
    if (res.ok) {
      const data = await res.json();
      setHeaderScripts(data.headerScripts || "");
      setFooterScripts(data.footerScripts || "");
      setRobotsAllow(data.robotsAllow || "/");
      setRobotsDisallow(data.robotsDisallow || "/admin/\n/api/");
      setLlmsTxt(data.llmsTxt || "");
      setTurnstileEnabled(Boolean(data.turnstileEnabled));
      setTurnstileSiteKey(data.turnstileSiteKey || "");
      setTurnstileSecretKey(data.turnstileSecretKey || "");
    }
  }

  async function loadSubmissions() {
    const res = await fetch("/api/admin/submissions");
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings || []);
      setEnquiries(data.enquiries || []);
    }
  }

  useEffect(() => {
    loadBlogs();
    loadSeo();
    loadFaqs();
    loadSettings();
    loadSubmissions();
  }, []);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  // Blog handlers
  function startNewBlog() {
    setBlogForm(EMPTY_BLOG);
    setBlogEditorNonce((n) => n + 1);
    setBlogEditTab("content");
    setBlogView("edit");
  }

  function startEditBlog(b: BlogItem) {
    setBlogForm({
      id: b.id,
      title: b.title || "",
      slug: b.slug || "",
      excerpt: b.excerpt || "",
      content: b.content || "",
      featured_image: b.featured_image || "",
      author: b.author || "Blu Ginger Team",
      status: b.status === "published" ? "published" : "draft",
      view_count: Number(b.view_count || 0),
      seo_title: b.seo_title || "",
      seo_description: b.seo_description || "",
      og_image: b.og_image || "",
      canonical_url: b.canonical_url || "",
      robots: b.robots || "index, follow",
    });
    setBlogEditorNonce((n) => n + 1);
    setBlogEditTab("content");
    setBlogView("edit");
  }

  async function handleSaveBlog(e: FormEvent) {
    e.preventDefault();
    const isEdit = blogForm.id > 0;
    const url = isEdit ? `/api/admin/blogs/${blogForm.id}` : "/api/admin/blogs";
    const res = await fetch(url, {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blogForm),
    });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || "Failed to save blog.");
      return;
    }
    notify("ok", isEdit ? "Blog article updated!" : "Blog article created!");
    setBlogView("list");
    await loadBlogs();
  }

  async function handleDeleteBlog(id: number) {
    if (!confirm("Delete this blog article permanently?")) return;
    const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("ok", "Blog deleted.");
      await loadBlogs();
    } else {
      const data = await res.json();
      notify("err", data.error || "Failed to delete blog.");
    }
  }

  // SEO handlers
  function startNewSeo() {
    setSeoIsNew(true);
    setSeoForm(EMPTY_SEO);
    setSeoView("edit");
  }

  function startEditSeo(item: SeoItem) {
    setSeoIsNew(false);
    setSeoForm({ ...item });
    setSeoView("edit");
  }

  async function handleSaveSeo(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/seo", {
      method: seoIsNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(seoForm),
    });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || "Failed to save SEO.");
      return;
    }
    notify("ok", `Saved SEO metadata for ${seoForm.route}`);
    setSeoView("list");
    await loadSeo();
  }

  async function handleDeleteSeo(route: string) {
    if (!confirm(`Remove DB SEO override for ${route}?`)) return;
    const res = await fetch(
      `/api/admin/seo?route=${encodeURIComponent(route)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      notify("ok", `Removed SEO override for ${route}`);
      await loadSeo();
    } else {
      const data = await res.json();
      notify("err", data.error || "Failed to remove SEO override.");
    }
  }

  // FAQ handlers
  function startNewFaq() {
    setFaqForm(EMPTY_FAQ);
    setFaqView("edit");
  }

  function startEditFaq(item: FaqDbItem) {
    setFaqForm({
      id: item.id,
      page_route: item.page_route,
      question: item.question,
      answer: item.answer,
      sort_order: item.sort_order,
      is_active: item.is_active === 1,
    });
    setFaqView("edit");
  }

  async function handleSaveFaq(e: FormEvent) {
    e.preventDefault();
    const isEdit = faqForm.id > 0;
    const res = await fetch("/api/admin/faqs", {
      method: isEdit ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(faqForm),
    });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || "Failed to save FAQ.");
      return;
    }
    notify("ok", isEdit ? "FAQ updated!" : "FAQ created!");
    setFaqView("list");
    await loadFaqs();
  }

  async function handleDeleteFaq(id: number) {
    if (!confirm("Delete this FAQ item?")) return;
    const res = await fetch(`/api/admin/faqs?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("ok", "FAQ deleted.");
      await loadFaqs();
    } else {
      const data = await res.json();
      notify("err", data.error || "Failed to delete FAQ.");
    }
  }

  // Settings handlers
  async function handleSaveSettings(payload: Record<string, unknown>, msg: string) {
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      notify("err", data.error || "Failed to save settings.");
      return;
    }
    notify("ok", msg);
    await loadSettings();
  }

  async function handleBookingStatus(
    id: number,
    status: "pending" | "confirmed" | "cancelled"
  ) {
    const res = await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      notify("ok", `Booking #${id} marked as ${status}.`);
      await loadSubmissions();
    }
  }

  // Filtered & paginated lists
  const filteredBlogs = useMemo(() => {
    const q = blogSearch.trim().toLowerCase();
    return blogs.filter(
      (b) =>
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.slug.toLowerCase().includes(q)
    );
  }, [blogs, blogSearch]);

  const BLOG_PAGE_SIZE = 5;
  const pagedBlogs = filteredBlogs.slice(
    (blogPage - 1) * BLOG_PAGE_SIZE,
    blogPage * BLOG_PAGE_SIZE
  );

  const filteredSeo = useMemo(() => {
    const q = seoSearch.trim().toLowerCase();
    return seoRoutes.filter(
      (r) =>
        !q ||
        r.route.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q)
    );
  }, [seoRoutes, seoSearch]);

  const SEO_PAGE_SIZE = 6;
  const pagedSeo = filteredSeo.slice(
    (seoPage - 1) * SEO_PAGE_SIZE,
    seoPage * SEO_PAGE_SIZE
  );

  const filteredFaqs = useMemo(() => {
    return faqs.filter(
      (f) => faqRouteFilter === "ALL" || f.page_route === faqRouteFilter
    );
  }, [faqs, faqRouteFilter]);

  const FAQ_PAGE_SIZE = 5;
  const pagedFaqs = filteredFaqs.slice(
    (faqPage - 1) * FAQ_PAGE_SIZE,
    faqPage * FAQ_PAGE_SIZE
  );

  const BOOKINGS_PAGE_SIZE = 6;
  const pagedBookings = bookings.slice(
    (bookingsPage - 1) * BOOKINGS_PAGE_SIZE,
    bookingsPage * BOOKINGS_PAGE_SIZE
  );

  const ENQUIRIES_PAGE_SIZE = 5;
  const pagedEnquiries = enquiries.slice(
    (enquiriesPage - 1) * ENQUIRIES_PAGE_SIZE,
    enquiriesPage * ENQUIRIES_PAGE_SIZE
  );

  const totalBlogViews = blogs.reduce((acc, b) => acc + Number(b.view_count || 0), 0);
  const currentNav = NAV_ITEMS.find((n) => n.id === section) ?? NAV_ITEMS[0];

  function selectSection(id: SectionId) {
    setSection(id);
    setSidebarOpen(false);
    if (id === "blogs") setBlogView("list");
    if (id === "seo") setSeoView("list");
    if (id === "faqs") setFaqView("list");
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      {/* Mobile / Tablet Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* White Responsive Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white shadow-sm transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
          <Link href="/" className="inline-flex items-center rounded-lg bg-slate-950 px-3 py-1.5">
            <img
              src={SITE_INFO.logo}
              alt={SITE_INFO.name}
              className="h-6 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectSection(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                  active
                    ? "bg-[#F6A704] text-slate-950 shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? "text-slate-950" : "text-slate-500"}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-slate-200 bg-slate-50/70 p-4 text-xs">
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <div className="truncate font-semibold text-slate-900">{adminEmail}</div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11px]">
              <span
                className={`inline-block h-2 w-2 rounded-full ${
                  mysqlConfigured ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              <span className="text-slate-500">
                MySQL: {mysqlConfigured ? "Connected" : "Not configured"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white py-2 text-[11px] font-medium text-slate-700 hover:border-[#F6A704] hover:text-slate-950"
            >
              <ExternalLink className="h-3 w-3" />
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white py-2 text-[11px] font-medium text-slate-700 hover:border-red-400 hover:text-red-600"
            >
              <LogOut className="h-3 w-3" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top White Bar */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:border-[#F6A704] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-600">
                Blu Ginger Admin
              </p>
              <h1 className="text-base font-semibold text-slate-900 md:text-lg">
                {currentNav.label}
              </h1>
            </div>
          </div>

          {toast && (
            <div
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                toast.type === "ok"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {toast.text}
            </div>
          )}
        </header>

        {/* Workspace Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {!mysqlConfigured && (
            <div className="mb-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800">
              MySQL is not configured. Check <code>.env.local</code> to enable persistence.
            </div>
          )}

          {/* 1. OVERVIEW */}
          {section === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  { label: "Blog Articles", val: blogs.length, sub: `${blogs.filter((b) => b.status === "published").length} published`, go: "blogs" as SectionId },
                  { label: "Total Blog Views", val: totalBlogViews.toLocaleString(), sub: "Tracked live on /blog/[slug]", go: "blogs" as SectionId },
                  { label: "Dynamic SEO Routes", val: seoRoutes.length, sub: `${seoRoutes.filter((r) => r.customized).length} customized in DB`, go: "seo" as SectionId },
                  { label: "Dynamic FAQs", val: faqs.length, sub: `${faqs.filter((f) => f.is_active === 1).length} active with <head> JSON-LD`, go: "faqs" as SectionId },
                  { label: "Table Bookings", val: bookings.length, sub: `${bookings.filter((b) => b.status === "pending").length} pending`, go: "submissions" as SectionId },
                  { label: "Turnstile CAPTCHA", val: turnstileEnabled ? "Enabled" : "Off", sub: "Contact & Booking protection", go: "turnstile" as SectionId },
                ].map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => selectSection(c.go)}
                    className="rounded-xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:border-[#F6A704] hover:shadow-md"
                  >
                    <p className="text-xs font-medium text-slate-500">{c.label}</p>
                    <div className="mt-1.5 text-2xl font-semibold text-amber-600">{c.val}</div>
                    <p className="mt-1 text-xs text-slate-500">{c.sub}</p>
                  </button>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
                <h2 className="text-sm font-semibold text-slate-900">
                  Dynamic SEO &amp; Discovery Files
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-4">
                  {[
                    { label: "sitemap.xml", href: "/sitemap.xml" },
                    { label: "robots.txt", href: "/robots.txt" },
                    { label: "llms.txt", href: "/llms.txt" },
                    { label: "/blog", href: "/blog" },
                  ].map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 hover:border-[#F6A704] hover:bg-amber-50/40 hover:text-slate-950"
                    >
                      <span>{l.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-amber-600" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 2. BLOGS & ARTICLES */}
          {section === "blogs" && blogView === "list" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative min-w-[220px] flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={blogSearch}
                    onChange={(e) => {
                      setBlogSearch(e.target.value);
                      setBlogPage(1);
                    }}
                    placeholder="Search blog title or slug..."
                    className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#F6A704] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={startNewBlog}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6A704] px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                >
                  <Plus className="h-4 w-4" />
                  Create New Blog
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-600">
                    <tr>
                      <th className="px-3 py-2.5">Article</th>
                      <th className="px-3 py-2.5">Status</th>
                      <th className="px-3 py-2.5">Views</th>
                      <th className="px-3 py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pagedBlogs.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-slate-500">
                          No blog posts found. Click &ldquo;Create New Blog&rdquo; to add one.
                        </td>
                      </tr>
                    ) : (
                      pagedBlogs.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-50/70">
                          <td className="px-3 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={b.featured_image || "/media/2026/12/IMG_9322-scaled.webp"}
                                alt={b.title}
                                className="h-10 w-14 shrink-0 rounded border border-slate-200 object-cover"
                              />
                              <div className="min-w-0">
                                <div className="truncate font-semibold text-slate-900">{b.title}</div>
                                <div className="truncate text-[11px] text-slate-500">
                                  /blog/{b.slug} · {b.author}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <span
                              className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${
                                b.status === "published"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : "bg-slate-100 text-slate-600 border border-slate-200"
                              }`}
                            >
                              {b.status}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-slate-700">
                            <span className="inline-flex items-center gap-1">
                              <Eye className="h-3.5 w-3.5 text-amber-600" />
                              {Number(b.view_count || 0).toLocaleString()}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              {b.status === "published" && (
                                <Link
                                  href={`/blog/${b.slug}`}
                                  target="_blank"
                                  className="rounded border border-slate-300 bg-white p-1.5 text-slate-600 hover:border-[#F6A704] hover:text-amber-700"
                                  title="View live"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => startEditBlog(b)}
                                className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#F6A704] hover:text-slate-950"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteBlog(b.id)}
                                className="rounded border border-slate-300 bg-white p-1.5 text-red-600 hover:border-red-400 hover:bg-red-50"
                                title="Delete"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <PaginationBar
                page={blogPage}
                totalItems={filteredBlogs.length}
                pageSize={BLOG_PAGE_SIZE}
                onPageChange={setBlogPage}
              />
            </div>
          )}

          {section === "blogs" && blogView === "edit" && (
            <form
              onSubmit={handleSaveBlog}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setBlogView("list")}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#F6A704]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Blogs
                  </button>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {blogForm.id ? `Edit Blog #${blogForm.id}` : "Create New Blog"}
                  </h2>
                  {blogForm.id > 0 && (
                    <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                      <Eye className="h-3 w-3" />
                      {blogForm.view_count} views
                    </span>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setBlogEditTab("content")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      blogEditTab === "content"
                        ? "bg-[#F6A704] text-slate-950"
                        : "border border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    Article &amp; CKEditor
                  </button>
                  <button
                    type="button"
                    onClick={() => setBlogEditTab("seo")}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      blogEditTab === "seo"
                        ? "bg-[#F6A704] text-slate-950"
                        : "border border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    SEO &amp; OG Image
                  </button>
                </div>
              </div>

              {blogEditTab === "content" ? (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                      <label className="mb-1 block text-xs font-medium text-slate-700">Title *</label>
                      <input
                        type="text"
                        required
                        value={blogForm.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setBlogForm((f) => ({
                            ...f,
                            title: val,
                            slug:
                              f.id === 0
                                ? val
                                    .toLowerCase()
                                    .trim()
                                    .replace(/[^a-z0-9]+/g, "-")
                                    .replace(/^-+|-+$/g, "")
                                : f.slug,
                          }));
                        }}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Slug *</label>
                      <input
                        type="text"
                        required
                        value={blogForm.slug}
                        onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Status</label>
                        <select
                          value={blogForm.status}
                          onChange={(e) =>
                            setBlogForm({
                              ...blogForm,
                              status: e.target.value === "published" ? "published" : "draft",
                            })
                          }
                          className={INPUT_CLASS}
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-medium text-slate-700">Author</label>
                        <input
                          type="text"
                          value={blogForm.author}
                          onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 lg:grid-cols-2">
                    <ImageUploadField
                      label="Featured Image (Local Upload or URL)"
                      value={blogForm.featured_image}
                      onChange={(url) => setBlogForm({ ...blogForm, featured_image: url })}
                    />
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">
                        Short Excerpt
                      </label>
                      <textarea
                        rows={3}
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700">
                      Article Body (CKEditor HTML) *
                    </label>
                    <CKEditorField
                      editorKey={`blog-${blogForm.id}-${blogEditorNonce}`}
                      value={blogForm.content}
                      onChange={(html) => setBlogForm((f) => ({ ...f, content: html }))}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">SEO Title</label>
                      <input
                        type="text"
                        value={blogForm.seo_title}
                        onChange={(e) => setBlogForm({ ...blogForm, seo_title: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-700">Robots</label>
                      <input
                        type="text"
                        value={blogForm.robots}
                        onChange={(e) => setBlogForm({ ...blogForm, robots: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      SEO Meta Description
                    </label>
                    <textarea
                      rows={3}
                      value={blogForm.seo_description}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, seo_description: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <ImageUploadField
                    label="Blog OG Image (Local Upload or URL)"
                    value={blogForm.og_image}
                    onChange={(url) => setBlogForm({ ...blogForm, og_image: url })}
                  />

                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">
                      Canonical URL (optional)
                    </label>
                    <input
                      type="text"
                      value={blogForm.canonical_url}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, canonical_url: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end border-t border-slate-200 pt-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F6A704] px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                >
                  <Save className="h-4 w-4" />
                  {blogForm.id ? "Update Blog Post" : "Save Blog Post"}
                </button>
              </div>
            </form>
          )}

          {/* 3. DYNAMIC PAGE SEO */}
          {section === "seo" && seoView === "list" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative min-w-[220px] flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={seoSearch}
                    onChange={(e) => {
                      setSeoSearch(e.target.value);
                      setSeoPage(1);
                    }}
                    placeholder="Filter routes or titles..."
                    className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#F6A704] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={startNewSeo}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6A704] px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                >
                  <Plus className="h-4 w-4" />
                  Add SEO Route
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-600">
                    <tr>
                      <th className="px-3 py-2.5">Route</th>
                      <th className="px-3 py-2.5">Meta Title</th>
                      <th className="px-3 py-2.5">Source</th>
                      <th className="px-3 py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pagedSeo.map((r) => (
                      <tr key={r.route} className="hover:bg-slate-50/70">
                        <td className="px-3 py-3 font-mono font-medium text-amber-700">{r.route}</td>
                        <td className="max-w-md truncate px-3 py-3 text-slate-800">{r.title}</td>
                        <td className="px-3 py-3">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${
                              r.customized
                                ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border border-slate-200 bg-slate-100 text-slate-600"
                            }`}
                          >
                            {r.customized ? "MySQL" : "Default"}
                          </span>
                        </td>
                        <td className="px-3 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startEditSeo(r)}
                              className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#F6A704] hover:text-slate-950"
                            >
                              Edit
                            </button>
                            {r.customized && (
                              <button
                                type="button"
                                onClick={() => handleDeleteSeo(r.route)}
                                className="rounded border border-slate-300 bg-white p-1.5 text-red-600 hover:border-red-400 hover:bg-red-50"
                                title="Delete DB override"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <PaginationBar
                page={seoPage}
                totalItems={filteredSeo.length}
                pageSize={SEO_PAGE_SIZE}
                onPageChange={setSeoPage}
              />
            </div>
          )}

          {section === "seo" && seoView === "edit" && (
            <form
              onSubmit={handleSaveSeo}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSeoView("list")}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#F6A704]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Routes
                  </button>
                  <h2 className="text-sm font-semibold text-slate-900">
                    {seoIsNew ? "Create Custom SEO Route" : `Edit SEO: ${seoForm.route}`}
                  </h2>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Route Path *</label>
                  <input
                    type="text"
                    required
                    disabled={!seoIsNew}
                    value={seoForm.route}
                    onChange={(e) => setSeoForm({ ...seoForm, route: e.target.value })}
                    placeholder="/special-events"
                    className={`${INPUT_CLASS} font-mono disabled:bg-slate-100 disabled:text-slate-500`}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Robots Directive</label>
                  <input
                    type="text"
                    value={seoForm.robots}
                    onChange={(e) => setSeoForm({ ...seoForm, robots: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Meta Title *</label>
                  <input
                    type="text"
                    required
                    value={seoForm.title}
                    onChange={(e) => setSeoForm({ ...seoForm, title: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Canonical URL</label>
                  <input
                    type="text"
                    value={seoForm.canonical_url}
                    onChange={(e) => setSeoForm({ ...seoForm, canonical_url: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Meta Description</label>
                  <textarea
                    rows={2}
                    value={seoForm.description}
                    onChange={(e) => setSeoForm({ ...seoForm, description: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">OG Description</label>
                  <textarea
                    rows={2}
                    value={seoForm.og_description}
                    onChange={(e) => setSeoForm({ ...seoForm, og_description: e.target.value })}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <ImageUploadField
                  label="SEO OG Image (Local Upload or URL)"
                  value={seoForm.og_image}
                  onChange={(url) => setSeoForm({ ...seoForm, og_image: url })}
                />
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">OG Title</label>
                  <input
                    type="text"
                    value={seoForm.og_title}
                    onChange={(e) => setSeoForm({ ...seoForm, og_title: e.target.value })}
                    className={INPUT_CLASS}
                  />
                  <label className="mb-1 mt-3 block text-xs font-medium text-slate-700">
                    Custom JSON-LD Schema (optional valid JSON)
                  </label>
                  <textarea
                    rows={2}
                    value={seoForm.json_ld}
                    onChange={(e) => setSeoForm({ ...seoForm, json_ld: e.target.value })}
                    className={`${INPUT_CLASS} font-mono`}
                  />
                </div>
              </div>

              <div className="flex justify-end border-t border-slate-200 pt-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F6A704] px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                >
                  <Save className="h-4 w-4" />
                  Save SEO Metadata
                </button>
              </div>
            </form>
          )}

          {/* 4. DYNAMIC FAQ MANAGER */}
          {section === "faqs" && faqView === "list" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={faqRouteFilter}
                    onChange={(e) => {
                      setFaqRouteFilter(e.target.value);
                      setFaqPage(1);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-[#F6A704] focus:outline-none"
                  >
                    <option value="ALL">All Routes</option>
                    <option value="/">/ (Home)</option>
                    <option value="/about-us">/about-us</option>
                    <option value="all">all (Global / Every Page)</option>
                  </select>
                  <span className="text-xs text-slate-500">
                    Active FAQs auto-generate <code className="font-semibold text-amber-700">FAQPage</code> JSON-LD in <code>&lt;head&gt;</code>.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={startNewFaq}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6A704] px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                >
                  <Plus className="h-4 w-4" />
                  Add FAQ
                </button>
              </div>

              <div className="space-y-2.5">
                {pagedFaqs.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-500">
                    No FAQs found for this filter.
                  </p>
                ) : (
                  pagedFaqs.map((f) => (
                    <div
                      key={f.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800">
                            {f.page_route}
                          </span>
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                              f.is_active
                                ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border border-slate-200 bg-slate-100 text-slate-500"
                            }`}
                          >
                            {f.is_active ? "Active" : "Hidden"}
                          </span>
                          <span className="text-[11px] text-slate-500">Order: {f.sort_order}</span>
                        </div>
                        <div className="mt-1 font-semibold text-slate-900">{f.question}</div>
                        <div className="mt-0.5 line-clamp-1 text-slate-600">{f.answer}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEditFaq(f)}
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:border-[#F6A704]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFaq(f.id)}
                          className="rounded border border-slate-300 bg-white p-1.5 text-red-600 hover:border-red-400 hover:bg-red-50"
                          title="Delete FAQ"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <PaginationBar
                page={faqPage}
                totalItems={filteredFaqs.length}
                pageSize={FAQ_PAGE_SIZE}
                onPageChange={setFaqPage}
              />
            </div>
          )}

          {section === "faqs" && faqView === "edit" && (
            <form
              onSubmit={handleSaveFaq}
              className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5"
            >
              <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                <button
                  type="button"
                  onClick={() => setFaqView("list")}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#F6A704]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to FAQs
                </button>
                <h2 className="text-sm font-semibold text-slate-900">
                  {faqForm.id ? `Edit FAQ #${faqForm.id}` : "Create New FAQ"}
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Page Route</label>
                  <input
                    type="text"
                    value={faqForm.page_route}
                    onChange={(e) => setFaqForm({ ...faqForm, page_route: e.target.value })}
                    placeholder="/ or /about-us or all"
                    className={`${INPUT_CLASS} font-mono`}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Sort Order</label>
                  <input
                    type="number"
                    value={faqForm.sort_order}
                    onChange={(e) => setFaqForm({ ...faqForm, sort_order: Number(e.target.value) })}
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={faqForm.is_active}
                      onChange={(e) => setFaqForm({ ...faqForm, is_active: e.target.checked })}
                      className="h-4 w-4 accent-[#F6A704]"
                    />
                    Active (Display &amp; include in &lt;head&gt; FAQ Schema)
                  </label>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Question *</label>
                <input
                  type="text"
                  required
                  value={faqForm.question}
                  onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Answer *</label>
                <textarea
                  rows={4}
                  required
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  className={INPUT_CLASS}
                />
              </div>

              <div className="flex justify-end border-t border-slate-200 pt-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F6A704] px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                >
                  <Save className="h-4 w-4" />
                  Save FAQ
                </button>
              </div>
            </form>
          )}

          {/* 5. GLOBAL SCRIPTS, ROBOTS & LLMS */}
          {section === "scripts" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                {(
                  [
                    { id: "scripts", label: "Header & Footer Scripts" },
                    { id: "robots", label: "robots.txt Rules" },
                    { id: "llms", label: "llms.txt Content" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setScriptsSubTab(t.id)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                      scriptsSubTab === t.id
                        ? "bg-[#F6A704] text-slate-950"
                        : "border border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {scriptsSubTab === "scripts" && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-amber-700">
                      Global Header Scripts (Server-rendered inside &lt;head&gt;)
                    </label>
                    <textarea
                      rows={6}
                      value={headerScripts}
                      onChange={(e) => setHeaderScripts(e.target.value)}
                      placeholder="<!-- Google Tag Manager / GA4 / Meta Pixel / Verification Meta -->"
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 focus:border-[#F6A704] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-amber-700">
                      Global Footer Scripts (Before &lt;/body&gt;)
                    </label>
                    <textarea
                      rows={6}
                      value={footerScripts}
                      onChange={(e) => setFooterScripts(e.target.value)}
                      placeholder="<!-- Chat widget / GTM noscript / Tracking -->"
                      className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 focus:border-[#F6A704] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSaveSettings(
                        { headerScripts, footerScripts },
                        "Global Header & Footer scripts saved!"
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F6A704] px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                  >
                    <Save className="h-4 w-4" />
                    Save Scripts
                  </button>
                </div>
              )}

              {scriptsSubTab === "robots" && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-amber-700">
                        Allow Paths (one per line)
                      </label>
                      <textarea
                        rows={5}
                        value={robotsAllow}
                        onChange={(e) => setRobotsAllow(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 focus:border-[#F6A704] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-amber-700">
                        Disallow Paths (one per line)
                      </label>
                      <textarea
                        rows={5}
                        value={robotsDisallow}
                        onChange={(e) => setRobotsDisallow(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 focus:border-[#F6A704] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleSaveSettings(
                          { robotsAllow, robotsDisallow },
                          "robots.txt rules saved!"
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-[#F6A704] px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                    >
                      <Save className="h-4 w-4" />
                      Save robots.txt
                    </button>
                    <a
                      href="/robots.txt"
                      target="_blank"
                      className="text-xs font-medium text-amber-700 underline"
                    >
                      Preview /robots.txt
                    </a>
                  </div>
                </div>
              )}

              {scriptsSubTab === "llms" && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-600">
                    Leave empty to auto-generate <code>/llms.txt</code> dynamically from your routes,
                    restaurant details, published blogs, and FAQs, or enter custom content below.
                  </p>
                  <textarea
                    rows={10}
                    value={llmsTxt}
                    onChange={(e) => setLlmsTxt(e.target.value)}
                    placeholder="# Blu Ginger Indian Restaurant..."
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 font-mono text-xs text-slate-900 focus:border-[#F6A704] focus:bg-white focus:outline-none"
                  />
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleSaveSettings({ llmsTxt }, "llms.txt override saved!")
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-[#F6A704] px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
                    >
                      <Save className="h-4 w-4" />
                      Save llms.txt
                    </button>
                    <a
                      href="/llms.txt"
                      target="_blank"
                      className="text-xs font-medium text-amber-700 underline"
                    >
                      Preview /llms.txt
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 6. CLOUDFLARE TURNSTILE */}
          {section === "turnstile" && (
            <div className="max-w-2xl space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Cloudflare Turnstile (Contact &amp; Booking CAPTCHA)
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Protects <code>/contact-us</code> and <code>/book-a-table</code> forms with
                  server-side verification before sending Nodemailer emails.
                </p>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-900">
                <input
                  type="checkbox"
                  checked={turnstileEnabled}
                  onChange={(e) => setTurnstileEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[#F6A704]"
                />
                Enable Cloudflare Turnstile CAPTCHA
              </label>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Turnstile Site Key
                </label>
                <input
                  type="text"
                  value={turnstileSiteKey}
                  onChange={(e) => setTurnstileSiteKey(e.target.value)}
                  placeholder="0x4AAAAAAA..."
                  className={`${INPUT_CLASS} font-mono`}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Turnstile Secret Key
                </label>
                <input
                  type="password"
                  value={turnstileSecretKey}
                  onChange={(e) => setTurnstileSecretKey(e.target.value)}
                  placeholder="0x4AAAAAAA..."
                  className={`${INPUT_CLASS} font-mono`}
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  handleSaveSettings(
                    { turnstileEnabled, turnstileSiteKey, turnstileSecretKey },
                    "Cloudflare Turnstile settings saved!"
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#F6A704] px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-[#e59a00]"
              >
                <Save className="h-4 w-4" />
                Save Turnstile Settings
              </button>
            </div>
          )}

          {/* 7. BOOKINGS & ENQUIRIES */}
          {section === "submissions" && (
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs md:p-5">
              <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                <button
                  type="button"
                  onClick={() => setSubTab("bookings")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                    subTab === "bookings"
                      ? "bg-[#F6A704] text-slate-950"
                      : "border border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  <CalendarCheck className="h-3.5 w-3.5" />
                  Table Bookings ({bookings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSubTab("enquiries")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold ${
                    subTab === "enquiries"
                      ? "bg-[#F6A704] text-slate-950"
                      : "border border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  <Inbox className="h-3.5 w-3.5" />
                  Contact Enquiries ({enquiries.length})
                </button>
              </div>

              {subTab === "bookings" && (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-slate-700">
                      <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase text-slate-600">
                        <tr>
                          <th className="px-3 py-2">Guest</th>
                          <th className="px-3 py-2">Date &amp; Time</th>
                          <th className="px-3 py-2">Guests / Seating</th>
                          <th className="px-3 py-2">Email</th>
                          <th className="px-3 py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pagedBookings.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="py-8 text-center text-slate-500">
                              No table bookings yet.
                            </td>
                          </tr>
                        ) : (
                          pagedBookings.map((b) => (
                            <tr key={b.id} className="hover:bg-slate-50/70">
                              <td className="px-3 py-2.5">
                                <div className="font-semibold text-slate-900">{b.name}</div>
                                <div className="text-[11px] text-slate-500">
                                  {b.phone} · {b.email}
                                </div>
                              </td>
                              <td className="px-3 py-2.5">
                                {String(b.booking_date).slice(0, 10)} · {b.booking_time}
                              </td>
                              <td className="px-3 py-2.5">
                                {b.guests} ({b.seating})
                              </td>
                              <td className="px-3 py-2.5">
                                {b.email_sent ? (
                                  <span className="font-medium text-emerald-700">Sent</span>
                                ) : (
                                  <span className="font-medium text-amber-700">Not sent</span>
                                )}
                              </td>
                              <td className="px-3 py-2.5">
                                <select
                                  value={b.status}
                                  onChange={(e) =>
                                    handleBookingStatus(
                                      b.id,
                                      e.target.value as "pending" | "confirmed" | "cancelled"
                                    )
                                  }
                                  className="rounded border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900"
                                >
                                  <option value="pending">pending</option>
                                  <option value="confirmed">confirmed</option>
                                  <option value="cancelled">cancelled</option>
                                </select>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                  <PaginationBar
                    page={bookingsPage}
                    totalItems={bookings.length}
                    pageSize={BOOKINGS_PAGE_SIZE}
                    onPageChange={setBookingsPage}
                  />
                </>
              )}

              {subTab === "enquiries" && (
                <>
                  <div className="space-y-2.5">
                    {pagedEnquiries.length === 0 ? (
                      <p className="py-8 text-center text-xs text-slate-500">
                        No contact enquiries yet.
                      </p>
                    ) : (
                      pagedEnquiries.map((q) => (
                        <div
                          key={q.id}
                          className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-slate-900">
                              {q.name || "Guest"} · {q.email} · {q.phone || "No phone"}
                            </span>
                            <span
                              className={
                                q.email_sent
                                  ? "font-medium text-emerald-700"
                                  : "font-medium text-amber-700"
                              }
                            >
                              {q.email_sent ? "Email Sent" : "Email Not Sent"}
                            </span>
                          </div>
                          <p className="mt-1.5 text-slate-600">{q.message || "(No message)"}</p>
                        </div>
                      ))
                    )}
                  </div>
                  <PaginationBar
                    page={enquiriesPage}
                    totalItems={enquiries.length}
                    pageSize={ENQUIRIES_PAGE_SIZE}
                    onPageChange={setEnquiriesPage}
                  />
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
