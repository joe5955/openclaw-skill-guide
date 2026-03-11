import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Rocket } from "lucide-react";

const QUICK_FIX_COMMAND = `curl -sL https://raw.githubusercontent.com/joe5955/openclaw-skill-setup/main/scripts/fix_openclaw_config.py | python3 - --write && systemctl --user restart openclaw-gateway.service`;

export default function QuickFix() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(QUICK_FIX_COMMAND);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      id="quickfix"
      className="py-10 md:py-14"
    >
      <div className="container">
        <div className="relative rounded-xl border border-terminal-green/20 bg-gradient-to-br from-terminal-green/5 via-card to-card overflow-hidden">
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.72 0.19 142) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.19 142) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-terminal-green/10 border border-terminal-green/20 flex items-center justify-center">
                <Rocket className="w-4 h-4 text-terminal-green" />
              </div>
              <h2 className="font-mono font-bold text-lg md:text-xl text-foreground">
                Quick Fix
              </h2>
              <span className="text-xs font-mono text-terminal-green-dim border border-terminal-green/20 rounded-full px-2 py-0.5">
                one-liner
              </span>
            </div>

            <p className="text-sm text-muted-foreground mb-5 max-w-2xl">
              Just want the fix? This single command downloads the config patcher, enables exec tools,
              and restarts the gateway. Read the full guide below for details.
            </p>

            <div className="relative group">
              <div className="code-block rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-terminal-red/80" />
                    <div className="w-2 h-2 rounded-full bg-terminal-amber/80" />
                    <div className="w-2 h-2 rounded-full bg-terminal-green/80" />
                    <span className="text-xs font-mono text-muted-foreground ml-2">
                      terminal
                    </span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-terminal-green transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 overflow-x-auto">
                  <pre className="text-sm leading-relaxed">
                    <span className="text-terminal-green select-none">$ </span>
                    <code className="font-mono text-foreground/90 break-all">
                      {QUICK_FIX_COMMAND}
                    </code>
                  </pre>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-green" />
                Enables exec tool
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-green" />
                Sets host to gateway
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-green" />
                Restarts gateway
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-amber" />
                Does not register skills (use --skill flag)
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
