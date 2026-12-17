export default function Jobs() {
    return (
        <div className="container">
            <h1 className="section-title">LIFE SCIENCES JOBS</h1>
            <div className="content-grid">
                <div className="main-column">
                    <div className="job-list-mock">
                        <article className="hero-article">
                            <h2>Senior Scientist - Cell Biology</h2>
                            <div className="job-meta">
                                <p><strong>Company:</strong> ATCC</p>
                                <p><strong>Location:</strong> Gaithersburg, MD</p>
                                <p><strong>Posted:</strong> 3 days ago</p>
                            </div>
                            <p className="job-description">Join our team of elite researchers working on the next generation of cell-based assays. You will be responsible for developing new protocols and maintaining rigorous standards.</p>
                            <button className="apply-btn">Apply Now</button>
                        </article>

                        <article className="hero-article" style={{ marginTop: '20px' }}>
                            <h2>Clinical Research Coordinator</h2>
                            <div className="job-meta">
                                <p><strong>Company:</strong> Moderna</p>
                                <p><strong>Location:</strong> Cambridge, MA</p>
                                <p><strong>Posted:</strong> 1 week ago</p>
                            </div>
                            <p className="job-description">Help manage our expanding pipeline of mRNA clinical trials. Coordinate with various departments to ensure timely and accurate data collection and patient safety.</p>
                            <button className="apply-btn">Apply Now</button>
                        </article>

                        <article className="hero-article" style={{ marginTop: '20px' }}>
                            <h2>Quality Assurance Specialist</h2>
                            <div className="job-meta">
                                <p><strong>Company:</strong> Pfizer</p>
                                <p><strong>Location:</strong> New York, NY</p>
                                <p><strong>Posted:</strong> Today</p>
                            </div>
                            <p className="job-description">Ensure that our pharmaceutical products meet the highest quality standards. Participate in audits and process improvement initiatives.</p>
                            <button className="apply-btn">Apply Now</button>
                        </article>
                    </div>
                </div>

                <aside className="sidebar">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Featured Employers</h3>
                        <ul className="featured-employers">
                            <li><img src="https://static.biospace.com/dims4/default/fe87434/2147483647/strip/true/crop/360x180+0+0/resize/300x150!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F8e%2Feb%2F69c9090b4934838d118f1f92516f%2Fmoderna-inc.png" alt="Moderna" style={{ width: '100px' }} /></li>
                            <li><img src="https://static.biospace.com/dims4/default/2c68615/2147483647/strip/true/crop/431x161+0+0/resize/300x112!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F2f%2F21%2Ff58552634d929b9f27dce4626154%2Fpfizer-logo.png" alt="Pfizer" style={{ width: '100px' }} /></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
}
