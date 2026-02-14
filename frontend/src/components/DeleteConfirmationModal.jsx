import React from "react";
import { FaTrash, FaTimes } from "react-icons/fa";

const DeleteConfirmationModal = ({
  isOpen,
  onConfirm,
  onCancel,
  itemName,
  isLoading,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content delete-modal">
        <div className="modal-header delete-header">
          <div className="modal-icon-wrapper delete-icon">
            <FaTrash size={24} />
          </div>
          <button className="modal-close" onClick={onCancel}>
            <FaTimes size={20} />
          </button>
        </div>

        <div className="modal-body">
          <h2>Delete Application?</h2>
          <p className="delete-message">
            Are you sure you want to delete the application for{" "}
            <strong>{itemName}</strong>?
          </p>
          <p className="delete-warning">
            This action cannot be undone. This will permanently remove this
            application from your records.
          </p>
        </div>

        <div className="modal-footer">
          <button
            className="btn btn-outline"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete Application"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
