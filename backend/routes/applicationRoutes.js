const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const applicationController = require('../controllers/applicationController');

// Validation rules - Fixed to allow null/empty values
const applicationValidationRules = [
    body('company_name').notEmpty().withMessage('Company name is required').trim().escape(),
    body('position').notEmpty().withMessage('Position is required').trim().escape(),
    body('application_date').isDate().withMessage('Valid application date is required'),
    // Fix: Allow empty/optional fields
    body('contact_email').optional({ nullable: true, checkFalsy: true }).isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('application_link').optional({ nullable: true, checkFalsy: true }).isURL().withMessage('Valid URL is required'),
    body('salary_range').optional({ nullable: true }).trim().escape(),
    body('contact_person').optional({ nullable: true }).trim().escape(),
    body('contact_phone').optional({ nullable: true }).trim().escape(),
    body('job_portal').optional({ nullable: true }).trim().escape(),
    body('job_description').optional({ nullable: true }).trim().escape(),
    body('notes').optional({ nullable: true }).trim().escape(),
    body('status').optional().isIn(['Applied', 'Interview Scheduled', 'Technical Test', 'Offer Received', 'Rejected', 'Withdrawn'])
];

router.get('/applications', applicationController.getAllApplications);
router.get('/applications/statistics', applicationController.getStatistics);
router.get('/applications/search', applicationController.searchApplications);
router.get('/applications/:id', applicationController.getApplicationById);
router.post('/applications', applicationValidationRules, applicationController.createApplication);
router.put('/applications/:id', applicationValidationRules, applicationController.updateApplication);
router.delete('/applications/:id', applicationController.deleteApplication);

module.exports = router;