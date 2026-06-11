import { Link } from 'react-router-dom';
import { ClipboardPlus, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import '../styles/global.css';

function WelcomePage() {
    return (
        <div>
            <Navbar />

            <div className="welcome-page">
                <div className="welcome-center">
                    <div className="welcome-icon-wrap">
                        <ClipboardPlus size={48} />
                    </div>

                    <h1 className="welcome-title">Welcome</h1>
                    <p className="welcome-subtitle">Patient Self Check-in Kiosk</p>

                    <div className="heartbeat-divider">
                        <span className="divider-line"></span>
                        <svg
                            className="heartbeat-svg"
                            viewBox="0 0 60 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <polyline
                                points="0,10 10,10 15,3 20,17 25,3 30,17 35,10 45,10 50,10 60,10"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span className="divider-line"></span>
                    </div>

                    <p className="welcome-body">
                        Please check in to get your token for faster service.
                    </p>

                    <Link to="/register" className="start-btn">
                        <span>TAP TO START</span>
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default WelcomePage;
