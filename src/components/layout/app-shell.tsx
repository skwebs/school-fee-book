"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Bell, ChevronsRight, Command, Menu, Moon, PanelLeftClose, PanelRightClose, Search, Sun, X } from "lucide-react";
import { primaryNavigation, secondaryNavigation, type NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function NavLink({ item, active, onNavigate, compact = false }: { item: NavItem; active: boolean; onNavigate?: () => void; compact?: boolean }) {
  const Icon = item.icon;
  return <Link href={item.href} onClick={onNavigate} title={compact ? item.label : undefined} aria-current={active ? "page" : undefined}
    className={cn("group flex min-h-10 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors", active ? "bg-accent text-foreground" : "text-muted-foreground hover:bg-accent/70 hover:text-foreground", compact && "justify-center px-0")}>
    <Icon className={cn("size-[17px] shrink-0", active ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")} strokeWidth={1.8}/>
    {!compact && <><span className="min-w-0 flex-1 truncate">{item.label}</span>{item.badge && <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] tabular-nums text-muted-foreground">{item.badge}</span>}</>}
  </Link>;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [position, setPosition] = useState<"left" | "right">("left");
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [schoolName, setSchoolName] = useState("Your School");
  const [academicSession, setAcademicSession] = useState("2026–27");
  useEffect(() => {
    setMounted(true);
    const savedPosition = localStorage.getItem("workspace-sidebar-position");
    const savedCollapsed = localStorage.getItem("workspace-sidebar-collapsed");
    if (savedPosition === "left" || savedPosition === "right") setPosition(savedPosition);
    if (savedCollapsed === "true") setCollapsed(true);
  }, []);
  useEffect(() => { try { const raw=localStorage.getItem("school-fee-book-profile-v1"); if(raw){ const profile=JSON.parse(raw) as {schoolName?:string;academicSession?:string}; if(profile.schoolName?.trim())setSchoolName(profile.schoolName.trim()); if(profile.academicSession?.trim())setAcademicSession(profile.academicSession.trim()); } } catch { localStorage.removeItem("school-fee-book-profile-v1"); } }, []);
  useEffect(() => { const handleProfile=(event:Event)=>{ const profile=(event as CustomEvent<{schoolName?:string;academicSession?:string}>).detail; if(profile?.schoolName?.trim())setSchoolName(profile.schoolName.trim()); if(profile?.academicSession?.trim())setAcademicSession(profile.academicSession.trim()); }; window.addEventListener("school:profile-updated",handleProfile); return ()=>window.removeEventListener("school:profile-updated",handleProfile); }, []);
  useEffect(() => { setDrawerOpen(false); }, [pathname]);
  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setDrawerOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [drawerOpen]);
  useEffect(() => {
    const handlePosition = (event: Event) => {
      const value = (event as CustomEvent<"left" | "right">).detail;
      if (value === "left" || value === "right") setPosition(value);
    };
    window.addEventListener("workspace:sidebar-position", handlePosition);
    return () => window.removeEventListener("workspace:sidebar-position", handlePosition);
  }, []);
  const toggleCollapsed = () => { const next = !collapsed; setCollapsed(next); localStorage.setItem("workspace-sidebar-collapsed", String(next)); };
  const activeItem = [...primaryNavigation, ...secondaryNavigation].find(item => pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href + "/")));
  const sidebar = (mobile = false) => <aside className={cn("app-sidebar flex h-full flex-col border-border bg-sidebar", position === "right" ? "border-l" : "border-r", mobile && "w-[min(86vw,320px)] border-0 shadow-2xl", !mobile && collapsed ? "w-[76px]" : !mobile && "w-[260px]")}>
    <div className={cn("flex h-[68px] shrink-0 items-center gap-3 px-5", collapsed && !mobile && "justify-center px-0")}>
      <div className="grid size-8 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground"><Command className="size-[17px]"/></div>
      {(!collapsed || mobile) && <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold tracking-tight">FeeBook</p><p className="text-[11px] text-muted-foreground">{schoolName}</p></div>}
      {mobile && <Button variant="ghost" size="icon" className="ml-auto size-8" onClick={() => setDrawerOpen(false)} aria-label="Close navigation"><X className="size-4"/></Button>}
    </div>
    <div className={cn("px-3 pb-3", collapsed && !mobile && "px-2")}>
      <div className={cn("flex h-9 w-full items-center gap-2 rounded-xl border border-border/80 px-3 text-xs text-muted-foreground", collapsed && !mobile && "justify-center px-0")}><Search className="size-4"/>{(!collapsed || mobile) && <><span className="flex-1 text-left">Search</span><kbd className="rounded border border-border px-1 py-0.5 text-[10px]">⌘ K</kbd></>}</div>
    </div>
    <div className="sidebar-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-3">
      <nav aria-label="Primary navigation" className="space-y-1">{primaryNavigation.map((item,index)=><div key={item.href}>{(!collapsed||mobile)&&(index===0||primaryNavigation[index-1].group!==item.group)?<p className="mb-1 mt-4 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{item.group}</p>:null}<NavLink item={item} active={pathname===item.href||pathname.startsWith(item.href+"/")} compact={collapsed&&!mobile} onNavigate={mobile?()=>setDrawerOpen(false):undefined}/></div>)}</nav>
      {!mobile && <><div className="my-5 border-t border-border/70"/>
        <div className="mb-2 flex items-center justify-between px-3"><span className={cn("text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground", collapsed && "sr-only")}>Quick access</span></div>
        <nav aria-label="Secondary navigation" className="space-y-1">{secondaryNavigation.map(item => <NavLink key={item.href} item={item} active={pathname === item.href || pathname.startsWith(item.href + "/")} compact={collapsed} />)}</nav>
      </>}
    </div>
    <div className="shrink-0 border-t border-border/70 p-3">
      <div className={cn("flex items-center gap-3 rounded-xl p-2", collapsed && !mobile && "justify-center")}>
        <div className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-[11px] font-semibold text-white">SK</div>
        {(!collapsed || mobile) && <><div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">Administrator</p><p className="truncate text-[10px] text-muted-foreground">School account</p></div></>}
      </div>
    </div>
  </aside>;

  return <div className={cn("app-frame min-h-svh", position === "right" && "sidebar-right", collapsed && "sidebar-collapsed")}>
    <div className="desktop-sidebar">{sidebar()}</div>
    <div className="app-main min-w-0">
      <header className="app-header sticky top-0 z-30 flex h-[68px] items-center gap-3 border-b border-border/70 bg-background/85 px-4 backdrop-blur-xl sm:px-6">
        <Button variant="ghost" size="icon" className="mobile-menu size-9" onClick={() => setDrawerOpen(true)} aria-label="Open navigation"><Menu className="size-[18px]"/></Button>
        <div className="min-w-0 flex-1"><div className="flex items-center gap-2 text-xs text-muted-foreground"><span>Workspace</span><span className="text-border">/</span><span className="truncate font-medium text-foreground">{activeItem?.label ?? "Dashboard"}</span><span className="ml-2 hidden rounded-md bg-muted px-2 py-1 text-[10px] text-muted-foreground sm:inline">Session · {academicSession}</span></div></div>
        <Button asChild variant="ghost" size="icon" className="size-9"><Link href="/notifications" aria-label="Notifications"><Bell className="size-[17px]"/></Link></Button>
        <div className="hidden h-5 w-px bg-border sm:block"/>
        <Button variant="ghost" size="icon" className="size-9" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{mounted && theme === "dark" ? <Sun className="size-[17px]"/> : <Moon className="size-[17px]"/>}</Button>
        <div className="desktop-sidebar-control hidden md:flex"><Button variant="ghost" size="icon" className="size-9" onClick={toggleCollapsed} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>{position === "right" ? (collapsed ? <PanelRightClose className="size-4"/> : <ChevronsRight className="size-4"/>) : (collapsed ? <ChevronsRight className="size-4"/> : <PanelLeftClose className="size-4"/>)}</Button></div>
      </header>
      <main className="app-content mx-auto w-full max-w-[1440px] px-4 py-7 pb-28 sm:px-6 sm:py-9 md:px-8 md:pb-10">{children}</main>
    </div>
    <nav className="mobile-bottom-nav" aria-label="Secondary navigation">{secondaryNavigation.map(item => { const Icon = item.icon; const active = pathname === item.href || pathname.startsWith(item.href + "/"); return <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn("bottom-nav-item", active && "active")}><span className="relative"><Icon className="size-[19px]" strokeWidth={1.9}/>{item.badge && <span className="absolute -right-2 -top-1 grid size-3.5 place-items-center rounded-full bg-primary text-[8px] font-bold text-primary-foreground">{item.badge}</span>}</span><span>{item.label}</span></Link>; })}</nav>
    {drawerOpen && <div className="mobile-drawer-layer" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setDrawerOpen(false); }}><div className={cn("mobile-drawer", position === "right" && "drawer-right")} role="dialog" aria-modal="true" aria-label="Main navigation" tabIndex={-1}>{sidebar(true)}</div></div>}
  </div>;
}
