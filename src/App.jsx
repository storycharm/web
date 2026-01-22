import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

// Placeholder components for pages we haven't built yet
const Placeholder = ({ title }) => (
  <div className="container section text-center">
    <h1>{title}</h1>
    <p>Coming Soon!</p>
  </div>
);

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="how-it-works" element={<Placeholder title="How It Works" />} />
        <Route path="themes" element={<Placeholder title="Story Themes" />} />
        <Route path="sample" element={<Placeholder title="Sample Preview" />} />
        <Route path="pricing" element={<Placeholder title="Pricing" />} />
        <Route path="about" element={<Placeholder title="About Us" />} />
        <Route path="contact" element={<Placeholder title="Contact" />} />
        <Route path="order" element={<Placeholder title="Create Your Story - Order Form" />} />
      </Route>
    </Routes>
  );
}

export default App;
