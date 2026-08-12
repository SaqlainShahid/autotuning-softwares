import React from 'react';
import { FaWhatsapp, FaTiktok, FaTelegram, FaGlobe } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import '../styles/contact-card.css';

const ContactCard = () => {
    const contactLinks = [
        {
            icon: FaWhatsapp,
            label: 'WhatsApp: +966590707424',
            url: 'https://wa.me/966590707424',
            color: '#25D366',
        },
        {
            icon: MdEmail,
            label: 'prinze902@gmail.com',
            url: 'mailto:prinze902@gmail.com',
            color: '#EA4335',
        },
        {
            icon: FaTiktok,
            label: 'TikTok: @Prinzetuner',
            url: 'https://www.tiktok.com/@Prinzetuner',
            color: '#000000',
        },
        {
            icon: FaTelegram,
            label: 'Telegram: @Prinzetuner',
            url: 'https://t.me/Prinzetuner',
            color: '#0088cc',
        },
        {
            icon: FaGlobe,
            label: 'Website: prinzetuner.com',
            url: 'https://prinzetuner.com',
            color: '#00f3ff',
        },
    ];

    return (
        <div className="contact-card">
            <div className="contact-section">
                <p className="contact-label">Get In Touch</p>
                <div className="contact-links">
                    {contactLinks.map((link, index) => {
                        const IconComponent = link.icon;
                        return (
                            <a
                                key={index}
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className="contact-link"
                            >
                                <IconComponent 
                                    className="contact-icon" 
                                    style={{ color: link.color }}
                                />
                                <span className="contact-text">{link.label}</span>
                            </a>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ContactCard;
