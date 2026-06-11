import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllPatients, formatDate } from '../services/api';
import {
    LayoutDashboard,
    LogOut,
    Search,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Users,
    Activity,
    HeartPulse,
} from 'lucide-react';
import '../styles/global.css';
import { toast } from 'sonner';

function AdminDashboard() {
    const navigate = useNavigate();

    // Separate states
    const [patientsData, setPatientsData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [dept, setDept] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');

    const itemsPerPage = 6;

    // Beginner-friendly explicit loop for filtering patients
    const filtered = [];
    for (let i = 0; i < patientsData.length; i++) {
        const p = patientsData[i];
        if (dept === 'all' || p.department === dept) {
            filtered.push(p);
        }
    }

    // Beginner-friendly explicit pagination calculation
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = [];
    for (let j = indexOfFirstItem; j < indexOfLastItem; j++) {
        if (j < filtered.length) {
            currentItems.push(filtered[j]);
        }
    }

    const totalPages = Math.ceil(filtered.length / itemsPerPage);

    // Beginner-friendly stats counters using simple loop
    let totalCount = patientsData.length;
    let cardioCount = 0;
    let generalCount = 0;
    for (let k = 0; k < patientsData.length; k++) {
        if (patientsData[k].department === 'Cardiology') {
            cardioCount = cardioCount + 1;
        }
        if (patientsData[k].department === 'General Medicine') {
            generalCount = generalCount + 1;
        }
    }

    useEffect(function () {
        async function load() {
            setLoading(true);
            try {
                // Fetch patients from API
                const data = await fetchAllPatients();
                setPatientsData(data);
            } catch (error) {
                console.error(error?.message);
                toast.error('Failed to connect to the server. Is the backend running?');
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    async function handleChange(e) {
        const val = e.target.value;
        setSearch(val);
        setCurrentPage(1);
        try {
            const data = await fetchAllPatients(val);
            setPatientsData(data);
        } catch (error) {
            console.error(error.message);
            toast.error('Failed to search patients. Please try again.');
        }
    }

    function handleLogout() {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        toast.success('Logged out successfully');
        navigate('/admin-login');
    }

    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    function changeTabDashboard() {
        setActiveTab('dashboard');
        closeMenu();
    }

    function pagePrev() {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    }

    function pageNext() {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    }

    return (
        <div className="admin-page">
            {loading === true && (
                <div className="loading-overlay">
                    <div className="spinner"></div>
                    <p>Loading Patients...</p>
                </div>
            )}

            {menuOpen === true && (
                <div className="sidebar-overlay" onClick={closeMenu}></div>
            )}

            {/* Sidebar */}
            <aside className={menuOpen === true ? "sidebar open" : "sidebar"}>
                <div className="logo">
                    <div className="logo-icon-wrap">
                        <span>H</span>
                    </div>
                    <div>
                        <div className="logo-name">City Hospital</div>
                        <div className="logo-sub">Admin Dashboard</div>
                    </div>
                </div>

                <div className="sidebar-admin-profile">
                    <div className="admin-info">
                        <span className="admin-name">Admin User</span>
                        <span className="admin-role">Administrator</span>
                    </div>
                </div>

                <nav>
                    <ul>
                        <li
                            className={activeTab === 'dashboard' ? 'active' : ''}
                            onClick={changeTabDashboard}
                        >
                            <span className="nav-icon">
                                <LayoutDashboard size={18} />
                            </span>
                            Dashboard
                        </li>
                        <li
                            className="logout-nav-btn"
                            onClick={handleLogout}
                        >
                            <span className="nav-icon">
                                <LogOut size={18} />
                            </span>
                            Logout
                        </li>
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="content">
                <div className="content-topbar">
                    <button
                        className="hamburger-btn"
                        onClick={toggleMenu}
                    >
                        <span>Menu</span>
                    </button>

                    <div className="topbar-admin">
                        <span className="admin-label">Admin Control</span>
                    </div>
                </div>

                <div className="content-topbar-divider"></div>

                <div className="page-header">
                    <div>
                        <h1>Patients Queue</h1>
                        <p>View and manage all registered patients</p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon-wrap">
                            <Users size={22} />
                        </div>
                        <div className="stat-data">
                            <span className="stat-label">Total Registered</span>
                            <span className="stat-value">{totalCount}</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrap">
                            <Activity size={22} />
                        </div>
                        <div className="stat-data">
                            <span className="stat-label">Cardiology Queue</span>
                            <span className="stat-value">{cardioCount}</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon-wrap">
                            <HeartPulse size={22} />
                        </div>
                        <div className="stat-data">
                            <span className="stat-label">General Medicine</span>
                            <span className="stat-value">{generalCount}</span>
                        </div>
                    </div>
                </div>

                {/* Filter Toolbar */}
                <div className="toolbar">
                    <div className="search-wrap">
                        <Search size={16} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by patient name..."
                            value={search}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="select-wrap">
                        <select
                            value={dept}
                            onChange={function (e) {
                                setDept(e.target.value);
                                setCurrentPage(1);
                            }}
                        >
                            <option value="all">All Departments</option>
                            <option value="General Medicine">General Medicine</option>
                            <option value="Cardiology">Cardiology</option>
                            <option value="Orthopedics">Orthopedics</option>
                            <option value="Dermatology">Dermatology</option>
                            <option value="Pediatrics">Pediatrics</option>
                        </select>
                        <ChevronDown size={15} className="sel-chevron" />
                    </div>
                </div>

                {/* Data Table */}
                <div className="table-card">
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Token</th>
                                    <th>Patient Name</th>
                                    <th>Age</th>
                                    <th>Gender</th>
                                    <th>Mobile</th>
                                    <th>Department</th>
                                    <th>Registered On</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="empty-row">
                                            No patients found.
                                        </td>
                                    </tr>
                                ) : (
                                    currentItems.map(function (p, index) {
                                        return (
                                            <tr key={p.id}>
                                                <td className="td-num">{indexOfFirstItem + index + 1}</td>
                                                <td>
                                                    <span className="token-badge">{p.token}</span>
                                                </td>
                                                <td className="td-name">{p.name}</td>
                                                <td>{p.age}</td>
                                                <td>{p.gender}</td>
                                                <td className="td-mobile">{p.mobile}</td>
                                                <td>{p.department}</td>
                                                <td className="td-date">{formatDate(p.created_at)}</td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="pagination">
                        <span className="pg-info">
                            Showing {filtered.length === 0 ? 0 : indexOfFirstItem + 1} to{" "}
                            {Math.min(indexOfLastItem, filtered.length)} of {filtered.length} entries
                        </span>
                        <div className="pg-controls">
                            <button
                                className="pg-btn"
                                onClick={pagePrev}
                                disabled={currentPage === 1}
                            >
                                <ChevronLeft size={15} />
                            </button>
                            
                            <button className="pg-btn pg-active">
                                {currentPage}
                            </button>

                            <button
                                className="pg-btn"
                                onClick={pageNext}
                                disabled={currentPage === totalPages || totalPages === 0}
                            >
                                <ChevronRight size={15} />
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
