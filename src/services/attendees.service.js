// import { sequelize } from '../db/index.js';
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db1 = require("../config/knexfile");
const shapeAttendeeDashboard = require("../utils/attendee_mapper");
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");


async function getAttendeeDashboardSQL(attendeeId) {
    try {
        const [rows] = await db.query(
            `
            SELECT a.name AS attendee_name, a.email AS attendee_email,
                e.title, e.description, e.start_date, e.end_date,
                s.name AS speaker_name, s.email AS speaker_email
            FROM attendees a
            JOIN registrations r ON r.attendee_id = a.id
            JOIN events e ON e.id = r.event_id
            LEFT JOIN event_speakers es ON es.event_id = e.id
            LEFT JOIN speakers s ON s.id = es.speaker_id
            WHERE a.id = ?
            ORDER BY e.start_date ASC, s.name ASC
            `,
            [attendeeId]
        );

        if (!rows.length) {
            const [attRows] = await db.query(
            `SELECT id, name, email FROM attendees WHERE id = ?`,
            [attendeeId]
            );
            if (!attRows.length) {
                throw new AppError("Attendee not found", StatusCodes.NOT_FOUND);
               
            }
            return {
            attendee: { name: attRows[0].name, email: attRows[0].email },
            events: [],
            };
        }

        return shapeAttendeeDashboard(rows);

    } catch(err) {
        //if (err instanceof AppError) throw err;
        throw new AppError(err.message ,StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = getAttendeeDashboardSQL;

