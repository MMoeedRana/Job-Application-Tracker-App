const ApplicationModel = require('../models/applicationModel');
const { validationResult } = require('express-validator');

// Get all applications
const getAllApplications = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const status = req.query.status || null;

        const result = await ApplicationModel.getAllApplications(page, limit, status);
        
        res.status(200).json({
            success: true,
            data: result.applications,
            pagination: result.pagination
        });
    } catch (error) {
        console.error('Error in getAllApplications:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching applications',
            error: error.message
        });
    }
};

// Get single application
const getApplicationById = async (req, res) => {
    try {
        const id = req.params.id;
        const application = await ApplicationModel.getApplicationById(id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        res.status(200).json({
            success: true,
            data: application
        });
    } catch (error) {
        console.error('Error in getApplicationById:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching application',
            error: error.message
        });
    }
};

// Create new application
const createApplication = async (req, res) => {
    try {
        // Check validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const id = await ApplicationModel.createApplication(req.body);
        const newApplication = await ApplicationModel.getApplicationById(id);

        res.status(201).json({
            success: true,
            message: 'Application created successfully',
            data: newApplication
        });
    } catch (error) {
        console.error('Error in createApplication:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating application',
            error: error.message
        });
    }
};

// Update application
const updateApplication = async (req, res) => {
    try {
        // Check validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const id = req.params.id;
        const updated = await ApplicationModel.updateApplication(id, req.body);

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        const updatedApplication = await ApplicationModel.getApplicationById(id);

        res.status(200).json({
            success: true,
            message: 'Application updated successfully',
            data: updatedApplication
        });
    } catch (error) {
        console.error('Error in updateApplication:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating application',
            error: error.message
        });
    }
};

// Delete application
const deleteApplication = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await ApplicationModel.deleteApplication(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Application deleted successfully'
        });
    } catch (error) {
        console.error('Error in deleteApplication:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting application',
            error: error.message
        });
    }
};

// Get statistics
const getStatistics = async (req, res) => {
    try {
        const statistics = await ApplicationModel.getStatistics();
        res.status(200).json({
            success: true,
            data: statistics
        });
    } catch (error) {
        console.error('Error in getStatistics:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching statistics',
            error: error.message
        });
    }
};

// Search applications
const searchApplications = async (req, res) => {
    try {
        const searchTerm = req.query.q;
        if (!searchTerm) {
            return res.status(400).json({
                success: false,
                message: 'Search term is required'
            });
        }

        const results = await ApplicationModel.searchApplications(searchTerm);
        res.status(200).json({
            success: true,
            data: results
        });
    } catch (error) {
        console.error('Error in searchApplications:', error);
        res.status(500).json({
            success: false,
            message: 'Error searching applications',
            error: error.message
        });
    }
};

module.exports = {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication,
    getStatistics,
    searchApplications
};