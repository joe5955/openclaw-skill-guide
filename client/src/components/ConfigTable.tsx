import { motion } from "framer-motion";

interface ConfigRow {
  setting: string;
  value: string;
  why: string;
}

const rows: ConfigRow[] = [
  {
    setting: "tools.profile",
    value: '"full"',
    why: "Enables all tool categories including exec",
  },
  {
    setting: "tools.allow",
    value: '["*"]',
    why: "Allows all tools without restriction",
  },
  {
    setting: "tools.exec.host",
    value: '"gateway"',
    why: "Runs commands on host, not in a nonexistent sandbox",
  },
  {
    setting: "tools.exec.security",
    value: '"full"',
    why: "Allows curl, wget, git, npm, etc.",
  },
  {
    setting: "tools.exec.ask",
    value: '"off"',
    why: "No approval prompt (critical for Telegram/headless)",
  },
];

export default function ConfigTable() {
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
            <th className="text-left px-4 py-3 font-mono font-semibold text-terminal-green">
              Setting
            </th>
            <th className="text-left px-4 py-3 font-mono font-semibold text-terminal-green">
              Value
            </th>
            <th className="text-left px-4 py-3 font-mono font-semibold text-terminal-green">
              Why
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-border/50 last:border-0 hover:bg-terminal-surface-raised/50 transition-colors"
            >
              <td className="px-4 py-3 font-mono text-terminal-amber whitespace-nowrap">
                {row.setting}
              </td>
              <td className="px-4 py-3 font-mono text-foreground/90 whitespace-nowrap">
                {row.value}
              </td>
              <td className="px-4 py-3 text-muted-foreground">{row.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
