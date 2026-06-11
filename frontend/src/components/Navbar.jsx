import { useEffect, useState } from 'react';
import '../styles/global.css';

function Navbar() {
    const [time, setTime] = useState(new Date());

    useEffect(function () {
        const timer = setInterval(function () {
            setTime(new Date());
        }, 1000);

        return function () {
            clearInterval(timer);
        };
    }, []);

    // Simple manual date string formatting
    const dateString = time.toDateString();
    const timeString = time.toLocaleTimeString();

    return (
        <div className="token-topbar">
            <div className="topbar-logo">
                <div className="logo-icon">
                    <span>H</span>
                </div>
                <div className="logo-text">
                    <span className="logo-name">City Hospital</span>
                </div>
            </div>

            <div className="navbar-right">
                <div className="live-clock">
                    {dateString} - {timeString}
                </div>
            </div>
        </div>
    );
}

export default Navbar;
