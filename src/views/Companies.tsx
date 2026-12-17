export default function Companies() {
    return (
        <div className="container">
            <h1 className="section-title">FEATURED COMPANIES</h1>
            <p>Discover leading innovative organizations shaping the future of health and life sciences.</p>
            <div className="companies-grid-full" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '30px', marginTop: '30px' }}>
                <div className="company-card-full" style={{ textAlign: 'center', padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
                    <img
                        src="https://static.biospace.com/dims4/default/fe87434/2147483647/strip/true/crop/360x180+0+0/resize/300x150!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F8e%2Feb%2F69c9090b4934838d118f1f92516f%2Fmoderna-inc.png"
                        alt="Moderna" style={{ maxWidth: '100%', height: 'auto' }} />
                    <h4 style={{ marginTop: '15px' }}>Moderna, Inc.</h4>
                    <p style={{ fontSize: '14px', color: '#666' }}>Leading the way in mRNA therapeutics and vaccines.</p>
                </div>
                <div className="company-card-full" style={{ textAlign: 'center', padding: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
                    <img
                        src="https://static.biospace.com/dims4/default/2c68615/2147483647/strip/true/crop/431x161+0+0/resize/300x112!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F2f%2F21%2Ff58552634d929b9f27dce4626154%2Fpfizer-logo.png"
                        alt="Pfizer" style={{ maxWidth: '100%', height: 'auto' }} />
                    <h4 style={{ marginTop: '15px' }}>Pfizer Inc.</h4>
                    <p style={{ fontSize: '14px', color: '#666' }}>Innovation that changes patients' lives.</p>
                </div>
            </div>
        </div>
    );
}
