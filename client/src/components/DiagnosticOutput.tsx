import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";

interface DiagnosticLine {
  status: "ok" | "fail" | "warn";
  text: string;
}

const lines: DiagnosticLine[] = [
  { status: "ok", text: "Config file exists: ~/.openclaw/openclaw.json" },
  { status: "fail", text: "'tools' section MISSING \u2014 agent cannot run exec commands." },
  { status: "fail", text: "tools.exec.host is NOT 'gateway'" },
  { status: "warn", text: "tools.exec.ask is NOT 'off' \u2014 agent may hang" },
  { status: "fail", text: "Skill 'apify' NOT registered in skills.entries" },
  { status: "warn", text: "APIFY_TOKEN NOT in systemd user environment" },
  { status: "ok", text: "openclaw-gateway.service is active" },
];

const statusIcon = {
  ok: <CheckCircle2 className="w-4 h-4 text-terminal-green shrink-0" />,
  fail: <XCircle className="w-4 h-4 text-terminal-red shrink-0" />,
  warn: <AlertTriangle className="w-4 h-4 text-terminal-amber shrink-0" />,
};

const statusLabel = {
  ok: "OK",
  fail: "FAIL",
  warn: "WARN",
};

const statusColor = {
  ok: "text-terminal-green",
  fail: "text-terminal-red",
  warn: "text-terminal-amber",
};

export default function DiagnosticOutput() {
  return (
    <div className="code-block rounded-lg overflow-hidden">
      <div className="px-4 py-2 border-b border-border/50 flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-terminal-red/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-terminal-amber/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-terminal-green/80" />
        <span className="text-xs font-mono text-muted-foreground ml-2">
          diagnose_skill.sh apify
        </span>
      </div>
      <div className="p-4 font-mono text-sm space-y-1.5">
        <p className="text-terminal-green font-bold mb-3">=== OpenClaw Skill Diagnostic ===</p>
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="flex items-start gap-2"
          >
            {statusIcon[line.status]}
            <span className={statusColor[line.status]}>
              [{statusLabel[line.status]}]
            </span>
            <span className="text-foreground/80">{line.text}</span>
          </motion.div>
        ))}
        <p className="text-terminal-green font-bold mt-3">=== Diagnostic complete ===</p>
      </div>
    </div>
  );
}
