import Header from "./components/Header";
import "@fontsource-variable/inter";
import Home from "./pages/home/Home";
import { MobileNavigation } from "./components/Navigation";
import Collections from "./pages/collections/Collections";
import { BrowserRouter, Route, Routes } from "react-router";

function App() {
  return (
    <div className="bg-background min-h-dvh">
      <Header />

      <div className="px-3">
        <BrowserRouter>
          <Routes>
            <Route index path="home" element={<Home />} />
            <Route path="collection" element={<Collections />} />
          </Routes>
        </BrowserRouter>
      </div>

      <MobileNavigation />
    </div>
  );
}

export default App;
