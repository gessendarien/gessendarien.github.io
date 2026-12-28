import React from 'react';
import Style from './Navbar.module.scss';
import Toggler from "./home/Toggler";
import { HashLink as Link } from 'react-router-hash-link';
import { Box } from "@mui/material";
import { getUiText, info, singlePage } from "../info/Info";
import { useLanguage } from "../context/LanguageContext";

// This function is used to create a scroll offset to compensate for the navbar
// when you click on the nav buttons to scroll down.
const scrollWidthOffset = (el) => {
    const yCoordinate = el.getBoundingClientRect().top + window.pageYOffset;
    const yOffset = -80;
    window.scrollTo({ top: yCoordinate + yOffset, behavior: 'smooth' });
};

export default function Navbar({ darkMode, handleClick, active, setActive }) {
    const { language, toggleLanguage } = useLanguage();
    const ui = getUiText(language);

    const links = [
        {
            name: ui.nav.home,
            to: '',
            active: 'home'
        },
        {
            name: ui.nav.about,
            to: 'about',
            active: 'about'
        },
        {
            name: ui.nav.portfolio,
            to: 'portfolio',
            active: 'portfolio'
        }
    ];

    const isEnglish = language === 'en';

    return (
        <Box
            component={'nav'}
            width={'100%'}
            position={singlePage ? 'fixed' : 'relative'}
            className={darkMode ? Style.dark : Style.light}
        >
            <Box
                component={'ul'}
                display={'flex'}
                justifyContent={'center'}
                alignItems={'center'}
                flexWrap={'wrap'}
                gap={{ xs: '1.25rem', sm: '2rem', md: '8rem' }}
                fontSize={'1rem'}
            >
                {links.map((link, index) => (
                    <Box
                        key={index}
                        component={'li'}
                        className={(link.active === active && !link.type) ? Style.active : ''}
                        sx={{ borderImageSource: info.gradient }}
                    >
                        <Link
                            to={singlePage ? `#${link.to}` : `/${link.to}`}
                            scroll={(el) => scrollWidthOffset(el)}
                            smooth
                            onClick={() => setActive(link.active)}
                            className={Style.link}
                        >
                            {!link.type && <p style={{ padding: '0.5rem 0' }}>{link.name}</p>}
                            {link.type && <h1>{link.name}</h1>}
                        </Link>
                    </Box>
                ))}
                <li>
                    <Toggler darkMode={darkMode} handleClick={handleClick} />
                </li>
                <li className={Style.langItem}>
                    <button
                        type="button"
                        role="switch"
                        aria-checked={isEnglish}
                        aria-label={ui.languageSwitchLabel}
                        title={ui.languageSwitchLabel}
                        className={Style.langSwitch}
                        onClick={toggleLanguage}
                    >
                        <span
                            className={`${Style.langThumb} ${isEnglish ? Style.langThumbEn : ''}`}
                            style={{ background: info.gradient }}
                        />
                        <span className={`${Style.langOption} ${!isEnglish ? Style.langOptionActive : ''}`}>
                            ES
                        </span>
                        <span className={`${Style.langOption} ${isEnglish ? Style.langOptionActive : ''}`}>
                            EN
                        </span>
                    </button>
                </li>
            </Box>
        </Box>
    );
}
