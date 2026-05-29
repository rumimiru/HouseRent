import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Bath, Bed, Building2, ChevronDown, Filter, Home, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import { mockProperties, Property } from '../data/mockData';

export function PropertyListings() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    city: searchParams.get('city') || '',
    propertyType: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    furnishing: '',
    sortBy: 'newest'
  });

  const filteredProperties = useMemo(() => {
    let results = mockProperties.filter(property => property.available);

    if (filters.search) {
      const search = filters.search.toLowerCase();
      results = results.filter(property =>
        [
          property.title,
          property.location,
          property.city,
          property.description,
          property.propertyType,
          property.furnishing
        ].join(' ').toLowerCase().includes(search)
      );
    }

    if (filters.city) results = results.filter(property => property.city === filters.city);
    if (filters.propertyType) results = results.filter(property => property.propertyType === filters.propertyType);
    if (filters.minPrice) results = results.filter(property => property.price >= Number(filters.minPrice));
    if (filters.maxPrice) results = results.filter(property => property.price <= Number(filters.maxPrice));
    if (filters.bedrooms) results = results.filter(property => property.bedrooms === Number(filters.bedrooms));
    if (filters.furnishing) results = results.filter(property => property.furnishing === filters.furnishing);

    return [...results].sort((a, b) => {
      if (filters.sortBy === 'price-low') return a.price - b.price;
      if (filters.sortBy === 'price-high') return b.price - a.price;
      return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
    });
  }, [filters]);

  const searchSuggestions = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    if (!query) return [];

    return mockProperties
      .filter(property =>
        [
          property.title,
          property.location,
          property.city,
          property.propertyType,
          property.furnishing
        ].join(' ').toLowerCase().includes(query)
      )
      .slice(0, 6);
  }, [filters.search]);

  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const selectSuggestion = (property: Property) => {
    handleFilterChange('search', property.title);
    setShowSuggestions(false);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      city: '',
      propertyType: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      furnishing: '',
      sortBy: 'newest'
    });
    setShowSuggestions(false);
  };

  return (
    <div className="browse-page">
      <section className="browse-shell">
        <div className="browse-header">
          <h1>Browse Properties</h1>

          <button className="filter-toggle" onClick={() => setShowFilters(prev => !prev)}>
            <SlidersHorizontal size={18} />
            Filters
            <ChevronDown className={showFilters ? 'rotated' : ''} size={17} />
          </button>
        </div>

        <div className="search-panel">
          <div className="search-box">
            <Search size={18} />
            <input
              value={filters.search}
              onChange={(event) => {
                handleFilterChange('search', event.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search by title, city, type, furnishing..."
            />
            {filters.search && (
              <button type="button" className="clear-search" onClick={() => handleFilterChange('search', '')}>
                <X size={16} />
              </button>
            )}

            {showSuggestions && filters.search.trim() && (
              <div className="suggestions">
                {searchSuggestions.length > 0 ? (
                  searchSuggestions.map(property => (
                    <button
                      type="button"
                      key={property.id}
                      className="suggestion"
                      onMouseDown={() => selectSuggestion(property)}
                    >
                      <Building2 size={16} />
                      <span>
                        <strong>{property.title}</strong>
                        <small>{property.city} - {property.propertyType} - Rs {property.price.toLocaleString()}/mo</small>
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="empty-suggestion">No matching properties</div>
                )}
              </div>
            )}
          </div>

          <select value={filters.sortBy} onChange={(event) => handleFilterChange('sortBy', event.target.value)}>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        {showFilters && (
          <div className="filters-panel">
            <Filter size={18} />
            <select value={filters.city} onChange={(event) => handleFilterChange('city', event.target.value)}>
              <option value="">All cities</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Delhi">Delhi</option>
              <option value="Pune">Pune</option>
              <option value="Chennai">Chennai</option>
            </select>

            <select value={filters.propertyType} onChange={(event) => handleFilterChange('propertyType', event.target.value)}>
              <option value="">All types</option>
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="villa">Villa</option>
              <option value="studio">Studio</option>
            </select>

            <select value={filters.bedrooms} onChange={(event) => handleFilterChange('bedrooms', event.target.value)}>
              <option value="">Any beds</option>
              <option value="1">1 bed</option>
              <option value="2">2 beds</option>
              <option value="3">3 beds</option>
              <option value="4">4+ beds</option>
            </select>

            <select value={filters.furnishing} onChange={(event) => handleFilterChange('furnishing', event.target.value)}>
              <option value="">Any furnishing</option>
              <option value="furnished">Furnished</option>
              <option value="semi-furnished">Semi-furnished</option>
              <option value="unfurnished">Unfurnished</option>
            </select>

            <input
              type="number"
              value={filters.minPrice}
              onChange={(event) => handleFilterChange('minPrice', event.target.value)}
              placeholder="Min price"
            />
            <input
              type="number"
              value={filters.maxPrice}
              onChange={(event) => handleFilterChange('maxPrice', event.target.value)}
              placeholder="Max price"
            />

            <button className="clear-filters" onClick={clearFilters}>
              Clear all
            </button>
          </div>
        )}

        <div className="results-line">
          <span>{filteredProperties.length} properties found</span>
        </div>

        <div className="property-grid">
          {filteredProperties.map(property => (
            <button
              type="button"
              key={property.id}
              className="property-card"
              onClick={() => navigate(`/properties/${property.id}`)}
            >
              <div className="image-wrap">
                <img src={property.images[0]} alt={property.title} />
                <strong>Rs {property.price.toLocaleString()}/mo</strong>
              </div>

              <div className="card-body">
                <h2>{property.title}</h2>
                <p className="location">
                  <MapPin size={14} />
                  {property.location}
                </p>

                <div className="meta">
                  <span><Bed size={14} />{property.bedrooms} BHK</span>
                  <span><Bath size={14} />{property.bathrooms} Bath</span>
                  <span><Home size={14} />{property.area} sqft</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <style>{`
        .browse-page {
          position: relative;
          min-height: 100vh;
          padding: 64px 16px 72px;
          overflow-x: hidden;
          background: #fff6f6;
        }

        .browse-shell {
          position: relative;
          z-index: 1;
          width: min(760px, 100%);
          min-height: calc(100vh - 136px);
          margin: 0 auto;
          padding: 0 0 40px;
        }

        .browse-header,
        .search-panel,
        .results-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .browse-header h1 {
          font-size: clamp(28px, 4vw, 36px);
          line-height: 1.1;
          color: var(--text-main);
          font-weight: 900;
        }

        .filter-toggle,
        .clear-filters {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 42px;
          padding: 9px 13px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: #ffffff;
          color: var(--primary);
          font-weight: 700;
          box-shadow: 0 4px 12px rgba(74, 15, 20, 0.06);
        }

        .filter-toggle:hover,
        .clear-filters:hover {
          border-color: var(--primary-light);
          background: #fff1f1;
        }

        .rotated {
          transform: rotate(180deg);
        }

        .search-panel {
          margin-top: 16px;
          align-items: stretch;
        }

        .search-box {
          position: relative;
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 12px;
          border: 1px solid var(--border);
          border-radius: 5px;
          background: #ffffff;
          color: var(--text-muted);
          box-shadow: 0 4px 12px rgba(74, 15, 20, 0.06);
        }

        .search-box input {
          flex: 1;
          min-width: 0;
          border: 0;
          background: transparent;
          color: var(--text-main);
          box-shadow: none;
        }

        .search-box input::placeholder {
          color: #8f6b70;
        }

        .clear-search {
          display: inline-flex;
          color: var(--text-muted);
          background: transparent;
        }

        .search-panel select,
        .filters-panel select,
        .filters-panel input {
          min-height: 46px;
          border: 1px solid var(--border);
          border-radius: 5px;
          background: #ffffff;
          color: var(--text-main) !important;
          box-shadow: 0 4px 12px rgba(74, 15, 20, 0.06);
        }

        .search-panel select {
          min-width: 150px;
        }

        .suggestions {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          z-index: 20;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 18px 38px rgba(74, 15, 20, 0.16);
        }

        .suggestion {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          background: #ffffff;
          color: var(--text-main);
          text-align: left;
        }

        .suggestion:hover {
          background: #fff1f1;
        }

        .suggestion span {
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .suggestion strong,
        .suggestion small {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .suggestion small,
        .empty-suggestion {
          color: var(--text-muted);
          font-size: 12px;
        }

        .empty-suggestion {
          padding: 13px;
        }

        .filters-panel {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          align-items: center;
          margin-top: 14px;
          padding: 14px;
          border: 1px solid var(--border);
          border-radius: 7px;
          background: #ffffff;
          box-shadow: 0 10px 26px rgba(74, 15, 20, 0.08);
        }

        .filters-panel > svg {
          color: var(--primary);
        }

        .clear-filters {
          min-height: 46px;
        }

        .results-line {
          margin-top: 18px;
          color: var(--text-muted);
          font-size: 13px;
          font-weight: 800;
        }

        .property-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
          margin-top: 16px;
        }

        .property-card {
          overflow: hidden;
          border: 1px solid #edcfd1;
          border-radius: 7px;
          background: #ffffff;
          color: var(--text-main);
          text-align: left;
          box-shadow: 0 8px 20px rgba(74, 15, 20, 0.07);
        }

        .property-card:hover {
          transform: translateY(-2px);
          border-color: var(--primary-light);
          box-shadow: 0 16px 32px rgba(74, 15, 20, 0.13);
        }

        .image-wrap {
          position: relative;
          height: 138px;
        }

        .image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .image-wrap strong {
          position: absolute;
          top: 12px;
          right: 12px;
          padding: 8px 10px;
          border-radius: 999px;
          background: var(--primary);
          color: var(--primary-foreground);
          font-size: 12px;
          box-shadow: 0 8px 18px rgba(74, 15, 20, 0.2);
        }

        .card-body {
          padding: 12px 14px 14px;
        }

        .card-body h2 {
          font-size: 14px;
          line-height: 1.2;
          font-weight: 800;
        }

        .location {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 6px;
          color: var(--text-muted);
          font-size: 12px;
        }

        .meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 9px;
          color: var(--text-muted);
          font-size: 11px;
        }

        .meta span {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        @media (max-width: 920px) {
          .browse-page {
            padding: 40px 14px 56px;
            background: #fff6f6;
          }

          .browse-shell {
            padding: 0 0 30px;
          }

          .browse-header,
          .search-panel {
            align-items: stretch;
            flex-direction: column;
          }

          .search-panel select {
            min-width: 0;
          }

          .filters-panel {
            grid-template-columns: 1fr 1fr;
          }

          .filters-panel > svg {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .property-grid,
          .filters-panel {
            grid-template-columns: 1fr;
          }

          .image-wrap {
            height: 190px;
          }
        }
      `}</style>
    </div>
  );
}
