export default function Podcasts() {
    return (
        <div className="container">
            <h1 className="section-title">PODCASTS</h1>
            <p>Listen to the latest insights from industry leaders and stay ahead with BioSpace podcasts.</p>
            <div className="podcasts-grid" style={{ marginTop: '20px' }}>
                <article className="podcast-card">
                    <img
                        src="https://static.biospace.com/dims4/default/79268b4/2147483647/strip/true/crop/1000x563+0+0/resize/568x320!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fa4%2F72%2F15a4842d4475b82586da3540800a%2Fdenatured-20260219.png"
                        alt="Denatured Podcast" />
                    <h3>Denatured: The Future of Biotech</h3>
                    <p>Exploring the intersection of science and business.</p>
                    <div className="podcast-meta">
                        <span>Feb 19, 2026</span>
                        <span>45 min</span>
                    </div>
                </article>
            </div>
        </div>
    );
}
