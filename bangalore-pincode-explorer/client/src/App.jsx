import React, { useState, useEffect } from 'react';
import { Search, MapPin, Navigation, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      
      setLoading(true);
      try {
        const response = await fetch(`http://localhost:5000/api/pincodes?query=${query}`);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchData, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  return (
    <div className="app-container">
      <header className="header">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Bangalore Explorer
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Discover areas and pincodes across the Garden City
        </motion.p>
      </header>

      <section className="search-section">
        <div className="search-icon">
          <Search size={20} />
        </div>
        <input 
          type="text" 
          className="search-bar" 
          placeholder="Search by area or pincode (e.g. Indiranagar or 560038)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </section>

      <main className="results-grid">
        <AnimatePresence>
          {results.length > 0 ? (
            results.map((item, index) => (
              <motion.div 
                key={`${item.Pincode}-${item.Area}`}
                className="card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <span className="pincode-badge">{item.Pincode}</span>
                <h3>{item.Area}</h3>
                <div className="card-details">
                  <div className="detail-item">
                    <MapPin /> <span>Bangalore, Karnataka</span>
                  </div>
                  <div className="detail-item">
                    <Navigation /> <span>{item.Latitude}, {item.Longitude}</span>
                  </div>
                </div>
              </motion.div>
            ))
          ) : query.length >= 2 && !loading ? (
            <motion.div 
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Info size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>No results found for "{query}"</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {loading && (
        <div className="loading-spinner">
          {/* Add a subtle spinner here if needed */}
        </div>
      )}
    </div>
  );
}

export default App;
