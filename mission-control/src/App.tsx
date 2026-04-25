import { AnimatePresence, motion } from "framer-motion";
import { AppShell } from "./components/shell/AppShell";
import { useApp } from "./store/app";
import { OverviewPage } from "./pages/OverviewPage";
import { AgentsPage } from "./pages/AgentsPage";
import { WorkflowsPage } from "./pages/WorkflowsPage";
import { RunsPage } from "./pages/RunsPage";
import { KnowledgePage } from "./pages/KnowledgePage";
import { PromptsPage } from "./pages/PromptsPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { IntegrationsPage } from "./pages/IntegrationsPage";
import { SecurityPage } from "./pages/SecurityPage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  const page = useApp((s) => s.page);

  const view = (() => {
    switch (page) {
      case "overview":
        return <OverviewPage />;
      case "agents":
        return <AgentsPage />;
      case "workflows":
        return <WorkflowsPage />;
      case "runs":
        return <RunsPage />;
      case "knowledge":
        return <KnowledgePage />;
      case "prompts":
        return <PromptsPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "integrations":
        return <IntegrationsPage />;
      case "security":
        return <SecurityPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  })();

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
        >
          {view}
        </motion.div>
      </AnimatePresence>
    </AppShell>
  );
}
