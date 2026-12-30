import Header from "./components/Header";
import "@fontsource-variable/inter";
import Home from "./pages/home/Home";
import { MobileNavigation } from "./components/Navigation";
import Collections from "./pages/collections/Collections";
import { Route, Routes } from "react-router";
import GameDetails from "./pages/collections/components/GameDetails";
import NotFound from "./pages/NotFound";
import History from "./pages/history/History";

function App() {
  return (
    <div className="bg-background min-h-dvh">
      <Header />

      <div className="px-3">
        <Routes>
          {/* todo replace with landing page when created */}
          <Route path="/" element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="collection" element={<Collections />} />
          <Route path="collection/:gameId" element={<GameDetails />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <MobileNavigation />
    </div>
  );
}

export default App;
