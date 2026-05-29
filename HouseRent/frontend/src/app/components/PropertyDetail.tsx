import { useState } from 'react';
import type { FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Bed,
  Bath,
  Home,
  Phone,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Check
} from 'lucide-react';

import { mockProperties, getCurrentUser, mockBookings } from '../data/mockData';
import { toast } from 'sonner';

export function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const property = mockProperties.find(p => p.id === id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [bookingForm, setBookingForm] = useState({
    moveInDate: '',
    message: ''
  });

  if (!property) {
    return (
      <div className="full-screen center">
        <div className="card center" style={{ flexDirection: "column", padding: 30 }}>
          <h2>Property not found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/properties')}>
            Back to Listings
          </button>
        </div>
      </div>
    );
  }

  const goToNextProperty = () => {
    const availableProperties = mockProperties.filter(item => item.available);
    const currentIndex = availableProperties.findIndex(item => item.id === property.id);
    const nextProperty = availableProperties[(currentIndex + 1) % availableProperties.length];

    navigate(`/properties/${nextProperty.id}`);
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      toast.error('Please login to book a property');
      navigate('/login');
      return;
    }

    if (currentUser.role !== 'tenant') {
      toast.error('Only tenants can book properties');
      return;
    }

    if (!bookingForm.moveInDate) {
      toast.error('Please select a move-in date');
      return;
    }

    const newBooking = {
      id: `booking${mockBookings.length + 1}`,
      propertyId: property.id,
      tenantId: currentUser.id,
      ownerId: property.ownerId,
      status: 'pending' as const,
      moveInDate: bookingForm.moveInDate,
      message: bookingForm.message,
      createdAt: new Date().toISOString()
    };

    mockBookings.push(newBooking);
    toast.success('Booking request sent successfully!');
    setBookingForm({ moveInDate: '', message: '' });
  };

  return (
    <div className="detail-page">
      <div className="detail-shell">
        <div className="detail-nav">
          <button onClick={() => navigate('/properties')} className="nav-button">
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>

          <button onClick={goToNextProperty} className="nav-button">
            <ArrowRight size={15} />
            <span>Next</span>
          </button>
        </div>

        <div className="detail-grid">
          <main className="detail-main">
            <section className="gallery-card">
              <div className="hero-image">
                <img src={property.images[selectedImage]} alt={property.title} />
              </div>

              <div className="thumb-row">
                {property.images.map((img, idx) => (
                  <button
                    type="button"
                    key={img}
                    className={selectedImage === idx ? 'thumb active' : 'thumb'}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img src={img} alt={`${property.title} ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </section>

            <section className="info-card">
              <div className="title-row">
                <div>
                  <h1>{property.title}</h1>
                  <p className="location">
                    <MapPin size={14} />
                    {property.location}
                  </p>
                </div>

                <div className="price">
                  <strong>Rs {property.price.toLocaleString()}</strong>
                  <span>per month</span>
                </div>
              </div>

              <div className="spec-row">
                <span><Bed size={16} /> {property.bedrooms} BHK</span>
                <span><Bath size={16} /> {property.bathrooms} Bath</span>
                <span><Home size={16} /> {property.area} sq ft</span>
              </div>

              <div className="content-section">
                <h2>Description</h2>
                <p>{property.description}</p>
              </div>

              <div className="content-section">
                <h2>Amenities</h2>
                <div className="amenity-grid">
                  {property.amenities.map(amenity => (
                    <span key={amenity}>
                      <Check size={14} />
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <aside className="detail-side">
            <section className="side-card">
              <h2>Property Owner</h2>
              <div className="owner-row">
                <div className="avatar">{property.ownerName.charAt(0)}</div>
                <div>
                  <strong>{property.ownerName}</strong>
                  <span>Owner</span>
                </div>
              </div>

              <p className="phone-row">
                <Phone size={14} />
                {property.ownerPhone}
              </p>
            </section>

            <section className="side-card">
              <h2>Schedule Visit</h2>

              {property.available ? (
                <form onSubmit={handleBookingSubmit} className="booking-form">
                  <div className="booking-inputs">
                    <input
                      type="date"
                      value={bookingForm.moveInDate}
                      onChange={(e) => setBookingForm(prev => ({ ...prev, moveInDate: e.target.value }))}
                    />

                    <textarea
                      placeholder="Message (optional)"
                      value={bookingForm.message}
                      onChange={(e) => setBookingForm(prev => ({ ...prev, message: e.target.value }))}
                    />
                  </div>

                  <button className="btn btn-primary">
                    <Calendar size={16} />
                    Request Booking
                  </button>
                </form>
              ) : (
                <p className="muted">This property is not available.</p>
              )}
            </section>
          </aside>
        </div>
      </div>

      <style>{`
        .detail-page {
          min-height: 100vh;
          padding: 46px 16px 70px;
          background: #fff6f6;
          color: var(--text-main);
        }

        .detail-shell {
          width: min(1180px, 100%);
          margin: 0 auto;
        }

        .detail-nav {
          display: flex;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .nav-button {
          min-width: 66px;
          min-height: 60px;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: #fffafa;
          color: var(--text-main);
          font-weight: 800;
          box-shadow: 0 8px 18px rgba(74, 15, 20, 0.04);
        }

        .nav-button:hover {
          border-color: var(--primary-light);
          color: var(--primary);
        }

        .detail-grid {
          display: grid;
          grid-template-columns: minmax(0, 2fr) 380px;
          gap: 24px;
          align-items: start;
        }

        .detail-main {
          min-width: 0;
        }

        .gallery-card,
        .info-card,
        .side-card {
          overflow: hidden;
          border: 1px solid #edcfd1;
          border-radius: 10px;
          background: #ffffff;
          box-shadow: 0 16px 34px rgba(74, 15, 20, 0.08);
        }

        .hero-image {
          height: 420px;
          background: var(--bg-soft);
        }

        .hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumb-row {
          display: flex;
          gap: 10px;
          padding: 12px;
        }

        .thumb {
          width: 180px;
          height: 68px;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: #fff6f6;
        }

        .thumb.active {
          border: 2px solid var(--primary);
        }

        .thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .info-card {
          margin-top: 20px;
          padding: 22px;
        }

        .title-row {
          display: flex;
          justify-content: space-between;
          gap: 20px;
        }

        .title-row h1 {
          font-size: 20px;
          font-weight: 900;
        }

        .location,
        .phone-row {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-muted);
        }

        .location {
          margin-top: 5px;
          font-size: 14px;
        }

        .price {
          min-width: 150px;
          text-align: right;
        }

        .price strong {
          display: block;
          color: var(--primary);
          font-size: 29px;
          line-height: 1;
          font-weight: 900;
        }

        .price span {
          color: var(--text-muted);
          font-size: 13px;
        }

        .spec-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin-top: 26px;
          padding-top: 20px;
          border-top: 1px solid var(--border);
          text-align: center;
          color: var(--text-soft);
          font-weight: 700;
        }

        .spec-row span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .content-section {
          margin-top: 28px;
        }

        .content-section h2,
        .side-card h2 {
          margin-bottom: 8px;
          font-size: 16px;
          font-weight: 900;
        }

        .content-section p {
          color: var(--text-muted);
          font-size: 14px;
        }

        .amenity-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 10px;
        }

        .amenity-grid span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--text-muted);
          font-size: 14px;
        }

        .amenity-grid svg {
          color: var(--primary);
        }

        .detail-side {
          position: sticky;
          top: 88px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .side-card {
          padding: 22px;
        }

        .owner-row {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 12px;
        }

        .avatar {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--primary);
          color: var(--primary-foreground);
          font-weight: 900;
        }

        .owner-row span {
          display: block;
          color: var(--text-muted);
          font-size: 13px;
        }

        .phone-row {
          margin-top: 14px;
          font-size: 14px;
        }

        .booking-form {
          margin-top: 14px;
        }

        .booking-inputs {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 10px;
        }

        .booking-inputs input,
        .booking-inputs textarea {
          width: 100%;
          min-height: 54px;
          border-radius: 8px;
          background: #ffffff;
          color: var(--text-main);
        }

        .booking-inputs textarea {
          resize: vertical;
        }

        .booking-form .btn {
          width: 100%;
          min-height: 62px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 14px;
          border-radius: 8px;
          font-weight: 900;
        }

        .muted {
          color: var(--text-muted);
        }

        @media (max-width: 980px) {
          .detail-grid {
            grid-template-columns: 1fr;
          }

          .detail-side {
            position: static;
          }
        }

        @media (max-width: 640px) {
          .detail-page {
            padding: 24px 12px 52px;
          }

          .hero-image {
            height: 260px;
          }

          .thumb {
            width: 120px;
          }

          .title-row,
          .booking-inputs {
            flex-direction: column;
            display: flex;
          }

          .price {
            text-align: left;
          }

          .spec-row {
            grid-template-columns: 1fr;
            text-align: left;
          }

          .spec-row span {
            justify-content: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
