import React from 'react';
import Style from './About.module.scss';
import { Box } from "@mui/material";
import { getLocalizedInfo, getUiText } from "../../info/Info";
import { useLanguage } from "../../context/LanguageContext";

export default function About({ innerRef, darkMode }) {
    const { language } = useLanguage();
    const info = getLocalizedInfo(language);
    const ui = getUiText(language);

    // Estilo para las secciones que se adapta al tema
    const sectionStyle = {
        boxShadow: darkMode
            ? '0 4px 8px rgba(255, 255, 255, 0.1)'
            : '0 2px 4px rgba(0, 0, 0, 0.1)',
        border: darkMode
            ? '1px solid rgba(255, 255, 255, 0.1)'
            : '1px solid rgba(0, 0, 0, 0.05)'
    };

    return (
        <Box ref={innerRef} display={'flex'} flexDirection={'column'} alignItems={'center'} mt={'3rem'} id={'about'} sx={{ margin: '0% 3% 0% 3%' }}>
            <div className={Style.aboutSection} style={sectionStyle}>
                <h2>{ui.about.aboutMe}</h2>
                <p>{info.bio}</p>
                <div style={{
                    border: darkMode ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid gray',
                    fontSize: '110%',
                    borderRadius: '10px',
                    padding: '8px',
                    marginTop: '10px'
                }}>
                    {info.education.map((edu, index) => (
                        <div key={index} style={{ fontSize: '110%', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <img src={edu.icon} alt={edu.name.split(' - ')[1]} style={{ width: '40px', height: '40px', borderRadius: '5px' }} />
                            {edu.name}
                        </div>
                    ))}
                </div>
            </div>

            <div className={Style.aboutSection} style={sectionStyle}>
                <h2>{ui.about.skills}</h2>
                <div>
                    <h3>{ui.about.proficientWith}</h3>
                    <ul className={Style.skills}>
                        {info.skills.proficientWith.map((proficiency, index) => <li key={index}>{proficiency}</li>)}
                    </ul>
                </div>
                <div>
                    <h3>{ui.about.exposedTo}</h3>
                    <ul className={Style.skills}>
                        {info.skills.exposedTo.map((skill, index) => <li key={index}>{skill}</li>)}
                    </ul>
                </div>
                <div>
                    <h3>{ui.about.languages}</h3>
                    <ul className={Style.lenguages}>
                        {info.skills.lenguages.map((lenguage, index) => <li key={index}>{lenguage}</li>)}
                    </ul>
                </div>
            </div>

            <div className={Style.aboutSection} style={sectionStyle}>
                <h2>{ui.about.certificates}</h2>
                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    <ul style={{ listStyleType: 'none', paddingLeft: '0' }}>
                        {info.certificate.map((cert, index) => (
                            <li key={index} style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                marginBottom: '15px'
                            }}>
                                {cert.icon && cert.icon.trim() !== '' ? (
                                    <img src={cert.icon} alt={cert.name} style={{ width: '30px', height: '30px', objectFit: 'contain', borderRadius: '5px' }} />
                                ) : (
                                    <span style={{ fontSize: '18px', minWidth: '15px', display: 'inline-block' }}>◇</span>
                                )}
                                <div style={{ marginBottom: '5px' }}>
                                    {cert.link ? (
                                        <a href={cert.link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                                            {cert.name}
                                        </a>
                                    ) : (
                                        <span>{cert.name}</span>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className={Style.aboutSection}>
                <details>
                    <summary style={{ cursor: 'pointer' }}>{ui.about.otherThings}</summary>
                    <pre style={{ marginTop: '10px', whiteSpace: 'pre-line' }}>
                        {info.hobbies.info}
                    </pre>
                </details>
            </div>
        </Box>
    );
}
