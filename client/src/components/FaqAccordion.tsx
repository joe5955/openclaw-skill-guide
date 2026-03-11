import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "Does this work on macOS?",
    answer:
      "Yes, with minor differences. macOS uses launchd instead of systemd, so the environment variable steps are different. Instead of systemd environment files, add your env vars to ~/.zshrc or ~/.bash_profile and use 'launchctl setenv APIFY_TOKEN your_token' to make them available to the gateway. If you run OpenClaw via Homebrew services, restart with 'brew services restart openclaw'.",
  },
  {
    question: "Can I use this with Claude, Gemini, or other models instead of GPT?",
    answer:
      "Absolutely. The exec tool configuration is model-agnostic — it works with any model OpenClaw supports. However, larger models (GPT-4o, Claude 3.5 Sonnet) tend to follow SKILL.md instructions more reliably than smaller ones (GPT-4o-mini). If you're on a smaller model and the agent doesn't use exec on its own, try phrasing requests explicitly: 'Use the exec tool to run: curl ...'",
  },
  {
    question: "Is this only for the Apify skill?",
    answer:
      "No. This guide applies to any ClawHub skill that uses curl/wget via exec — which is most of them. The Apify skill is used as the example because it's one of the most popular, but the same tools.exec configuration, skill registration, and env var steps apply to any skill. Just replace 'apify' with your skill name and the corresponding env vars.",
  },
  {
    question: "What does tools.exec.ask: 'off' actually do?",
    answer:
      "By default, OpenClaw may prompt for user approval before running shell commands. With ask: 'off', the agent runs commands immediately without waiting for confirmation. This is essential for Telegram and other headless interfaces where there's no way to click 'approve'. For interactive terminal use, you can set it to 'auto' to get approval prompts for potentially dangerous commands.",
  },
  {
    question: "Why does the agent return 0 results even though curl works in my terminal?",
    answer:
      "This is the classic symptom of a missing exec tool. The agent reads the SKILL.md and knows it should call the Apify API, but without exec enabled, it can't actually run the curl command. Instead, it fabricates a response — often returning 'Total Found: 0'. The fix is adding the tools section to openclaw.json with exec.host set to 'gateway'.",
  },
  {
    question: "Do I need to install the skill files manually?",
    answer:
      "If you installed the skill via ClawHub ('openclaw skill install apify'), the files are already in ~/.openclaw/workspace/skills/apify/. You still need to register it in openclaw.json under skills.entries with the required env vars. The install command places the files but doesn't automatically configure the environment.",
  },
  {
    question: "What if I'm running OpenClaw in Docker?",
    answer:
      "For Docker deployments, pass environment variables via docker-compose.yml or 'docker run -e APIFY_TOKEN=xxx'. The tools.exec.host should still be 'gateway' (not 'sandbox') unless you specifically want sandboxed execution. The systemd steps don't apply — Docker handles env vars through its own mechanism.",
  },
  {
    question: "Can I restrict which commands the agent can run?",
    answer:
      "Yes. Instead of tools.allow: ['*'], you can specify allowed tools explicitly. You can also use tools.deny to block specific commands. For example, tools.deny: ['rm', 'shutdown', 'reboot'] prevents the agent from running destructive commands while still allowing curl and other safe operations.",
  },
];

export default function FaqAccordion() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <Accordion type="single" collapsible className="space-y-2">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="border border-border rounded-lg px-4 bg-card/50 hover:bg-card transition-colors data-[state=open]:bg-card"
          >
            <AccordionTrigger className="text-sm md:text-base font-medium text-foreground hover:text-terminal-green hover:no-underline py-4 text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </motion.div>
  );
}
