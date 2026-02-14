const db = require('../config/database');

class ApplicationModel {
    // Get all applications with pagination
    static async getAllApplications(page = 1, limit = 10, status = null) {
        const offset = (page - 1) * limit;
        let query = 'SELECT * FROM Job_Application';
        let countQuery = 'SELECT COUNT(*) as total FROM Job_Application';
        const params = [];
        const countParams = [];

        if (status) {
            query += ' WHERE status = ?';
            countQuery += ' WHERE status = ?';
            params.push(status);
            countParams.push(status);
        }

        query += ' ORDER BY application_date DESC, created_at DESC LIMIT ? OFFSET ?';
        params.push(limit, offset);

        const [rows] = await db.execute(query, params);
        const [totalRows] = await db.execute(countQuery, countParams);
        
        return {
            applications: rows,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(totalRows[0].total / limit),
                totalItems: totalRows[0].total,
                itemsPerPage: limit
            }
        };
    }

    // Get single application by ID
    static async getApplicationById(id) {
        const [rows] = await db.execute(
            'SELECT * FROM Job_Application WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // Create new application
    static async createApplication(applicationData) {
        const {
            company_name,
            position,
            job_description,
            application_date,
            status,
            salary_range,
            contact_person,
            contact_email,
            contact_phone,
            job_portal,
            application_link,
            notes
        } = applicationData;

        const [result] = await db.execute(
            `INSERT INTO Job_Application (
                company_name, position, job_description, application_date,
                status, salary_range, contact_person, contact_email,
                contact_phone, job_portal, application_link, notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                company_name,
                position,
                job_description || null,
                application_date,
                status || 'Applied',
                salary_range || null,
                contact_person || null,
                contact_email || null,
                contact_phone || null,
                job_portal || null,
                application_link || null,
                notes || null
            ]
        );

        return result.insertId;
    }

    // Update application
    static async updateApplication(id, applicationData) {
        const {
            company_name,
            position,
            job_description,
            application_date,
            status,
            salary_range,
            contact_person,
            contact_email,
            contact_phone,
            job_portal,
            application_link,
            notes
        } = applicationData;

        const [result] = await db.execute(
            `UPDATE Job_Application SET
                company_name = ?, position = ?, job_description = ?,
                application_date = ?, status = ?, salary_range = ?,
                contact_person = ?, contact_email = ?, contact_phone = ?,
                job_portal = ?, application_link = ?, notes = ?
            WHERE id = ?`,
            [
                company_name,
                position,
                job_description || null,
                application_date,
                status || 'Applied',
                salary_range || null,
                contact_person || null,
                contact_email || null,
                contact_phone || null,
                job_portal || null,
                application_link || null,
                notes || null,
                id
            ]
        );

        return result.affectedRows > 0;
    }

    // Delete application
    static async deleteApplication(id) {
        const [result] = await db.execute(
            'DELETE FROM Job_Application WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }

    // Get statistics
    static async getStatistics() {
        const [total] = await db.execute('SELECT COUNT(*) as count FROM Job_Application');
        
        const [statusCounts] = await db.execute(`
            SELECT status, COUNT(*) as count 
            FROM Job_Application 
            GROUP BY status
        `);
        
        const [recentApplications] = await db.execute(`
            SELECT * FROM Job_Application 
            ORDER BY application_date DESC 
            LIMIT 5
        `);

        return {
            totalApplications: total[0].count,
            statusBreakdown: statusCounts,
            recentApplications
        };
    }

    // Search applications
    static async searchApplications(searchTerm) {
        const [rows] = await db.execute(
            `SELECT * FROM Job_Application 
            WHERE company_name LIKE ? 
            OR position LIKE ? 
            OR job_description LIKE ?
            OR notes LIKE ?
            ORDER BY application_date DESC`,
            [`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`]
        );
        return rows;
    }
}

module.exports = ApplicationModel;