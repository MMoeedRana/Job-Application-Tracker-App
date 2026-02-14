import React from 'react';

const StatusBadge = ({ status }) => {
    const getStatusClass = (status) => {
        const map = {
            'Applied': 'status-applied',
            'Interview Scheduled': 'status-interview',
            'Technical Test': 'status-test',
            'Offer Received': 'status-offer',
            'Rejected': 'status-rejected',
            'Withdrawn': 'status-withdrawn'
        };
        return map[status] || '';
    };

    const getStatusIcon = (status) => {
        const map = {
            'Applied': '📝',
            'Interview Scheduled': '🤝',
            'Technical Test': '💻',
            'Offer Received': '🎉',
            'Rejected': '❌',
            'Withdrawn': '🚫'
        };
        return map[status] || '📌';
    };

    return (
        <span className={`status-badge ${getStatusClass(status)}`}>
            <span style={{ marginRight: '0.25rem' }}>{getStatusIcon(status)}</span>
            {status}
        </span>
    );
};

export default StatusBadge;