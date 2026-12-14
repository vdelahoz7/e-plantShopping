import { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
    window.scrollTo(0, 0);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
    window.scrollTo(0, 0);
  };

  if (showProductList) {
    return <ProductList onHomeClick={handleHomeClick} />;
  }

  return (
    <main className="landing-page background-image">
      <div className="landing-content">
        <div className="landing-intro">
          <h1>Welcome to Paradise Nursery</h1>
          <p className="landing-tagline">Indoor plants for every home</p>
          <button
            type="button"
            className="get-started-button"
            onClick={handleGetStartedClick}
          >
            Get Started
          </button>
        </div>
        <AboutUs />
      </div>
    </main>
  );
}

export default App;
