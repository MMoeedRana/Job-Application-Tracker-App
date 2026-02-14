import React, { useState, useEffect } from "react";
import ApplicationCard from "./ApplicationCard";
import LoadingSpinner from "./LoadingSpinner";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import { FaSearch, FaFilter, FaChevronDown } from "react-icons/fa";
import { getApplications, deleteApplication, searchApplications } from "../services/api";
import toast from "react-hot-toast";

const ApplicationList = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalItems: 0 });
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, id: null, name: "", isDeleting: false });

  const statusOptions = ["All", "Applied", "Interview Scheduled", "Technical Test", "Offer Received", "Rejected", "Withdrawn"];

  useEffect(() => { fetchApplications(); }, [pagination.currentPage, statusFilter]);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await getApplications(pagination.currentPage, 10, statusFilter === "All" ? "" : statusFilter);
      setApplications(response.data);
      setPagination(response.pagination);
    } catch (error) { toast.error("Failed to fetch applications"); }
    finally { setLoading(false); }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) { fetchApplications(); return; }
    try {
      setLoading(true);
      const response = await searchApplications(searchTerm);
      setApplications(response.data);
      setPagination({ currentPage: 1, totalPages: 1, totalItems: response.data.length });
    } catch (error) { toast.error("Search failed"); }
    finally { setLoading(false); }
  };

  const confirmDelete = async () => {
    try {
      setDeleteModal(prev => ({ ...prev, isDeleting: true }));
      await deleteApplication(deleteModal.id);
      toast.success("Application deleted successfully");
      setDeleteModal({ isOpen: false, id: null, name: "", isDeleting: false });
      fetchApplications();
    } catch (error) {
      toast.error("Failed to delete application");
      setDeleteModal(prev => ({ ...prev, isDeleting: false }));
    }
  };

  // Styles Objects
  const controlsContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '2.5rem',
    flexWrap: 'wrap'
  };

  const searchBoxStyle = {
    position: 'relative',
    flex: isSearchFocused ? '2' : '1.5',
    transition: 'all 0.4s ease',
    display: 'flex',
    alignItems: 'center',
    background: 'white',
    borderRadius: '12px',
    padding: '4px 8px',
    boxShadow: isSearchFocused ? '0 10px 25px rgba(102, 126, 234, 0.15)' : '0 4px 12px rgba(0,0,0,0.05)',
    border: isSearchFocused ? '2px solid #667eea' : '2px solid transparent'
  };

  const selectWrapperStyle = {
    position: 'relative',
    flex: '1',
    minWidth: '200px',
    display: 'flex',
    alignItems: 'center',
    background: 'white',
    borderRadius: '12px',
    padding: '10px 15px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    border: '2px solid transparent',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      
      {/* Search and Filter Section */}
      <div style={controlsContainerStyle}>
        
        {/* Modern Search Bar */}
        <div style={searchBoxStyle}>
          <FaSearch style={{ marginLeft: '12px', color: isSearchFocused ? '#667eea' : '#94a3b8' }} />
          <input
            type="text"
            placeholder="Search by position or company..."
            value={searchTerm}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            style={{
              width: '100%',
              padding: '12px',
              border: 'none',
              outline: 'none',
              fontSize: '1rem',
              color: '#334155',
              background: 'transparent'
            }}
          />
          <button 
            onClick={handleSearch}
            style={{
              background: '#667eea',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.3s'
            }}
          >
            Search
          </button>
        </div>

        {/* Professional Dropdown */}
        <div style={selectWrapperStyle} className="filter-group">
          <FaFilter style={{ color: '#667eea', marginRight: '10px' }} size={14} />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPagination((prev) => ({ ...prev, currentPage: 1 }));
            }}
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontSize: '0.95rem',
              fontWeight: '600',
              color: '#475569',
              cursor: 'pointer',
              appearance: 'none'
            }}
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>{option === "All" ? "All Statuses" : option}</option>
            ))}
          </select>
          <FaChevronDown style={{ marginLeft: '10px', color: '#94a3b8' }} size={12} />
        </div>
      </div>

      {/* Results Count */}
      <div style={{
        marginBottom: '25px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(10px)',
        padding: '10px 18px',
        borderRadius: '12px',
        boxShadow: '0 6px 20px rgba(0,0,0,0.1)'
      }}>
        <span style={{
          height: 8,
          width: 8,
          background: '#10b981',
          borderRadius: '50%'
        }} />
        <span style={{ fontWeight: 600, color: '#1e293b' }}>
          Showing <span style={{ color: '#667eea' }}>{pagination.totalItems}</span> applications
        </span>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          {applications.length === 0 ? (
            <div className="card" style={{ padding: "5rem", textAlign: "center", borderRadius: '20px', background: '#f8fafc' }}>
              <img src="https://illustrations.popsy.co" alt="empty" style={{ width: '150px', marginBottom: '20px' }} />
              <h3 style={{ color: '#64748b' }}>No applications found</h3>
              <p style={{ color: '#94a3b8' }}>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "2rem" }}>
              {applications.map((app) => (
                <ApplicationCard key={app.id} application={app} onDelete={() => setDeleteModal({ isOpen: true, id: app.id, name: app.position, isDeleting: false })} />
              ))}
            </div>
          )}

          {/* Pagination UI */}
          {pagination.totalPages > 1 && (
            <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center' }}>
              <div style={{ display: 'flex', gap: '8px', background: 'white', padding: '8px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <button 
                  disabled={pagination.currentPage === 1}
                  onClick={() => setPagination(p => ({ ...p, currentPage: p.currentPage - 1 }))}
                  style={paginationBtnStyle}
                >Previous</button>
                
                {[...Array(pagination.totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setPagination(p => ({ ...p, currentPage: i + 1 }))}
                    style={{
                      ...paginationBtnStyle,
                      background: pagination.currentPage === i + 1 ? '#667eea' : 'transparent',
                      color: pagination.currentPage === i + 1 ? 'white' : '#64748b',
                    }}
                  >{i + 1}</button>
                ))}

                <button 
                  disabled={pagination.currentPage === pagination.totalPages}
                  onClick={() => setPagination(p => ({ ...p, currentPage: p.currentPage + 1 }))}
                  style={paginationBtnStyle}
                >Next</button>
              </div>
            </div>
          )}
        </>
      )}

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        itemName={deleteModal.name}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModal({ isOpen: false, id: null, name: "", isDeleting: false })}
        isLoading={deleteModal.isDeleting}
      />
    </div>
  );
};

const paginationBtnStyle = {
  border: 'none',
  padding: '8px 16px',
  borderRadius: '10px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
};

export default ApplicationList;
