import { motion } from "framer-motion";

interface TroubleshootRow {
  symptom: string;
  cause: string;
  fix: string;
}

const rows: TroubleshootRow[] = [
  {
    symptom: 'Agent says "authentication token not provided"',
    cause: "Skill env var not registered in openclaw.json",
    fix: "Add skill to skills.entries with env block",
  },
  {
    symptom: 'Agent returns "page-not-found" error',
    cause: "Agent hallucinating instead of running curl",
    fix: "Enable exec tool (add tools section)",
  },
  {
    symptom: 'Agent returns "Total Found: 0"',
    cause: "Agent faking results, not using exec",
    fix: 'Enable exec tool with host: "gateway"',
  },
  {
    symptom: "Agent hangs or times out on commands",
    cause: 'tools.exec.ask not set to "off"',
    fix: 'Set tools.exec.ask: "off"',
  },
  {
    symptom: "Docker containers spawn unexpectedly",
    cause: 'exec.host defaulting to "sandbox"',
    fix: 'Set tools.exec.host: "gateway"',
  },
  {
    symptom: "Config changes not taking effect",
    cause: "Gateway not restarted",
    fix: "systemctl --user restart openclaw-gateway.service",
  },
];

export default function TroubleshootingTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="overflow-x-auto rounded-lg border border-border"
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-terminal-surface-raised border-b border-border">
            <th className="text-left px-4 py-3 font-mono font-semibold text-terminal-red">
              Symptom
            </th>
            <th className="text-left px-4 py-3 font-mono font-semibold text-terminal-amber">
              Likely Cause
            </th>
            <th className="text-left px-4 py-3 font-mono font-semibold text-terminal-green">
              Fix
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-border/50 last:border-0 hover:bg-terminal-surface-raised/50 transition-colors"
            >
              <td className="px-4 py-3 text-foreground/90">{row.symptom}</td>
              <td className="px-4 py-3 text-muted-foreground">{row.cause}</td>
              <td className="px-4 py-3 font-mono text-terminal-green text-xs">
                {row.fix}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
