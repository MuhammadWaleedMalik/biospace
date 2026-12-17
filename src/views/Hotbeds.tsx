export default function Hotbeds() {
    const hotbeds = [
        { name: 'Genetown', color: '#de2e2e' },
        { name: 'Biotech Bay', color: '#2e7ade' },
        { name: 'Biotech Beach', color: '#deae2e' },
        { name: 'Pharm Country', color: '#2ede7a' },
        { name: 'BioCapital', color: '#7a2ede' },
        { name: 'BioMidwest', color: '#de7a2e' }
    ];

    return (
        <div className="container">
            <h1 className="section-title">HOTBEDS</h1>
            <p>Explore the life sciences communities and hotbeds where innovation thrives.</p>
            <div className="hotbeds-grid-full" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
                {hotbeds.map((hotbed) => (
                    <div key={hotbed.name} className="hotbed-card-full" style={{
                        padding: '40px 20px',
                        textAlign: 'center',
                        background: 'white',
                        border: '1px solid #eee',
                        borderRadius: '12px',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                        borderTop: `6px solid ${hotbed.color}`
                    }}>
                        <h3 style={{ margin: 0, color: '#333' }}>{hotbed.name}</h3>
                        <button style={{
                            marginTop: '20px',
                            padding: '8px 20px',
                            background: hotbed.color,
                            color: 'white',
                            border: 'none',
                            borderRadius: '20px',
                            cursor: 'pointer'
                        }}>Explore Map</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
