import React from "react"
import { useState, useEffect } from "react";
import "./Header.css"
import logo from "../../Moviesverse-Logo.png"
import { Link } from "react-router-dom"
import moonIcon from "../../moon.png"
import sunIcon from "../../sun.png"

const Header = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        // Apply or remove dark mode class based on state
        if (isDarkMode) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => {
        setIsDarkMode((prevMode) => !prevMode);
    };

    return (
        <div className="header">
            <div className="headerLeft">
                <Link to="/"><img className="header__icon" src={logo} alt="logo" /></Link>
            </div>
            <div className="headerRight">
                <Link to="/movies/popular" style={{ textDecoration: "none" }}><span>Popular</span></Link>
                <Link to="/movies/top_rated" style={{ textDecoration: "none" }}><span>Top Rated</span></Link>
                <Link to="/movies/upcoming" style={{ textDecoration: "none" }}><span>Upcoming</span></Link>
                <a href="/form.html" style={{ textDecoration: 'none' }}><span>Share your Thoughts</span></a>
                <img
                    id="icon"
                    src={isDarkMode ? sunIcon : moonIcon}
                    alt="toggle theme"
                    onClick={toggleDarkMode}
                    style={{ cursor: "pointer" }}
                />
            </div>
        </div>
    );
};

export default Header;