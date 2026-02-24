import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <header className="header">
            <div className="header-top">
                <div className="container">
                    <div className="logo">
                        <Link to="/">
                            <img
                                src="https://static.biospace.com/dims4/default/9075aee/2147483647/strip/true/crop/496x132+0+0/resize/250x67!/format/webp/quality/90/?url=https%3A%2F%2Fk1-prod-biospace.s3.us-east-2.amazonaws.com%2Fbrightspot%2Fe4%2Fed%2F07b192644c508cbc301bc9ae721c%2Flogo.png"
                                alt="BioSpace Logo" />
                        </Link>
                    </div>
                    <div className="header-actions">
                        <button className="subscribe-btn">SUBSCRIBE</button>
                        <button className="search-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.35-4.35"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            <nav className="main-nav">
                <div className="container">
                    <ul className="nav-menu">
                        <li><Link to="/news">NEWS</Link></li>
                        <li><Link to="/podcasts">PODCASTS</Link></li>
                        <li><Link to="/events">EVENTS</Link></li>
                        <li><Link to="/jobs">JOBS</Link></li>
                        <li><Link to="/companies">COMPANIES</Link></li>
                        <li><Link to="/hotbeds">HOTBEDS</Link></li>
                        <li><a href="/admin/">ADMIN</a></li>
                        <li><a href="#">ADVERTISE</a></li>
                    </ul>
                </div>
            </nav>
        </header>
    );
}
