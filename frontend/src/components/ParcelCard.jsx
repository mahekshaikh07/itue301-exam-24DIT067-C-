// Colour map for status badge
const STATUS_COLORS = {
  booked: '#2563eb',            // blue
  'in-transit': '#f97316',      // orange
  'out-for-delivery': '#9333ea',// purple
  delivered: '#16a34a',         // green
  cancelled: '#6b7280',         // grey
};

// Presentational only: no API call here
export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return (
    <div style={styles.card}>
      <div style={styles.top}>
        <strong>{trackingId}</strong>
        <span style={{ ...styles.pill, background: STATUS_COLORS[status] }}>{status}</span>
      </div>

      <p>Destination: {destinationCity}</p>
      <p>Weight: {weightKg} kg</p>
      <p>
        Service: {serviceType}{' '}
        {serviceType === 'express' && <span style={styles.express}>EXPRESS</span>}
      </p>
      <p>Charge: ₹{charge}</p>

      {status === 'booked' && (
        <button onClick={() => onCancel(trackingId)}>Cancel</button>
      )}
    </div>
  );
}

const styles = {
  card: { background: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  pill: { color: '#fff', padding: '4px 12px', borderRadius: 20, fontSize: 12 },
  express: { background: '#dc2626', color: '#fff', padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 'bold' },
};