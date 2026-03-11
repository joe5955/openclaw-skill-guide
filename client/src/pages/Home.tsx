/*
 * Design: Terminal-Native Documentation
 * - Dark charcoal base with phosphor green accents
 * - JetBrains Mono for headings and code, Inter for body
 * - Vertical progress rail, animated code blocks, glow effects
 */

import { motion } from "framer-motion";
import {
  Terminal,
  Github,
  AlertTriangle,
  Shield,
  Zap,
  BookOpen,
  ChevronDown,
  ExternalLink,
  HelpCircle,
} from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import StepCard from "@/components/StepCard";
import DiagnosticOutput from "@/components/DiagnosticOutput";
import ConfigTable from "@/components/ConfigTable";
import TroubleshootingTable from "@/components/TroubleshootingTable";
import QuickFix from "@/components/QuickFix";
import FaqAccordion from "@/components/FaqAccordion";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/113311765/acAM7Mq94UVANPFSPXSqxr/hero-terminal-cwTjo8XKbLce8iFjihbQn9.webp";
const ARCH_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/113311765/acAM7Mq94UVANPFSPXSqxr/architecture-bg-38xGytzY5rnXaok9iAT6cB.webp";
const DIAG_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/113311765/acAM7Mq94UVANPFSPXSqxr/diagnostic-bg-aq4ieZsvkKBhUkmYkksTjA.webp";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container flex items-center justify-between h-14">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-5 h-5 text-terminal-green" />
            <span className="font-mono font-bold text-sm text-foreground">
              openclaw-skill-setup
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
            <a href="#quickfix" className="hover:text-terminal-green transition-colors">
              Quick Fix
            </a>
            <a href="#problem" className="hover:text-terminal-green transition-colors">
              Problem
            </a>
            <a href="#setup" className="hover:text-terminal-green transition-colors">
              Setup
            </a>
            <a href="#config" className="hover:text-terminal-green transition-colors">
              Config
            </a>
            <a href="#diagnose" className="hover:text-terminal-green transition-colors">
              Diagnose
            </a>
            <a href="#troubleshoot" className="hover:text-terminal-green transition-colors">
              Troubleshoot
            </a>
            <a href="#faq" className="hover:text-terminal-green transition-colors">
              FAQ
            </a>
          </div>
          <a
            href="https://github.com/joe5955/openclaw-skill-setup"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-terminal-green transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <header className="relative pt-14 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        <div className="relative container py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-terminal-green/30 bg-terminal-green/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
              <span className="text-xs font-mono text-terminal-green">
                v1.0 &mdash; Tested on Ubuntu 22.04 + OpenClaw 2026.3
              </span>
            </div>
            <h1 className="font-mono font-bold text-3xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-4">
              OpenClaw Skill{" "}
              <span className="text-terminal-green glow-green">Setup</span>{" "}
              Guide
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-8">
              Fix the most common ClawHub skill failures in minutes. Missing exec tools,
              unregistered environment variables, and silent gateway errors &mdash; all solved.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#quickfix"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-terminal-green text-background font-mono font-semibold text-sm hover:brightness-110 transition-all"
              >
                Quick Fix
                <ChevronDown className="w-4 h-4" />
              </a>
              <a
                href="#setup"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card hover:bg-terminal-surface-raised font-mono text-sm text-foreground transition-all"
              >
                Full Guide
              </a>
              <a
                href="https://github.com/joe5955/openclaw-skill-setup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card hover:bg-terminal-surface-raised font-mono text-sm text-foreground transition-all"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      <main>
        {/* ── Quick Fix One-Liner ── */}
        <QuickFix />

        {/* ── The Problem ── */}
        <section id="problem" className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-5 h-5 text-terminal-amber" />
                <h2 className="font-mono font-bold text-2xl md:text-3xl text-foreground">
                  The Problem
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    You installed a ClawHub skill on OpenClaw. The skill directory is there,
                    the SKILL.md looks right, and the API token is valid. But when you ask
                    the agent to use it, you get one of these:
                  </p>
                  <ul className="space-y-3 text-sm">
                    {[
                      '"Authentication token not provided"',
                      '"Page-not-found" error',
                      '"Total Found: 0, Count of Items: 0"',
                      "Agent hangs indefinitely",
                      "Agent hallucinates results instead of calling the API",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono text-terminal-red mt-0.5">$</span>
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="font-mono font-semibold text-terminal-green mb-3">
                    Root Cause
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Almost every ClawHub skill works by teaching the agent to run{" "}
                    <code className="font-mono text-terminal-amber bg-terminal-surface-raised px-1.5 py-0.5 rounded text-xs">
                      curl
                    </code>{" "}
                    commands via the <strong className="text-foreground">exec tool</strong>.
                    Without the proper{" "}
                    <code className="font-mono text-terminal-amber bg-terminal-surface-raised px-1.5 py-0.5 rounded text-xs">
                      tools
                    </code>{" "}
                    section in{" "}
                    <code className="font-mono text-terminal-amber bg-terminal-surface-raised px-1.5 py-0.5 rounded text-xs">
                      openclaw.json
                    </code>
                    , the agent reads the instructions but{" "}
                    <strong className="text-terminal-red">cannot execute them</strong>.
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    It then either hallucates a response, returns empty data, or errors out.
                    This is documented in{" "}
                    <a
                      href="https://github.com/openclaw/openclaw/issues/4689"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-terminal-green hover:underline inline-flex items-center gap-1"
                    >
                      GitHub Issue #4689
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    .
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Setup Steps ── */}
        <section
          id="setup"
          className="py-16 md:py-24 relative"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: `url(${ARCH_IMG})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
          <div className="relative container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-10"
            >
              <Zap className="w-5 h-5 text-terminal-green" />
              <h2 className="font-mono font-bold text-2xl md:text-3xl text-foreground">
                Setup Steps
              </h2>
            </motion.div>

            <div className="max-w-3xl">
              <StepCard
                number={1}
                title="Enable the Exec Tool"
                description="Most ClawHub skills need the agent to run shell commands. Without this config, the agent is mute."
              >
                <CodeBlock
                  code={`python3 fix_openclaw_config.py`}
                  filename="enable exec tool"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Or use{" "}
                  <code className="font-mono text-terminal-amber bg-terminal-surface-raised px-1 py-0.5 rounded">
                    --dry-run
                  </code>{" "}
                  to preview changes first.
                </p>
              </StepCard>

              <StepCard
                number={2}
                title="Register the Skill + Env Vars"
                description="Tell the gateway about your skill and pass in the API token."
              >
                <CodeBlock
                  code={`python3 fix_openclaw_config.py \\
  --skill apify \\
  --env APIFY_TOKEN=apify_api_xxxxx`}
                  filename="register skill"
                />
              </StepCard>

              <StepCard
                number={3}
                title="Pass Env Vars to Systemd"
                description="The gateway runs as a systemd service and does NOT inherit ~/.bashrc variables."
              >
                <CodeBlock
                  code={`mkdir -p ~/.config/environment.d
echo 'APIFY_TOKEN=apify_api_xxxxx' > ~/.config/environment.d/apify.conf
systemctl --user import-environment APIFY_TOKEN`}
                  filename="systemd env"
                />
              </StepCard>

              <StepCard
                number={4}
                title="Restart the Gateway"
                description="Apply all configuration changes."
              >
                <CodeBlock
                  code={`systemctl --user restart openclaw-gateway.service`}
                  filename="restart"
                />
              </StepCard>

              <StepCard
                number={5}
                title="Verify It Works"
                description="Test via Telegram. If using a smaller model, be explicit about using exec."
              >
                <CodeBlock
                  code={`# Check gateway detected the skill:
journalctl --user -u openclaw-gateway.service -n 50 --no-pager \\
  | grep -i "config change\\|skill"

# Then send this to your bot in Telegram:
# "Use the exec tool to run:
#  curl -s \\"https://api.apify.com/v2/store?search=web+scraper&limit=3\\"
#  -H \\"Authorization: Bearer $APIFY_TOKEN\\""
`}
                  filename="verify"
                />
                <div className="mt-3 p-3 rounded-lg border border-terminal-amber/30 bg-terminal-amber/5">
                  <p className="text-xs text-terminal-amber flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                    <span>
                      <strong>Model note:</strong> gpt-4o-mini may not reliably choose exec on its own.
                      If natural-language requests return empty but explicit "use the exec tool" commands work,
                      the fix is to use a more capable model or phrase requests explicitly.
                    </span>
                  </p>
                </div>
              </StepCard>
            </div>
          </div>
        </section>

        {/* ── Config Reference ── */}
        <section id="config" className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <BookOpen className="w-5 h-5 text-terminal-green" />
                <h2 className="font-mono font-bold text-2xl md:text-3xl text-foreground">
                  Required Config
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 max-w-2xl">
                This is what your{" "}
                <code className="font-mono text-terminal-amber bg-terminal-surface-raised px-1.5 py-0.5 rounded text-xs">
                  openclaw.json
                </code>{" "}
                needs. The script adds all of this automatically.
              </p>

              <div className="grid lg:grid-cols-2 gap-6">
                <CodeBlock
                  code={`{
  "tools": {
    "profile": "full",
    "allow": ["*"],
    "exec": {
      "host": "gateway",
      "security": "full",
      "ask": "off"
    }
  },
  "skills": {
    "entries": {
      "apify": {
        "env": {
          "APIFY_TOKEN": "apify_api_xxxxx"
        }
      }
    }
  }
}`}
                  language="json"
                  filename="openclaw.json"
                />
                <div>
                  <ConfigTable />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Diagnostic Tool ── */}
        <section
          id="diagnose"
          className="py-16 md:py-24 relative"
        >
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: `url(${DIAG_IMG})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
          <div className="relative container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="w-5 h-5 text-terminal-green" />
                <h2 className="font-mono font-bold text-2xl md:text-3xl text-foreground">
                  Diagnostic Tool
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 max-w-2xl">
                Run the bundled diagnostic script to check all common failure points at once.
                It tells you exactly what's wrong and how to fix it.
              </p>

              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <CodeBlock
                    code={`bash diagnose_skill.sh apify`}
                    filename="run diagnostic"
                  />
                  <p className="text-sm text-muted-foreground mt-3">
                    The script checks 7 things: config file exists, tools section present,
                    exec.host set to gateway, exec.ask set to off, skill registered,
                    env vars visible to systemd, and gateway running.
                  </p>
                </div>
                <DiagnosticOutput />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Troubleshooting ── */}
        <section id="troubleshoot" className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-5 h-5 text-terminal-amber" />
                <h2 className="font-mono font-bold text-2xl md:text-3xl text-foreground">
                  Troubleshooting
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 max-w-2xl">
                Quick symptom-to-fix lookup. If you're seeing one of these, the fix is usually
                a one-line config change.
              </p>
              <TroubleshootingTable />
            </motion.div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <HelpCircle className="w-5 h-5 text-terminal-green" />
                <h2 className="font-mono font-bold text-2xl md:text-3xl text-foreground">
                  FAQ
                </h2>
              </div>
              <p className="text-muted-foreground mb-8 max-w-2xl">
                Common questions about OpenClaw skill setup, compatibility, and security.
              </p>
              <div className="max-w-3xl">
                <FaqAccordion />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Security Note ── */}
        <section className="py-16 md:py-24">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl mx-auto"
            >
              <div className="rounded-lg border border-terminal-amber/30 bg-terminal-amber/5 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-5 h-5 text-terminal-amber" />
                  <h2 className="font-mono font-bold text-xl text-foreground">
                    Security Note
                  </h2>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  With{" "}
                  <code className="font-mono text-terminal-amber bg-terminal-surface-raised px-1 py-0.5 rounded text-xs">
                    security: "full"
                  </code>{" "}
                  and{" "}
                  <code className="font-mono text-terminal-amber bg-terminal-surface-raised px-1 py-0.5 rounded text-xs">
                    ask: "off"
                  </code>
                  , the agent can run any command on the host machine without approval.
                  This is appropriate for personal single-user setups.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  For shared or production environments, consider setting{" "}
                  <code className="font-mono text-foreground/80 bg-terminal-surface-raised px-1 py-0.5 rounded text-xs">
                    ask: "auto"
                  </code>{" "}
                  for approval prompts, using{" "}
                  <code className="font-mono text-foreground/80 bg-terminal-surface-raised px-1 py-0.5 rounded text-xs">
                    tools.deny
                  </code>{" "}
                  to block dangerous commands, or running OpenClaw in a Docker sandbox.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-8">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-terminal-green" />
            <span className="font-mono text-xs text-muted-foreground">
              openclaw-skill-setup
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <a
              href="https://github.com/joe5955/openclaw-skill-setup"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-terminal-green transition-colors inline-flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href="https://openclaw.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-terminal-green transition-colors"
            >
              OpenClaw
            </a>
            <a
              href="https://clawhub.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-terminal-green transition-colors"
            >
              ClawHub
            </a>
            <span>MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
