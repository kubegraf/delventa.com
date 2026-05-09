import AppNav from "./components/AppNav";
import KanbanHero from "./components/KanbanHero";
import LiveStats from "./components/LiveStats";
import LeadEngine from "./components/LeadEngine";
import SequenceDeck from "./components/SequenceDeck";
import ForecastPane from "./components/ForecastPane";
import PlanGrid from "./components/PlanGrid";
import RevenueCTA from "./components/RevenueCTA";
import ChromeFooter from "./components/ChromeFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <AppNav />
      <main>
        <KanbanHero />
        <LiveStats />
        <LeadEngine />
        <SequenceDeck />
        <ForecastPane />
        <PlanGrid />
        <RevenueCTA />
      </main>
      <ChromeFooter />
    </div>
  );
}
