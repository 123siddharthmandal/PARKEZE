import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { LiveParkingPage } from './pages/LiveParkingPage';
import { BookSlotPage } from './pages/BookSlotPage';
import { FASTagPage } from './pages/FASTagPage';
import { EVChargingPage } from './pages/EVChargingPage';
import { AIRecommendationPage } from './pages/AIRecommendationPage';
import { FeaturesPage } from './pages/FeaturesPage';
import UserProfilePage from "./pages/UserProfilePage";



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/live-parking" element={<LiveParkingPage />} />
        <Route path="/book-slot" element={<BookSlotPage />} />
        <Route path="/fastag" element={<FASTagPage />} />
        <Route path="/ev-charging" element={<EVChargingPage />} />
        <Route path="/ai-recommendation" element={<AIRecommendationPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/user-profile/*" element={<UserProfilePage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
