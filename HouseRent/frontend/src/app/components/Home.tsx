import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Home as HomeIcon,
  TrendingUp,
  Shield,
  Handshake,
  Building2
} from 'lucide-react';

import { mockProperties } from '../data/mockData';

export function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const featuredProperties = mockProperties.filter(p => p.available).slice(0, 3);

  const suggestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return mockProperties
      .filter(property => {
        const haystack = [
          property.title,
          property.location,
          property.city,
          property.propertyType,
          property.furnishing
        ].join(' ').toLowerCase();

        return haystack.includes(query);
      })
      .slice(0, 5);
  }, [searchQuery]);

  const submitSearch = (query = searchQuery) => {
    const params = new URLSearchParams();
    const cleanQuery = query.trim();

    if (cleanQuery) params.append('search', cleanQuery);

    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    submitSearch();
  };

  const chooseSuggestion = (title: string) => {
    setSearchQuery(title);
    setShowSuggestions(false);
    submitSearch(title);
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-panel">
          <h1>Find Your Perfect Home</h1>
          <p>Discover verified rental properties across cities. Simple, fast, and modern.</p>

          <form onSubmit={handleSearch} className="search-card">
            <div className="search-field">
              <Search size={18} />
              <input
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search property, location..."
              />

              {showSuggestions && searchQuery.trim() && (
                <div className="suggestions">
                  {suggestions.length > 0 ? (
                    suggestions.map(property => (
                      <button
                        type="button"
                        key={property.id}
                        className="suggestion"
                        onMouseDown={() => chooseSuggestion(property.title)}
                      >
                        <Building2 size={16} />
                        <span>
                          <strong>{property.title}</strong>
                          <small>{property.location}</small>
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="suggestion-empty">No matching properties</div>
                  )}
                </div>
              )}
            </div>

            <button type="button" className="pin-button" aria-label="Use location">
              <MapPin size={26} />
            </button>

            <button className="btn btn-primary search-button" type="submit">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="feature-band">
        <h2>Why Choose HouseLooker</h2>
        <div className="feature-grid">
          <Feature icon={<HomeIcon />} title="Wide Selection" desc="Thousands of verified properties across cities." />
          <Feature icon={<Shield />} title="Verified Listings" desc="Every property is checked for authenticity." />
          <Feature icon={<Handshake />} title="Direct Connect" desc="Talk directly with owners, no hidden fees." />
        </div>
      </section>

      <section className="listings-section">
        <div className="section-head">
          <h2>Featured Properties</h2>
          <button className="btn btn-outline view-all" onClick={() => navigate('/properties')}>
            <TrendingUp size={16} />
            View All
          </button>
        </div>

        <div className="property-grid">
          {featuredProperties.map(property => (
            <button
              type="button"
              key={property.id}
              className="property-card"
              onClick={() => navigate(`/properties/${property.id}`)}
            >
              <img src={property.images[0]} alt={property.title} />
              <h3>{property.title}</h3>
              <p className="location">
                <MapPin size={14} />
                {property.location}
              </p>
              <p className="details">
                {property.bedrooms} BHK - {property.area} sq ft - {property.furnishing}
              </p>
              <strong>Rs {property.price.toLocaleString()}/mo</strong>
            </button>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Start Your Journey Today</h2>
        <p>Join thousands finding homes faster and easier.</p>
        <button className="btn btn-primary" onClick={() => navigate('/properties')}>
          Start Searching
        </button>
      </section>

      <section className="stats">
        {[
          ['10,000+', 'Active Listings'],
          ['5,000+', 'Happy Tenants'],
          ['50+', 'Cities Covered'],
          ['98%', 'Satisfaction Rate']
        ].map(([num, label]) => (
          <div key={label} className="stat-card">
            <strong>{num}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <style>{`
        .home-page {
          min-height: 100vh;
          background: #fff6f6;
          color: var(--text-main);
        }

        .hero {
          min-height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 90px 18px 76px;
          background:
            linear-gradient(rgba(255, 247, 247, 0.08), rgba(255, 247, 247, 0.08)),
            url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&auto=format&fit=crop&q=80');
          background-size: cover;
          background-position: center;
        }

        .hero-panel {
          width: min(720px, 100%);
          padding: 34px 58px 28px;
          text-align: center;
          background: rgba(255, 247, 247, 0.94);
          box-shadow: 0 18px 45px rgba(74, 15, 20, 0.16);
        }

        .hero-panel h1 {
          font-size: clamp(34px, 5vw, 52px);
          line-height: 1.05;
          font-weight: 900;
          color: #261014;
        }

        .hero-panel p {
          margin: 14px auto 22px;
          max-width: 560px;
          font-size: 14px;
          color: var(--text-muted);
        }

        .search-card {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) 48px auto;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 6px 22px rgba(74, 15, 20, 0.07);
        }

        .search-field {
          position: relative;
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          color: var(--text-muted);
        }

        .search-field input {
          width: 100%;
          min-width: 0;
          border: 0;
          background: transparent;
          color: var(--text-main);
          font-size: 14px;
          box-shadow: none;
        }

        .search-field input::placeholder {
          color: #8f6b70;
        }

        .pin-button {
          width: 48px;
          height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: transparent;
          color: var(--text-muted);
        }

        .pin-button:hover {
          color: var(--primary);
          background: var(--bg-soft);
        }

        .search-button {
          height: 48px;
          min-width: 74px;
          border-radius: 8px;
        }

        .suggestions {
          position: absolute;
          left: -12px;
          right: -108px;
          top: calc(100% + 16px);
          z-index: 20;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 18px 38px rgba(74, 15, 20, 0.16);
          text-align: left;
        }

        .suggestion {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          color: var(--text-main);
          background: #ffffff;
          text-align: left;
        }

        .suggestion:hover {
          background: #fff1f1;
        }

        .suggestion span {
          display: flex;
          min-width: 0;
          flex-direction: column;
        }

        .suggestion strong,
        .suggestion small {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .suggestion small,
        .suggestion-empty {
          color: var(--text-muted);
          font-size: 12px;
        }

        .suggestion-empty {
          padding: 14px;
        }

        .feature-band,
        .listings-section,
        .stats {
          width: min(980px, calc(100% - 32px));
          margin: 0 auto;
        }

        .feature-band {
          padding: 44px 0 36px;
          text-align: center;
        }

        .feature-band h2,
        .listings-section h2 {
          font-size: 18px;
          font-weight: 800;
        }

        .feature-grid,
        .property-grid,
        .stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .feature-grid {
          margin-top: 24px;
        }

        .feature-card,
        .property-card,
        .stat-card {
          border: 1px solid #edcfd1;
          border-radius: 10px;
          background: #ffffff;
          box-shadow: 0 12px 26px rgba(74, 15, 20, 0.08);
        }

        .feature-card {
          min-height: 108px;
          padding: 18px;
          text-align: left;
        }

        .feature-card svg {
          color: var(--primary-light);
        }

        .feature-card h3 {
          margin-top: 12px;
          font-size: 15px;
        }

        .feature-card p {
          margin-top: 4px;
          font-size: 13px;
          color: var(--text-muted);
        }

        .listings-section {
          padding: 30px 0 18px;
        }

        .section-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .view-all {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 54px;
          padding: 12px 18px;
          background: #ffffff;
        }

        .property-card {
          display: block;
          padding: 18px;
          color: var(--text-main);
          text-align: left;
        }

        .property-card:hover {
          transform: translateY(-2px);
          border-color: var(--primary-light);
        }

        .property-card img {
          width: 100%;
          aspect-ratio: 1.9 / 1;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 12px;
        }

        .property-card h3 {
          font-size: 17px;
          line-height: 1.2;
        }

        .location {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 6px;
          color: var(--text-muted);
          font-size: 14px;
        }

        .details {
          margin-top: 6px;
          color: var(--text-muted);
          font-size: 14px;
        }

        .property-card strong {
          display: block;
          margin-top: 12px;
          color: var(--primary);
          font-size: 16px;
        }

        .cta {
          width: min(310px, calc(100% - 32px));
          margin: 14px auto 36px;
          padding: 22px 18px;
          text-align: center;
        }

        .cta h2 {
          font-size: 14px;
        }

        .cta p {
          margin: 8px 0 12px;
          font-size: 13px;
          color: var(--text-muted);
        }

        .stats {
          grid-template-columns: repeat(4, minmax(0, 1fr));
          padding: 0 0 52px;
        }

        .stat-card {
          min-height: 74px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .stat-card strong {
          color: var(--primary);
          font-size: 25px;
        }

        .stat-card span {
          color: var(--text-muted);
          font-size: 13px;
        }

        @media (max-width: 760px) {
          .hero {
            min-height: 520px;
            padding: 60px 14px 44px;
          }

          .hero-panel {
            padding: 28px 18px;
          }

          .search-card {
            grid-template-columns: 1fr;
          }

          .pin-button,
          .search-button {
            width: 100%;
          }

          .suggestions {
            left: 0;
            right: 0;
          }

          .feature-grid,
          .property-grid,
          .stats {
            grid-template-columns: 1fr;
          }

          .section-head {
            align-items: flex-start;
            gap: 12px;
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <div className="feature-card">
      {icon}
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
