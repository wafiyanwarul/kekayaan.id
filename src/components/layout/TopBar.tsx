"use client"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Check, ChevronDown, Languages, LogOut, Moon, Sun } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useAppPreferences, type AppLanguage } from "@/components/providers/AppPreferencesProvider"
import { cn } from "@/lib/utils"

const titleKeys: Record<string, Parameters<ReturnType<typeof useAppPreferences>["t"]>[0]> = {
  "/dashboard": "nav.dashboard",
  "/assets": "nav.assets",
  "/goals": "nav.goals",
  "/finance": "nav.finance",
  "/settings": "nav.settings",
}

const LANGUAGE_OPTIONS: Array<{ value: AppLanguage; short: string; label: string }> = [
  { value: "id", short: "ID", label: "Indonesia" },
  { value: "en", short: "EN", label: "English" },
  { value: "ja", short: "日本語", label: "日本語" },
]

function getTodayLabel(language: AppLanguage) {
  const locale = language === "ja" ? "ja-JP" : language === "en" ? "en-US" : "id-ID"

  return new Date().toLocaleDateString(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function TopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const { language, setLanguage, setTheme, t, theme } = useAppPreferences()
  const base = "/" + pathname.split("/")[1]
  const [todayLabel, setTodayLabel] = useState("")
  const [loggingOut, setLoggingOut] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTodayLabel(getTodayLabel(language))
  }, [language])

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setLangOpen(false)
    }
    document.addEventListener("mousedown", handleOutside)
    document.addEventListener("keydown", handleEsc)
    return () => {
      document.removeEventListener("mousedown", handleOutside)
      document.removeEventListener("keydown", handleEsc)
    }
  }, [])

  async function handleLogout() {
    setLoggingOut(true)
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  const currentLang = LANGUAGE_OPTIONS.find((l) => l.value === language) ?? LANGUAGE_OPTIONS[0]

  return (
    <header className="border-b bg-card px-4 md:px-6 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {/* App logo on mobile instead of menu toggle */}
        <div className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg bg-primary/5 text-primary ring-1 ring-primary/10 overflow-hidden shrink-0">
          <img src="/android-chrome-192x192.png" alt="logo" className="h-6 w-6 object-contain" />
        </div>
        <h1 className="text-base font-semibold">{t(titleKeys[base] ?? "nav.dashboard")}</h1>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1e2235] text-muted-foreground transition hover:bg-white/5 hover:text-foreground cursor-pointer"
          title={t("topbar.theme")}
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Custom Language Dropdown */}
        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            title={t("topbar.language")}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#1e2235] bg-card px-3 text-xs font-semibold text-foreground transition hover:bg-white/5 cursor-pointer"
          >
            <Languages className="h-4 w-4 text-muted-foreground" />
            <span>{currentLang.short}</span>
            <ChevronDown className={cn("h-3.5 w-3.5 text-muted-foreground transition-transform duration-150", langOpen && "rotate-180")} />
          </button>

          {langOpen && (
            <div
              role="listbox"
              className="absolute right-0 z-[70] mt-1.5 w-40 overflow-hidden rounded-xl border border-[#1e2235] bg-[#131622] p-1 shadow-2xl"
            >
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = opt.value === language
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setLanguage(opt.value)
                      setLangOpen(false)
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition cursor-pointer",
                      active
                        ? "bg-indigo-600/20 text-indigo-300 font-semibold"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-7 text-left font-bold text-[11px] opacity-80">{opt.short}</span>
                      <span>{opt.label}</span>
                    </span>
                    {active && <Check className="h-3.5 w-3.5 text-indigo-400 shrink-0" />}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <span className="hidden text-xs text-muted-foreground lg:inline">{todayLabel}</span>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-red-500/30 dark:border-red-500/20 px-3 text-xs font-semibold text-red-600 dark:text-red-300 transition hover:bg-red-500/10 dark:hover:bg-red-500/15 hover:text-red-700 dark:hover:text-red-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">{loggingOut ? "..." : t("topbar.logout")}</span>
        </button>
      </div>
    </header>
  )
}
