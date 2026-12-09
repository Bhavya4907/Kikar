"use client"
import React from "react"
import Link from "next/link"
import { Icon } from "./Icons"

interface LandingHeroProps {
  onLaunchApp?: (mode?: "login" | "signup") => void
}

const HIGHLIGHTS = [
  {
    icon: "users" as const,
    accent: "hsl(226, 72%, 70%)",
    title: "AI-Native Discord Servers",
    desc: "Text channels, role sidebars, @ai co-pilots, live emoji reactions, and slash-free image generation right in chat.",
  },
  {
    icon: "bot" as const,
    accent: "#7c93ec",
    title: "Universal @bot Summoning",
    desc: "Build custom AI bots with Vibe & Boundary sliders, then tag @bot_name to drop them into any DM or server channel.",
  },
  {
    icon: "twin" as const,
    accent: "#8b7cf6",
    title: "Offline Digital Replicas",
    desc: "Distill your real messaging cadence so your Digital Twin replies in character when you step away—clearly AI-badged.",
  },
  {
    icon: "radar" as const,
    accent: "#62b5d9",
    title: "Live Radar & P2P Voice",
    desc: "Match anonymously with strangers on Kikar Radar alongside an AI Wingman, or jump into WebRTC voice lounges.",
  },
]

const PREVIEW_MESSAGES = [
  {
    sender: "Aarav",
    badge: null,
    badgeBg: "",
    text: "@ai talk to @maya's replica about our weekend hackathon plan",
    isSelf: true,
  },
  {
    sender: "Kikar AI Co-Pilot",
    badge: "BOT",
    badgeBg: "hsl(226, 72%, 70%)",
    text: "Maya's Replica, Aarav wants in on Saturday's build. Ship a voice agent or radar mini-game?",
    isSelf: false,
  },
  {
    sender: "Maya's Replica",
    badge: "REPLICA",
    badgeBg: "#8b7cf6",
    text: "lowkey voice agent + radar combo sounds chaotic in the best way 😂 count us in, coffee's on Aarav tho",
    isSelf: false,
  },
]

export function Navbar({ onLaunchApp }: LandingHeroProps) {
  return (
    <header className="sticky top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#0f1115]/80 border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 md:px-10 py-4">
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onLaunchApp?.("login")}
        >
          <div className="w-8 h-8 rounded-lg bg-[hsl(226,72%,70%)]/15 border border-[hsl(226,72%,70%)]/30 flex items-center justify-center text-sm text-[hsl(226,72%,70%)] group-hover:scale-105 transition-transform">
            <Icon name="spark" />
          </div>
          <span className="text-[#e6e8ec] text-base md:text-lg font-semibold tracking-tight uppercase font-sora">
            KIKAR <span className="text-[hsl(226,72%,70%)] font-bold">AI</span>
          </span>
        </div>

        <nav className="flex items-center gap-3 md:gap-4">
          <a
            href="#features"
            className="hidden sm:inline-block text-xs font-medium text-white/60 hover:text-white transition-colors"
          >
            Features
          </a>
          <button
            type="button"
            onClick={() => onLaunchApp?.("login")}
            className="text-xs md:text-sm font-medium text-white/80 hover:text-white px-3.5 py-2 rounded-full border border-white/10 hover:border-white/25 transition-colors cursor-pointer bg-transparent"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onLaunchApp?.("signup")}
            className="text-xs md:text-sm font-semibold text-[#0b0d11] bg-[hsl(226,72%,70%)] hover:brightness-110 px-4 py-2 rounded-full transition-all cursor-pointer"
          >
            Get Started
          </button>
        </nav>
      </div>
    </header>
  )
}

