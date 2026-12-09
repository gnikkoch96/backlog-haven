import Header from "./components/Header";
import "@fontsource-variable/inter";
import Home from "./pages/home/Home";
import { MobileNavigation } from "./components/Navigation";
import Collections from "./pages/collections/Collections";
import { Route, Routes } from "react-router";
import GameDetails from "./pages/collections/GameDetails";

function App() {
  return (
    <div className="bg-background min-h-dvh">
      <Header />

      <div className="px-3">
        <Routes>
          <Route index path="home" element={<Home />} />
          <Route path="collection" element={<Collections />} />
          <Route path="/collections/:gameId" element={<GameDetails />} />
        </Routes>
      </div>

      <MobileNavigation />
    </div>
  );
}

export default App;
