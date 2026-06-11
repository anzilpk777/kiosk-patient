import { useEffect, useState } from 'react';
import { fetchPatientData, formatDate } from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Check,
    User,
    Building2,
    Ticket,
    CalendarClock,
    Printer,
} from 'lucide-react';
import { toast } from 'sonner';
import Navbar from '../components/Navbar';
import '../styles/global.css';

function ConfirmationPage() {
    const params = useParams();
    const id = params.id;
    const [patientData, setPatientData] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(function () {
        let redirectTimeout = null;

        async function loadPatientData() {
            try {
                setIsLoading(true);
                const data = await fetchPatientData(id);
                setPatientData(data);
                
                // Redirect to home after 5 seconds
                redirectTimeout = setTimeout(function () {
                    navigate('/');
                }, 5000);
            } catch (error) {
                console.error('Error loading patient data:', error);
                toast.error('Failed to load confirmation');
                setTimeout(function () {
                    navigate('/');
                }, 3000);
            } finally {
                setIsLoading(false);
            }
        }

        loadPatientData();

        return function () {
            if (redirectTimeout !== null) {
                clearTimeout(redirectTimeout);
            }
        };
    }, [id, navigate]);

    function handlePrint() {
        window.print();
        navigate('/');
    }

    if (isLoading === true) {
        return (
            <div>
                <Navbar />
                <div className="loading-overlay">
                    <div className="spinner"></div>
                    <p>Generating your ticket...</p>
                </div>
            </div>
        );
    }

    return (
        <div>
            <Navbar />
            <div className="topbar-divider"></div>

            <div className="confirmation-body">
                <div className="success-area">
                    <div className="success-icon">
                        <Check size={36} />
                    </div>
                </div>

                <h1 className="success-title">Success!</h1>
                <p className="success-subtitle">Your check-in is complete</p>

                {/* Minimalist receipt ticket */}
                <div className="ticket-container">
                    <div className="ticket-header">
                        <h2 className="ticket-hospital-name">CITY HOSPITAL</h2>
                        <span className="ticket-title">SELF CHECK-IN TICKET</span>
                    </div>

                    <div className="ticket-content">
                        <div className="info-row">
                            <div className="info-icon-wrap">
                                <User size={18} />
                            </div>
                            <div className="info-text">
                                <span className="info-label">Patient Name</span>
                                <strong className="info-value">{patientData.name}</strong>
                            </div>
                        </div>
                        
                        <div className="info-divider"></div>

                        <div className="info-row">
                            <div className="info-icon-wrap">
                                <Building2 size={18} />
                            </div>
                            <div className="info-text">
                                <span className="info-label">Department</span>
                                <strong className="info-value">{patientData.department}</strong>
                            </div>
                        </div>

                        <div className="info-divider"></div>

                        <div className="info-row">
                            <div className="info-icon-wrap">
                                <Ticket size={18} />
                            </div>
                            <div className="info-text">
                                <span className="info-label">Queue Token</span>
                                <strong className="info-value token-green">
                                    {patientData.token}
                                </strong>
                            </div>
                        </div>

                        <div className="info-divider"></div>

                        <div className="info-row">
                            <div className="info-icon-wrap">
                                <CalendarClock size={18} />
                            </div>
                            <div className="info-text">
                                <span className="info-label">Checked In At</span>
                                <strong className="info-value">
                                    {formatDate(patientData.created_at)}
                                </strong>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="ticket-actions">
                    <button onClick={handlePrint} className="print-btn">
                        <Printer size={18} />
                        Print Ticket
                    </button>
                </div>

                {/* Redirect Progress Bar */}
                <div className="redirect-wrapper">
                    <span className="redirect-notice">Returning to welcome screen shortly...</span>
                    <div className="redirect-progress-bg">
                        <div className="redirect-progress-bar"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ConfirmationPage;
