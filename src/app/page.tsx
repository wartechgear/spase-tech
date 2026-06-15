"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Satellite,
  Cpu,
  Cloud,
  Shield,
  ChevronDown,
  Rocket,
  Globe,
  Sparkles,
  Infinity,
} from "lucide-react";
import { useEffect, useState } from "react";

const stats = [
  { value: "99.9%", label: "Uptime" },
  { value: "50+", label: "Nodes" },
  { value: "2ms", label: "Latency" },
  { value: "∞", label: "Scale" },
];

const features = [
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    desc: "Enterprise-grade cloud solutions built on next-gen hardware. Auto-scaling, global CDN, and real-time replication.",
  },
  {
    icon: Cpu,
    title: "Edge Computing",
    desc: "Process data at the edge with sub-millisecond latency. Distributed compute nodes across 6 continents.",
  },
  {
    icon: Shield,
    title: "Zero-Trust Security",
    desc: "Military-grade encryption, quantum-resistant protocols, and continuous compliance monitoring.",
  },
  {
    icon: Satellite,
    title: "Space-Grade Tech",
    desc: "Radiation-hardened components and redundant systems designed for extreme environments.",
  },
];

const technologies = [
  { name: "Kubernetes", level: 95 },
  { name: "AI/ML Pipelines", level: 88 },
  { name: "Quantum Networks", level: 72 },
  { name: "Edge Compute", level: 91 },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight">spase.tech</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#stats" className="hover:text-foreground transition-colors">Stats</a>
            <a href="#tech" className="hover:text-foreground transition-colors">Technology</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          <Button size="sm" className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white border-0">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-900/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 animate-slide-up stagger-1 bg-violet-500/10 text-violet-300 border-violet-500/20">
            <Rocket className="w-3 h-3 mr-1" /> Next-Gen Infrastructure
          </Badge>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-slide-up stagger-2">
            Beyond the <span className="gradient-text">Horizon</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up stagger-3">
            We build the digital infrastructure for tomorrow&apos;s universe.
            Cloud, edge, and space-grade technology — accessible today.
          </p>
          <div className="flex items-center justify-center gap-4 animate-slide-up stagger-4">
            <Button size="lg" className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white border-0 shadow-lg shadow-violet-500/25">
              Explore <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="border-violet-500/30 hover:bg-violet-500/10">
              Documentation
            </Button>
          </div>
          <div className="mt-16 animate-slide-up stagger-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center animate-float">
              <ChevronDown className="w-6 h-6 text-violet-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 bg-violet-500/10 text-violet-300 border-violet-500/20">What We Build</Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Infrastructure for the <span className="gradient-text">Future</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Every component engineered for reliability at planetary scale.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <Card key={i} className="group bg-card/50 backdrop-blur-sm border-border/50 hover:border-violet-500/30 transition-all duration-500 hover:shadow-lg hover:shadow-violet-500/5">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                    <f.icon className="w-6 h-6 text-violet-400" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-900/5 via-transparent to-fuchsia-900/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-4xl md:text-6xl font-bold gradient-text mb-2">{s.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section id="tech" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 bg-violet-500/10 text-violet-300 border-violet-500/20">
                <Cpu className="w-3 h-3 mr-1" /> Our Stack
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                Built on <span className="gradient-text">Proven</span> Technology
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our infrastructure leverages cutting-edge open-source technology combined with proprietary 
                optimizations. From Kubernetes orchestration to custom quantum-resistant encryption, 
                every layer is engineered for performance and reliability.
              </p>
              <div className="space-y-4">
                {technologies.map((t, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{t.name}</span>
                      <span className="text-muted-foreground">{t.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-1000"
                        style={{ width: `${t.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-3xl blur-3xl animate-pulse-glow" />
              <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-5 h-5 text-violet-400" />
                  <span className="text-sm font-medium">Global Network Status</span>
                </div>
                <div className="space-y-4">
                  {["North America", "Europe", "Asia Pacific", "South America"].map((region) => (
                    <div key={region} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{region}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-emerald-400 font-medium">Online</span>
                        <span className="text-muted-foreground">{"<"}1ms</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <Infinity className="w-4 h-4 text-violet-400" /> Total Uptime
                    </span>
                    <span className="font-bold text-lg gradient-text">99.99%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-violet-900/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-violet-500/10 text-violet-300 border-violet-500/20">
            <Rocket className="w-3 h-3 mr-1" /> Get In Touch
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to <span className="gradient-text">Launch</span>?
          </h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
            Whether you&apos;re building the next great platform or migrating existing infrastructure, 
            we&apos;re here to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white border-0 shadow-lg shadow-violet-500/25">
              <Sparkles className="w-4 h-4 mr-2" /> Start a Project
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-violet-500/30 hover:bg-violet-500/10">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="font-semibold">spase.tech</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Status</a>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Spase Tech. Beyond the horizon.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}