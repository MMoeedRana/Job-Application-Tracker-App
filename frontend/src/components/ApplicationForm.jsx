import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaSave, FaTimes } from 'react-icons/fa';
import { createApplication, updateApplication, getApplicationById } from '../services/api';
import toast from 'react-hot-toast';
import LoadingSpinner from './LoadingSpinner';

const ApplicationForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        company_name: '',
        position: '',
        job_description: '',
        application_date: new Date().toISOString().split('T')[0],
        status: 'Applied',
        salary_range: '',
        contact_person: '',
        contact_email: '',
        contact_phone: '',
        job_portal: '',
        application_link: '',
        notes: ''
    });

    const [errors, setErrors] = useState({});

    useEffect(() => { if (id) fetchApplication(); }, [id]);

    const fetchApplication = async () => {
        try {
            setLoading(true);
            const response = await getApplicationById(id);
            setFormData(response.data);
        } catch {
            toast.error('Failed to fetch application');
            navigate('/applications');
        } finally { setLoading(false); }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.company_name?.trim()) newErrors.company_name = 'Company name required';
        if (!formData.position?.trim()) newErrors.position = 'Position required';
        if (!formData.application_date) newErrors.application_date = 'Date required';

        if (formData.contact_email && !/\S+@\S+\.\S+/.test(formData.contact_email))
            newErrors.contact_email = 'Invalid email';

        if (formData.application_link && !/^https?:\/\/.+/.test(formData.application_link))
            newErrors.application_link = 'Invalid URL';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error('Please fix errors');
            return;
        }

        try {
            setLoading(true);

            const cleanData = Object.fromEntries(
                Object.entries(formData).map(([k, v]) => [k, v || null])
            );

            if (id) {
                await updateApplication(id, cleanData);
                toast.success('Application updated successfully');
            } else {
                await createApplication(cleanData);
                toast.success('Application created successfully');
            }

            navigate('/applications');
        } catch {
            toast.error(`Failed to ${id ? 'update' : 'create'} application`);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="form-container">
            <div className="form-header">
                <h1>{id ? 'Edit Application' : 'Add New Application'}</h1>
            </div>

            <form onSubmit={handleSubmit} className="form-body">
                <div className="form-grid">

                    {/* Company */}
                    <div className="form-group">
                        <label className="form-label required">Company</label>
                        <input
                            type="text"
                            name="company_name"
                            placeholder="e.g. Google, Systems Ltd, Arbisoft"
                            className={`form-input ${errors.company_name ? 'error' : ''}`}
                            value={formData.company_name || ''}
                            onChange={handleChange}
                        />
                        {errors.company_name && <div className="error-message">{errors.company_name}</div>}
                    </div>

                    {/* Position */}
                    <div className="form-group">
                        <label className="form-label required">Position</label>
                        <input
                            type="text"
                            name="position"
                            placeholder="e.g. Frontend Developer, Django Intern"
                            className={`form-input ${errors.position ? 'error' : ''}`}
                            value={formData.position || ''}
                            onChange={handleChange}
                        />
                        {errors.position && <div className="error-message">{errors.position}</div>}
                    </div>

                    {/* Date */}
                    <div className="form-group">
                        <label className="form-label required">Application Date</label>
                        <input
                            type="date"
                            name="application_date"
                            className={`form-input ${errors.application_date ? 'error' : ''}`}
                            value={formData.application_date || ''}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Status */}
                    <div className="form-group">
                        <label className="form-label">Status</label>
                        <select name="status" className="form-select" value={formData.status} onChange={handleChange}>
                            <option>Applied</option>
                            <option>Interview Scheduled</option>
                            <option>Technical Test</option>
                            <option>Offer Received</option>
                            <option>Rejected</option>
                            <option>Withdrawn</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="form-group full-width">
                        <label className="form-label">Job Description</label>
                        <textarea
                            name="job_description"
                            placeholder="Paste job description or key responsibilities..."
                            className="form-textarea"
                            rows="3"
                            value={formData.job_description || ''}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Salary */}
                    <div className="form-group">
                        <label className="form-label">Salary Range</label>
                        <input
                            type="text"
                            name="salary_range"
                            placeholder="$80k - $120k or 150k PKR/month"
                            className="form-input"
                            value={formData.salary_range || ''}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Portal */}
                    <div className="form-group">
                        <label className="form-label">Job Portal</label>
                        <input
                            type="text"
                            name="job_portal"
                            placeholder="LinkedIn, Indeed, Rozee.pk"
                            className="form-input"
                            value={formData.job_portal || ''}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Link */}
                    <div className="form-group">
                        <label className="form-label">Application Link</label>
                        <input
                            type="url"
                            name="application_link"
                            placeholder="https://company.com/job-post"
                            className={`form-input ${errors.application_link ? 'error' : ''}`}
                            value={formData.application_link || ''}
                            onChange={handleChange}
                        />
                        {errors.application_link && <div className="error-message">{errors.application_link}</div>}
                    </div>

                    {/* Contact */}
                    <div className="form-group">
                        <label className="form-label">Contact Person</label>
                        <input
                            type="text"
                            name="contact_person"
                            placeholder="HR name (optional)"
                            className="form-input"
                            value={formData.contact_person || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Contact Email</label>
                        <input
                            type="email"
                            name="contact_email"
                            placeholder="hr@company.com"
                            className={`form-input ${errors.contact_email ? 'error' : ''}`}
                            value={formData.contact_email || ''}
                            onChange={handleChange}
                        />
                        {errors.contact_email && <div className="error-message">{errors.contact_email}</div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Contact Phone</label>
                        <input
                            type="tel"
                            name="contact_phone"
                            placeholder="+92 300 1234567"
                            className="form-input"
                            value={formData.contact_phone || ''}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Notes */}
                    <div className="form-group full-width">
                        <label className="form-label">Notes</label>
                        <textarea
                            name="notes"
                            placeholder="Interview feedback, reminders, follow-ups..."
                            className="form-textarea"
                            rows="2"
                            value={formData.notes || ''}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>

                    {/* Cancel - RED */}
                    <button
                        type="button"
                        onClick={() => navigate('/applications')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '10px 18px',
                            borderRadius: 8,
                            border: 'none',
                            background: '#ef4444',
                            color: 'white',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                    >
                        <FaTimes /> Cancel
                    </button>

                    {/* Save */}
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '10px 18px',
                            borderRadius: 8,
                            border: 'none',
                            background: '#3b82f6',
                            color: 'white',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                    >
                        <FaSave /> {id ? 'Update' : 'Save'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ApplicationForm;