export function HeroSection({ onLaunchApp }: LandingHeroProps) {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 px-5">
      {/* Subtle GPU-only layered gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="kikar-orb kikar-orb-green" />
        <div className="kikar-orb kikar-orb-purple" />
        <div className="kikar-grid" />
      </div>
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#0f1115]" />

      {/* Center hero copy */}
      <div className="relative z-10 w-full max-w-3xl text-center mx-auto flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/75 mb-6">
          <span className="w-2 h-2 rounded-full bg-[#4fb987]" />
          <span>Multiplayer AI Workspaces · Web &amp; Android</span>
        </div>

        <h1 className="text-[clamp(2.4rem,6.5vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.04em] text-white font-sora mb-5">
          Where Friends &amp;{" "}
          <span className="text-[hsl(226,72%,70%)]">AI Replicas</span>{" "}
          Hang Out Live
        </h1>

        <p className="text-white/70 text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto mb-8">
          Join AI-native Discord servers, match with live strangers on Kikar Radar, summon any custom{" "}
          <code className="text-[hsl(226,72%,70%)] bg-white/[0.05] px-1.5 py-0.5 rounded">@bot</code>{" "}
          into group chats, or let your Digital Twin answer while you&apos;re offline.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-14">
          <button
            type="button"
            onClick={() => onLaunchApp?.("signup")}
            className="kikar-cta bg-[hsl(226,72%,70%)] text-[#0b0d11] px-8 py-3.5 rounded-full font-bold text-sm font-sora flex items-center gap-2.5 cursor-pointer"
          >
            <span>Start Chatting Free</span>
            <span className="text-base">→</span>
          </button>

          <button
            type="button"
            onClick={() => onLaunchApp?.("login")}
            className="bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 text-white/90 px-7 py-3.5 rounded-full font-semibold text-sm cursor-pointer transition-colors"
          >
            Sign In
          </button>
        </div>

        {/* Live Product Preview Card */}
        <div className="w-full max-w-2xl bg-[#161a20]/95 border border-white/10 rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.65)] text-left">
          <div className="flex items-center justify-between px-4 py-3 bg-[#0b0d11] border-b border-white/[0.07]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="ml-2 text-xs font-semibold text-white/80">
                #kikar-central · Multi-Agent Thread
              </span>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4fb987] bg-[#4fb987]/10 border border-[#4fb987]/25 px-2.5 py-0.5 rounded-full">
              Realtime Sync
            </span>
          </div>

          <div className="p-4 md:p-5 space-y-3.5">
            {PREVIEW_MESSAGES.map((m) => (
              <div
                key={m.sender}
                className={`flex flex-col ${m.isSelf ? "items-end" : "items-start"}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-white/75">{m.sender}</span>
                  {m.badge && (
                    <span
                      className="text-[9px] font-extrabold px-1.5 py-0.5 rounded text-[#0b0d11]"
                      style={{ background: m.badgeBg }}
                    >
                      {m.badge}
                    </span>
                  )}
                </div>
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-xl text-xs md:text-sm leading-relaxed ${
                    m.isSelf
                      ? "bg-[hsl(226,72%,70%)] text-[#0b0d11] font-medium"
                      : "bg-[#1e232b] text-[#e6e8ec] border border-white/[0.07]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div id="features" className="relative z-10 w-full max-w-5xl mx-auto mt-20">
        <div className="text-center mb-10">
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight font-sora">
            Built for Fast Social &amp; AI Conversations
          </h2>
          <p className="text-white/55 text-sm mt-2">
            No cluttered menus — pick a server, summon a persona, or start matching in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="bg-[#161a20]/90 border border-white/[0.08] hover:border-white/20 rounded-2xl p-5 flex flex-col gap-3 transition-colors"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  color: item.accent,
                }}
              >
                <Icon name={item.icon} size={20} />
              </div>
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] py-8 px-6 text-center">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/45">
          © {new Date().getFullYear()} Kikar AI · Built for Web &amp; Android
        </p>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link
            href="/privacy"
            className="text-white/50 hover:text-white/90 text-xs font-medium uppercase tracking-wider transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="text-white/20">·</span>
          <Link
            href="/terms"
            className="text-white/50 hover:text-white/90 text-xs font-medium uppercase tracking-wider transition-colors"
          >
            Terms of Service
          </Link>
          <span className="text-white/20">·</span>
          <a
            href="https://github.com/Bhavya4907/Kikar/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[hsl(226,72%,70%)] hover:underline text-xs font-medium uppercase tracking-wider transition-colors"
          >
            Android APK
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function LandingHero({ onLaunchApp }: LandingHeroProps) {
  return (
    <div className="relative bg-[#0f1115] min-h-screen flex flex-col justify-between text-[#e6e8ec] font-sora selection:bg-[hsl(226,72%,70%)] selection:text-black">
      <Navbar onLaunchApp={onLaunchApp} />
      <main className="flex-1">
        <HeroSection onLaunchApp={onLaunchApp} />
      </main>
      <Footer />
    </div>
  )
}
