export default function Home() {
    return (
        <div className="container">
            <div className="content-grid">
                <div className="main-column">
                    <article className="hero-article">
                        <div className="article-tag">FDA</div>
                        <img
                            src="https://static.biospace.com/dims4/default/7456ff2/2147483647/strip/true/crop/1591x896+4+0/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fd7%2F7a%2F309a0ad443cba6e0a40a0bed6ac9%2Ffda-canva.jpg"
                            alt="FDA News" />
                        <h1>Regulatory Changes Impact Drug Development Process</h1>
                        <p className="article-excerpt">Recent developments in pharmaceutical regulation highlight ongoing discussions
                            about drug approval processes and safety monitoring protocols across the industry.</p>
                        <div className="article-meta">
                            <span className="date">February 20, 2026</span>
                            <span className="read-time">6 min read</span>
                            <span className="author">Healthcare Reporter</span>
                        </div>
                    </article>

                    <div className="secondary-articles">
                        <article className="side-article">
                            <div className="article-tag">REGULATORY</div>
                            <img
                                src="https://static.biospace.com/dims4/default/6ecbac8/2147483647/strip/true/crop/1310x736+0+32/resize/500x281!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F18%2Fd2%2F9bcacc5e465abf2510d34e2de9c0%2Fistock-1399731004.jpg"
                                alt="Regulatory" />
                            <h3>New Guidelines for Drug Safety Reviews</h3>
                            <div className="article-meta">
                                <span className="date">February 20, 2026</span>
                                <span className="read-time">2 min read</span>
                            </div>
                        </article>

                        <article className="side-article">
                            <div className="article-tag">VACCINES</div>
                            <img
                                src="https://static.biospace.com/dims4/default/674315c/2147483647/strip/true/crop/1936x1088+0+230/resize/500x281!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F75%2F8d%2F0d40b21b467e83a73954bfd05dbe%2Fistock-2184931580.jpg"
                                alt="Vaccines" />
                            <h3>Industry Adapts to New Vaccine Standards</h3>
                            <div className="article-meta">
                                <span className="date">February 20, 2026</span>
                                <span className="read-time">2 min read</span>
                            </div>
                        </article>
                    </div>

                    <section className="featured-stories">
                        <h2 className="section-title">FEATURED STORIES</h2>
                        <div className="featured-grid">
                            <article className="featured-card">
                                <img
                                    src="https://static.biospace.com/dims4/default/d32309b/2147483647/strip/true/crop/1020x574+0+59/resize/568x320!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F14%2F05%2F7c32ed5749f3b2bf167901bab386%2Fflag.jpg"
                                    alt="Policy" />
                                <div className="card-tag">OPINION</div>
                                <h3>Healthcare Policy Trends Shape Industry Future</h3>
                                <p>Analysis of current trends in healthcare policy and their impact on life sciences research.</p>
                                <div className="article-meta">
                                    <span className="date">February 20, 2026</span>
                                    <span className="read-time">4 min read</span>
                                </div>
                            </article>

                            <article className="featured-card">
                                <img
                                    src="https://static.biospace.com/dims4/default/6843468/2147483647/strip/true/crop/1254x705+0+146/resize/568x320!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fe5%2F13%2Ffcb5c5754402a7b21239922e4c08%2Fistock-1431265814.jpg"
                                    alt="AI in Biotech" />
                                <div className="card-tag">BIOTECH</div>
                                <h3>AI Breakthroughs in Computational Biology</h3>
                                <p>Exploring how artificial intelligence is transforming drug discovery and biological modeling.</p>
                                <div className="article-meta">
                                    <span className="date">February 20, 2026</span>
                                    <span className="read-time">5 min read</span>
                                </div>
                            </article>
                        </div>
                        <button className="load-more-btn">Load More</button>
                    </section>

                    <section className="missed-section">
                        <h2 className="section-title">YOU MIGHT HAVE MISSED</h2>
                        <div className="missed-grid">
                            <div className="missed-item">
                                <img
                                    src="https://static.biospace.com/dims4/default/5826f03/2147483647/strip/true/crop/1254x836+0+0/resize/350x233!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F5c%2F19%2F249f059c4029ae489069614f177d%2Fistock-1320340157.jpg"
                                    alt="Research" />
                                <h3>Advancements in CRISPR Technology Yearly Review</h3>
                            </div>
                            <div className="missed-item">
                                <img
                                    src="https://static.biospace.com/dims4/default/281692e/2147483647/strip/true/crop/2000x1333+0+0/resize/350x233!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fd4%2Fc7%2F7814674047a499f578ec113a375a%2Fistock-1165241908.jpg"
                                    alt="Clinical" />
                                <h3>Managing Complex Clinical Trial Logistics</h3>
                            </div>
                        </div>
                    </section>
                </div>

                <aside className="sidebar">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">NEWSLETTERS</h3>
                        <p className="sidebar-text">Subscribe to our morning newsletter for daily insights.</p>
                        <input type="email" placeholder="Email Address" className="newsletter-input" />
                        <button className="subscribe-btn-full">SIGN UP</button>
                    </div>

                    <div className="sidebar-section">
                        <h3 className="sidebar-title">PODCASTS</h3>
                        <div className="podcast-sidebar-item">
                            <img
                                src="https://static.biospace.com/dims4/default/79268b4/2147483647/strip/true/crop/1000x563+0+0/resize/568x320!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fa4%2F72%2F15a4842d4475b82586da3540800a%2Fdenatured-20260219.png"
                                alt="Denatured" />
                            <h4>Denatured: Biotech Trends</h4>
                        </div>
                    </div>

                    <div className="sidebar-section">
                        <h3 className="sidebar-title">REPORTS</h3>
                        <ul className="reports-list">
                            <li><a href="#">2026 Life Sciences Talent Report</a></li>
                            <li><a href="#">Regional Growth Analysis: Biotech Hubs</a></li>
                        </ul>
                    </div>

                    <div className="sidebar-section">
                        <h3 className="sidebar-title">EVENTS</h3>
                        <div className="events-widget">
                            <div className="event-item">
                                <span className="event-date">MAR 12</span>
                                <div className="event-info">
                                    <h4>Innovation Summit</h4>
                                    <p>Boston, MA</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            <section className="hotbeds-section">
                <h2 className="section-title">BIOSPACE HOTBEDS</h2>
                <div className="hotbeds-scroll">
                    <div className="hotbed-item">
                        <img
                            src="https://static.biospace.com/dims4/default/4989679/2147483647/strip/true/crop/425x425+0+0/resize/180x180!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F3b%2F58%2F4dede31e4e6686016f4995f760f3%2Fgenetown.png"
                            alt="Genetown" />
                        <p>Genetown</p>
                    </div>
                    <div className="hotbed-item">
                        <img
                            src="https://static.biospace.com/dims4/default/7fca99e/2147483647/strip/true/crop/425x425+0+0/resize/180x180!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fe6%2F01%2Fe8f3e2264ae09439a2d8299863ac%2Fbiotech-bay.png"
                            alt="Biotech Bay" />
                        <p>Biotech Bay</p>
                    </div>
                    <div className="hotbed-item">
                        <img
                            src="https://static.biospace.com/dims4/default/c658514/2147483647/strip/true/crop/425x425+0+0/resize/180x180!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F3f%2Fba%2F219736e6435ca26ea51e403ce8bd%2Fbiotech-beach.png"
                            alt="Biotech Beach" />
                        <p>Biotech Beach</p>
                    </div>
                </div>
            </section>

            <section className="featured-companies">
                <h2 className="section-title">FEATURED COMPANIES</h2>
                <div className="companies-carousel">
                    <div className="company-logo">
                        <img
                            src="https://static.biospace.com/dims4/default/fe87434/2147483647/strip/true/crop/360x180+0+0/resize/300x150!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F8e%2Feb%2F69c9090b4934838d118f1f92516f%2Fmoderna-inc.png"
                            alt="Moderna" />
                    </div>
                    <div className="company-logo">
                        <img
                            src="https://static.biospace.com/dims4/default/2c68615/2147483647/strip/true/crop/431x161+0+0/resize/300x112!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F2f%2F21%2Ff58552634d929b9f27dce4626154%2Fpfizer-logo.png"
                            alt="Pfizer" />
                    </div>
                </div>
            </section>
        </div>
    );
}
