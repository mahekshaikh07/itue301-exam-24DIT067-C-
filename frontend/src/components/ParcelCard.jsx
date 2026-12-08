const STATUS_COLORS = {
  booked: '#2563eb',             // blue
  'in-transit': '#f97316',       // orange
  'out-for-delivery': '#9333ea', // purple
  delivered: '#16a34a',          // green
  cancelled: '#6b7280',          // grey
};

// Presentational: receives data + onCancel, never calls the API itself
export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return (
    <article className="parcel-card">
      <div className="parcel-card-top">
        <strong className="parcel-tracking">{trackingId}</strong>
        <span className="status-pill" style={{ background: STATUS_COLORS[status] || '#6b7280' }}>{status}</span>
      </div>

      <div className="parcel-details">
        <p className="parcel-detail">Destination: <strong>{destinationCity}</strong></p>
        <p className="parcel-detail">Weight: <strong>{weightKg} kg</strong></p>
        <p className="parcel-detail">
          Service: <strong>{serviceType}</strong>{' '}
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
        </p>
        <p className="parcel-detail">Charge: <strong>₹{charge}</strong></p>
      </div>

      {status === 'booked' && (
        <button className="cancel-button" onClick={() => onCancel(trackingId)}>Cancel</button>
      )}
    </article>
  );
}
