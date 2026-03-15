"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/primitives/badge";
import { Check, X, Copy, Terminal, ChevronRight, BarChart3, Activity, Shield, Zap, Search, Lock, Info, AlertTriangle, FileWarning, Globe, ShieldAlert, ShieldCheck, Ban } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DecryptedText from "../DecryptedText";
import PixelBlast from "../home/background/PixelBlast";
import { cn } from "@/lib/utils";
import { SiStripe, SiVercel, SiCloudflare, SiSupabase, SiOpenai, SiGithub } from "react-icons/si";

const tabs = [
    { id: "express", label: "Express", command: "app.use(mafaiExpress(..configs)) " },
    { id: "fastify", label: "Fastify", command: "fastify.register(mafaiFastify(..configs)) " },
    { id: "next", label: "Nextapi", command: "next-api-route-handler(mafaiNext(..configs)) " },
];

// --- Dynamic Threat Simulation Types & Data ---

type ThreatType = "SQL Injection" | "XSS Payload" | "Bot Attack" | "API Abuse" | "Credential Stuffing" | "DDoS Probe";
type WafStatus = "Missed" | "False Positive" | "Log Only";
type MafStatus = "Blocked" | "Challenge" | "Verified";

interface ThreatEvent {
    id: string;
    timestamp: number;
    type: ThreatType;
    payload: string;
    waf_status: WafStatus;
    maf_status: MafStatus;
    maf_context: string;
    origin: string;
}

const THREAT_TYPES: { type: ThreatType; payload: string; context: string }[] = [
    { type: "SQL Injection", payload: "' OR 1=1 --", context: "Pattern Match" },
    { type: "XSS Payload", payload: "<script>alert(1)</script>", context: "Heuristic Analysis" },
    { type: "Bot Attack", payload: "User-Agent: curl/7.64.1", context: "Device Fingerprint" },
    { type: "API Abuse", payload: "Rate Limit > 500/s", context: "Velocity Check" },
    { type: "Credential Stuffing", payload: "admin / P@ssword1", context: "Behavioral Auth" },
    { type: "DDoS Probe", payload: "SYN Flood (443)", context: "Flow Analysis" },
];

const ORIGINS = ["US-East", "EU-West", "AP-South", "SA-East", "CN-North"];

const generateThreat = (): ThreatEvent => {
    const template = THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)];
    const id = Math.random().toString(36).substring(7);
    
    // Simulate WAF failures vs MAF success
    let waf_status: WafStatus = "Missed";
    let maf_status: MafStatus = "Blocked";
    
    // Randomize some outcomes
    const rand = Math.random();
    if (rand > 0.7) {
        waf_status = "False Positive";
        maf_status = "Verified"; // MAF correctly identifies valid traffic that WAF blocked
    } else if (rand > 0.5) {
         waf_status = "Log Only";
         maf_status = "Challenge"; // MAF steps up auth
    }

    return {
        id,
        timestamp: Date.now(),
        type: template.type,
        payload: template.payload,
        waf_status: waf_status,
        maf_status: maf_status,
        maf_context: template.context,
        origin: ORIGINS[Math.floor(Math.random() * ORIGINS.length)]
    };
};

export function Hero() {
  // Animated stat counter: 15 days to 4 min
  const [stat, setStat] = useState(15);
  useEffect(() => {
    if (stat > 0.07) {
      const timeout = setTimeout(() => {
        setStat((prev) => Math.max(0.07, prev - 0.5));
      }, 60);
      return () => clearTimeout(timeout);
    }
  }, [stat]);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-32 pb-12 bg-[#0d1117]">
      <div className="absolute inset-0 -z-10 bg-[#0d1117]" />
      <div className="container mx-auto px-4 md:px-6 h-full flex items-center z-10 w-full relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 w-full pt-10 lg:pt-0">
          {/* Left: Main Hero Content */}
          <div className="flex-1 text-center lg:text-left w-full max-w-2xl flex flex-col items-center lg:items-start justify-center">
            <span className="mb-4 px-3 py-1 text-xs font-mono border border-[#4ade80]/40 bg-[#4ade80]/10 text-[#4ade80] uppercase tracking-wide rounded-full shadow backdrop-blur w-fit">A0.1 Hackathon Prototype</span>
            <h1 className="mb-4 text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-[#f0f6fc]">
              INTELLI-CREDIT
            </h1>
            <h2 className="mb-3 text-2xl md:text-3xl font-semibold text-[#4ade80]">Corporate credit appraisal from 21 days to 4 minutes.</h2>
            <p className="mb-8 text-lg md:text-xl text-[#8b949e] max-w-xl mx-auto lg:mx-0">
              A 9-stage multi-agent AI pipeline for Indian banking
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto justify-center lg:justify-start">
              <a href="#architecture" className="px-6 py-3 rounded-lg bg-[#4ade80] text-[#0d1117] font-bold text-base shadow hover:bg-[#22c55e] transition-colors duration-200 text-center">View Architecture</a>
              <a href="https://github.com/harir03/website" target="_blank" rel="noopener" className="px-6 py-3 rounded-lg border border-[#4ade80] text-[#4ade80] font-bold text-base hover:bg-[#4ade80]/10 transition-colors duration-200 text-center">GitHub</a>
            </div>
            {/* Stat Strip */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-2">
              <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-2 text-[#f0f6fc] font-mono text-sm flex items-center gap-2">
                <span className="font-bold">9</span> docs
              </div>
              <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-2 text-[#f0f6fc] font-mono text-sm flex items-center gap-2">
                <span className="font-bold">10</span> tracks
              </div>
              <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-2 text-[#f0f6fc] font-mono text-sm flex items-center gap-2">
                <span className="font-bold">3</span> ML models
              </div>
              <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-2 text-[#f0f6fc] font-mono text-sm flex items-center gap-2">
                <span className="font-bold">&lt;4</span> min
              </div>
            </div>
            {/* Animated Stat Counter */}
            <div className="mt-2 text-[#8b949e] text-xs font-mono">
              <span className="text-[#f0f6fc] font-bold text-lg">{stat &gt; 1 ? `${Math.round(stat)} days` : `4 min`}</span> to complete appraisal
            </div>
          </div>
          {/* Right: Visual (optional, can add a simple icon or illustration later) */}
        </div>
      </div>
    </section>
  );
}
