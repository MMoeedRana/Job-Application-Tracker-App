import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaCheckCircle, FaCalendarCheck, FaChartLine, FaPlus, FaArrowRight } from 'react-icons/fa';
import { getStatistics } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';

const HomePage = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => { fetchStatistics(); }, []);

    const fetchStatistics = async () => {
        try {
            setLoading(true);
            const response = await getStatistics();
            setStats(response.data);
        } catch (error) {
            console.error('Error:', error);
        } finally { setLoading(false); }
    };

    // Button Style Logic
    const btnStyle = {
        background: isHovered ? '#f8fafc' : 'white',
        color: '#667eea',
        padding: '0.8rem 2.5rem',
        textDecoration: 'none',
        borderRadius: '50px',
        fontWeight: '700',
        fontSize: '1.1rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        border: 'none',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        transform: isHovered ? 'translateY(-5px) scale(1.05)' : 'translateY(0)',
        boxShadow: isHovered ? '0 15px 30px rgba(0,0,0,0.2)' : '0 4px 15px rgba(0,0,0,0.1)',
        cursor: 'pointer'
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="fade-in" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header Banner */}
            <div style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                borderRadius: '1.5rem', 
                padding: '4rem 2rem', 
                marginBottom: '3rem', 
                color: 'white', 
                textAlign: 'center', 
                boxShadow: '0 20px 40px rgba(102, 126, 234, 0.25)' 
            }}>
                <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: '800', letterSpacing: '-1px' }}>Job Application Tracker</h1>
                <p style={{ fontSize: '1.3rem', opacity: 0.9, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                    Master your career journey. Keep track of all your job applications in one elegant place.
                </p>
                <Link 
                    to="/add" 
                    style={btnStyle}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <FaPlus size={16} /> Add New Application
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid" style={{ marginBottom: '3rem' }}>
                <div className="stat-card"><FaBriefcase size={24} color="#3b82f6" /><div className="stat-title">Total</div><div className="stat-value">{stats?.totalApplications || 0}</div></div>
                <div className="stat-card"><FaCheckCircle size={24} color="#10b981" /><div className="stat-title">Active</div><div className="stat-value">{stats?.statusBreakdown?.filter(s => !['Rejected', 'Withdrawn'].includes(s.status)).reduce((acc, curr) => acc + curr.count, 0) || 0}</div></div>
                <div className="stat-card"><FaCalendarCheck size={24} color="#f59e0b" /><div className="stat-title">Interviews</div><div className="stat-value">{stats?.statusBreakdown?.find(s => s.status === 'Interview Scheduled')?.count || 0}</div></div>
                <div className="stat-card"><FaChartLine size={24} color="#8b5cf6" /><div className="stat-title">Success Rate</div><div className="stat-value">{stats?.totalApplications > 0 ? Math.round((stats.statusBreakdown.find(s => s.status === 'Offer Received')?.count || 0) / stats.totalApplications * 100) : 0}%</div></div>
            </div>

            {/* Content Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', alignItems: 'start' }}>
                
                {/* Left Side: Status Breakdown */}
                <div className="card" style={{ padding: '1.5rem' }}>
                    <div className="card-header" style={{ marginBottom: '1.5rem' }}><h2>Status Breakdown</h2></div>
                    <div className="card-body">
                        {stats?.statusBreakdown?.map(item => (
                            <div key={item.status} style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                                    <StatusBadge status={item.status} />
                                    <span style={{ fontWeight: '700', color: '#475569' }}>{item.count}</span>
                                </div>
                                <div style={{ width: '100%', height: '10px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden' }}>
                                    <div style={{ 
                                        width: `${(item.count / stats.totalApplications) * 100}%`, 
                                        height: '100%', 
                                        background: item.status === 'Applied' ? '#3b82f6' : item.status === 'Interview Scheduled' ? '#f59e0b' : item.status === 'Offer Received' ? '#10b981' : '#ef4444', 
                                        transition: 'width 1.5s ease-in-out' 
                                    }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Recent Applications (Scrollable Card) */}
                <div className="card" style={{ height: '550px', display: 'flex', flexDirection: 'column' }}>
                    <style>
                        {`
                            .custom-scroll::-webkit-scrollbar { width: 6px; }
                            .custom-scroll::-webkit-scrollbar-track { background: transparent; }
                            .custom-scroll::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
                            .custom-scroll::-webkit-scrollbar-thumb:hover { background: #667eea; }
                        `}
                    </style>
                    <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid #f1f5f9' }}>
                        <h2 style={{ margin: 0 }}>Recent</h2>
                        <Link to="/applications" style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            View All <FaArrowRight size={12} />
                        </Link>
                    </div>
                    <div className="card-body custom-scroll" style={{ overflowY: 'auto', flex: 1, padding: '0 1.5rem' }}>
                        {stats?.recentApplications?.map(app => (
                            <div key={app.id} style={{ padding: '1.2rem 0', borderBottom: '1px solid #f8fafc' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div style={{ maxWidth: '70%' }}>
                                        <h3 style={{ fontSize: '1rem', margin: '0 0 4px 0', color: '#1e293b' }}>{app.position}</h3>
                                        <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>{app.company_name}</p>
                                    </div>
                                    <StatusBadge status={app.status} />
                                </div>
                                <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '8px' }}>
                                    {format(new Date(app.application_date), 'MMM dd, yyyy')}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default HomePage;
