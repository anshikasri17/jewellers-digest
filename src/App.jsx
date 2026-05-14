import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Featured from "./Featured";
import EditorsNote from "./EditorsNote";
import About from "./About";
import Newsletter from "./Newsletter"
import SignIn from "./pages/SignIn";

import LuxuryJewellery from "./sections/LuxuryJewellery";
import GlobalTrends from "./sections/GlobalTrends";
import EditorialStories from "./sections/EditorialStories";
import DiamondInnovation from "./sections/DiamondInnovation";
import WomenInJewellery from "./sections/WomenInJewellery";
import Craftmanship from "./sections/Craftmanship";
import Heritage from "./sections/Heritage";

import Offerings from "./components/Offerings";
import ContactSection from "./components/ContactSection";
// NOW OPEN App.jsx
// ADD:
import { useLocation } from "react-router-dom";
// ARTICLE OVERLAY
import ArticleOverlay from "./components/ArticleOverlay";

// ARTICLE IMAGE
import featured1 from "./assets/featured1.jpeg";

// REPLACE YOUR HomePage() WITH THIS:

function HomePage() {
  const location = useLocation();

  const article = {
    category: "Industry Insight",
    title: "Inside The World Of High Jewellery",
    image: featured1,
    author: "Editorial Desk",
    date: "May 7, 2026",
    readTime: "12 min read",
    content: `High jewellery exists at the summit of luxury — a realm where craftsmanship, heritage, rarity, and imagination converge to create wearable masterpieces.

Unlike traditional fine jewellery, high jewellery is not simply about adornment. It is about storytelling through gemstones, architecture through metal, and emotion through design.

Every exceptional piece begins with the search for extraordinary stones — vivid Colombian emeralds, flawless diamonds, Kashmir sapphires, and Burmese rubies.

Sketch artists conceptualize visionary forms inspired by royalty, nature, and architecture. Goldsmiths sculpt intricate structures. Gem setters position each stone with microscopic precision.

A single masterpiece can take more than 1,500 hours to create.

Today’s collectors seek not only prestige, but ethical sourcing, innovation, and emotional significance.

High jewellery is where fantasy meets permanence.

It is not trend.
It is legacy — crafted in diamonds, written in gold, and passed through generations.`,
  };

  return (
    <>
      <div className="bg-[#f5f1eb] text-[#1c1c1c]">
        <Navbar />
        <Hero />
        <Featured />
        <EditorsNote />
        <About />
        <Newsletter />
      

<LuxuryJewellery />

<GlobalTrends />

<EditorialStories />

<DiamondInnovation />

<WomenInJewellery />

<Craftmanship />

<Heritage />
 <Offerings />
       <ContactSection />
      </div>

      {/* OVERLAY ON TOP OF HOME */}
      {location.state?.openArticle && (
        <ArticleOverlay
          article={article}
          onClose={() => window.history.back()}
        />
      )}
    </>
  );
}

/* MAIN APP */
function App() {
  return (
    <Router>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<HomePage />} />

        {/* SIGN IN */}
        <Route path="/signin" element={<SignIn />} />

        {/* ARTICLE */}
       <Route path="/article/high-jewellery" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;