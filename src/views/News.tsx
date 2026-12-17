export default function News() {
    return (
        <div className="container">
            <h1 className="section-title">LATEST NEWS</h1>
            <div className="content-grid">
                <div className="main-column">
                    <article className="hero-article">
                        <div className="article-tag">BIOTECH</div>
                        <img
                            src="https://static.biospace.com/dims4/default/7456ff2/2147483647/strip/true/crop/1591x896+4+0/resize/1000x563!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fd7%2F7a%2F309a0ad443cba6e0a40a0bed6ac9%2Ffda-canva.jpg"
                            alt="News" />
                        <h2>Breaking: New Breakthrough in Gene Therapy</h2>
                        <p className="article-excerpt">Scientists have announced a major milestone in gene editing
                            technology, potentially paving the way for new treatments for rare genetic disorders.</p>
                        <div className="article-meta">
                            <span className="date">February 20, 2026</span>
                            <span className="read-time">7 min read</span>
                        </div>
                    </article>

                    <div className="secondary-articles">
                        <article className="side-article">
                            <div className="article-tag">CLINICAL TRIALS</div>
                            <img
                                src="https://static.biospace.com/dims4/default/d266e17/2147483647/strip/true/crop/1310x736+0+32/resize/500x281!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F18%2Fd2%2F9bcacc5e465abf2510d34e2de9c0%2Fistock-1399731004.jpg"
                                alt="Clinical Trials" />
                            <h3>Phase III Trial Results Show Positive Outcome</h3>
                            <div className="article-meta">
                                <span className="date">February 20, 2026</span>
                            </div>
                        </article>

                        <article className="side-article">
                            <div className="article-tag">MOVERS & SHAKERS</div>
                            <img
                                src="https://static.biospace.com/dims4/default/674315c/2147483647/strip/true/crop/1936x1088+0+230/resize/500x281!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2F75%2F8d%2F0d40b21b467e83a73954bfd05dbe%2Fistock-2184931580.jpg"
                                alt="Movers and Shakers" />
                            <h3>Leadership Changes in Top Biotech Firms</h3>
                            <div className="article-meta">
                                <span className="date">February 19, 2026</span>
                            </div>
                        </article>
                    </div>

                    <section className="featured-stories">
                        <h2 className="section-title">TOP STORIES</h2>
                        <div className="news-list-full">
                            <article className="news-item-horizontal">
                                <h4>FDA Approves New Cancer Treatment</h4>
                                <p>Detailed look at the newly approved therapy and its clinical profile.</p>
                            </article>
                            <article className="news-item-horizontal">
                                <h4>Market Growth in Biopharmaceuticals</h4>
                                <p>Quarterly analysis of financial performance across the life sciences sector.</p>
                            </article>
                        </div>
                    </section>
                </div>

                <aside className="sidebar">
                    <div className="sidebar-content">
                        <h3 className="sidebar-title">Trending News</h3>
                        <ul className="news-list">
                            <li><a href="#">FDA Approves New Cancer Treatment</a></li>
                            <li><a href="#">Market Growth in Biopharmaceuticals</a></li>
                            <li><a href="#">Innovation in Drug Delivery Systems</a></li>
                            <li><a href="#">The Rise of Digital Health in Life Sciences</a></li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
}
