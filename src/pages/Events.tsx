export default function Events() {
    return (
        <div className="container">
            <h1 className="section-title">UPCOMING EVENTS</h1>
            <p>Stay informed about the latest life sciences events, webinars, and conferences.</p>
            <div className="events-grid-full" style={{ marginTop: '20px' }}>
                <div className="event-full-item" style={{ borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
                    <h3 style={{ color: '#005f73' }}>Clinical Development Forum</h3>
                    <p><strong>Date:</strong> March 12, 2026</p>
                    <p><strong>Location:</strong> Virtual Event</p>
                    <p>Join industry experts as they discuss the future of clinical trials and regulatory landscapes.</p>
                    <button className="register-btn" style={{ background: '#005f73', color: 'white', padding: '8px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>Register</button>
                </div>
                <div className="event-full-item" style={{ borderBottom: '1px solid #eee', paddingBottom: '15px', marginTop: '20px' }}>
                    <h3 style={{ color: '#005f73' }}>Biotech Talent Summit</h3>
                    <p><strong>Date:</strong> April 5, 2026</p>
                    <p><strong>Location:</strong> Boston, MA</p>
                    <p>Connecting top biotech firms with innovative professionals in the industry.</p>
                    <button className="register-btn" style={{ background: '#005f73', color: 'white', padding: '8px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>Register</button>
                </div>
            </div>
        </div>
    );
}
