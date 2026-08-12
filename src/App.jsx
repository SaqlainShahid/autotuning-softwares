import React, { useEffect, useState } from 'react';
import HexagonBackground from './components/HexagonBackground';
import UnderDevelopmentPage from './components/UnderDevelopmentPage';
import ContactCard from './components/ContactCard';

const softwareCards = [
    {
        id: 'mitsubishi-immo-off',
        title: 'Mitsubishi IMMO OFF',
        subtitle: 'Immobilizer bypass workflow for Mitsubishi Denso/Melco ECUs.',
        image: '/assets/products/mistubishi.jpeg',
        appUrl: 'https://mistubishi.prinzetuner.com/',
    },
    {
        id: 'nissan-immo-off',
        title: 'Nissan IMMO OFF',
        subtitle: 'Immobilizer bypass workflow for Nissan ECUs.',
        image: '/assets/products/nissan-img.png',
        appUrl: 'https://nissanimmooff.prinzetuner.com/',
    },
    {
        id: 'toyota-delphi-system-off',
        title: 'Toyota Delphi System OFF',
        subtitle: 'Delphi ECU utility with IMMO + DTC operations.',
        image: '/assets/products/delphi-img.png',
        appUrl: 'https://delphi.prinzetuner.com/',
    },
    {
        id: 'nissan-dtc-system-off',
        title: 'Nissan DTC System OFF',
        subtitle: 'Targeted DTC suppression and quick patch export.',
        image: '/assets/products/nissan-system.png',
        appUrl: 'https://nissansystemoff.prinzetuner.com/',
        isInternal: false,
    },
    {
        id: 'kia-hyundai-system-off',
        title: 'Kia Hyundai System OFF',
        subtitle: 'System-level ECU patching suite for KIA/Hyundai.',
        image: '/assets/products/kia-img.png',
        appUrl: 'https://kiahyundai.prinzetuner.com/',
        isInternal: false,
    },
    {
        id: 'dodge-file-unlock',
        title: 'Dodge File Unlock',
        subtitle: 'File unlock utility — project landing (external link).',
        image: '/assets/products/dodge-img.png',
        appUrl: 'https://dodge.prinzetuner.com/',
        isInternal: false,
    },
];

const underDevelopmentApps = {
    'nissan-dtc-system-off': {
        title: 'Nissan DTC System OFF',
        subtitle: 'This web app is currently under development. The hex-pattern dashboard is being prepared for release soon.',
        image: '/assets/products/nissan-system.png',
    },
    'kia-hyundai-system-off': {
        title: 'Kia Hyundai System OFF',
        subtitle: 'This web app is currently under development. A full launch page will be available after final testing.',
        image: '/assets/products/kia-img.png',
    },
    
};

const usePathname = () => {
    const [pathname, setPathname] = useState(window.location.pathname);

    useEffect(() => {
        const handlePopState = () => setPathname(window.location.pathname);
        window.addEventListener('popstate', handlePopState);

        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    const navigate = (nextPath) => {
        if (nextPath === window.location.pathname) return;
        window.history.pushState({}, '', nextPath);
        setPathname(nextPath);
    };

    return [pathname, navigate];
};

const App = () => {
    const [pathname, navigate] = usePathname();
    const underDevelopmentMatch = pathname.match(/^\/under-development\/(.+)$/);

    if (underDevelopmentMatch) {
        const appId = underDevelopmentMatch[1];
        const app = underDevelopmentApps[appId] || {
            title: 'Under Development',
            subtitle: 'This app is currently under development.',
            image: '/assets/products/delphi-img.png',
        };

        return (
            <UnderDevelopmentPage
                app={app}
                onBack={() => navigate('/')}
            />
        );
    }

    return (
        <main className="hub-page">
            <HexagonBackground />
            <ContactCard />

            <section className="hub-content">
                <p className="eyebrow">Software Hub</p>
                <h1>Choose Your ECU Web App</h1>
                <p className="lead">
                    One central landing page for all your software tools. Click any product below to open the target web app.
                </p>

                <div className="cards-grid">
                    {softwareCards.map((card) => (
                        <article className="software-card" key={card.id}>
                            <div className="image-wrap">
                                <img src={card.image} alt={card.title} loading="lazy" />
                            </div>

                            <div className="card-content">
                                <h2>{card.title}</h2>
                                <p>{card.subtitle}</p>
                                {card.isInternal ? (
                                    <button
                                        type="button"
                                        className="launch-btn"
                                        onClick={() => navigate(card.appUrl)}
                                    >
                                        Under Development
                                    </button>
                                ) : (
                                    <a
                                        className="launch-btn"
                                        href={card.appUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Open App
                                    </a>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default App;
