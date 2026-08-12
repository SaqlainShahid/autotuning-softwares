import React from 'react';
import HexagonBackground from './HexagonBackground';

const UnderDevelopmentPage = ({ app, onBack }) => {
    return (
        <main className="hub-page under-dev-page">
            <HexagonBackground />

            <section className="hub-content under-dev-layout">
                <div className="under-dev-card">
                    <p className="eyebrow">Under Development</p>
                    <h1>{app.title}</h1>
                    <p className="lead under-dev-lead">{app.subtitle}</p>

                    <div className="under-dev-image-wrap">
                        <img src={app.image} alt={app.title} loading="lazy" />
                        <div className="under-dev-badge">Coming Soon</div>
                    </div>

                    <div className="under-dev-actions">
                        <button type="button" className="launch-btn" onClick={onBack}>
                            Back to Hub
                        </button>
                        <a className="secondary-link" href="/" onClick={(event) => {
                            event.preventDefault();
                            onBack();
                        }}>
                            Home
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default UnderDevelopmentPage;
