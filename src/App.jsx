import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { FavoritesProvider } from "./context/FavoritesContext";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import Characters from "./pages/Characters";
import CharacterDetail from "./pages/CharacterDetail";
import Planets from "./pages/Planets";

function App() {
  return (
    <Router>
      <FavoritesProvider>
        <div className="min-h-screen bg-gradient-db-dark text-white">
          <Header />
          <main className="container mx-auto px-4 py-8 min-h-screen">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/characters" element={<Characters />} />
              <Route path="/characters/:id" element={<CharacterDetail />} />
              <Route path="/planets" element={<Planets />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </FavoritesProvider>
    </Router>
  );
}

export default App;
