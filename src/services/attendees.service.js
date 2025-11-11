// import { sequelize } from '../db/index.js';
const db = require("../config/db");
const shapeAttendeeDashboard = require("../utils/attendee_mapper");
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");


async function getAttendeeDashboardSQL(attendeeId) {

    try {
        const [attendeeRows] = await db.query(`SELECT id, name, email FROM attendees WHERE id = ?`,[attendeeId]);

        if (!attendeeRows.length) throw new AppError("Attendee not found in database", StatusCodes.NOT_FOUND);

        const attendee = attendeeRows[0];

        const [eventRows] = await db.query(
            `
            SELECT e.id, e.title, e.description, e.start_date, e.end_date
            FROM registrations r
            JOIN events e ON e.id = r.event_id
            WHERE r.attendee_id = ?
            ORDER BY e.start_date ASC
            `,
            [attendeeId]
        );

        if (!eventRows.length) return { attendee, events: [] };

        const eventIds = eventRows.map(e => e.id);
        const [speakerRows] = await db.query(
            `
            SELECT es.event_id, s.name, s.email
            FROM event_speakers es
            JOIN speakers s ON s.id = es.speaker_id
            WHERE es.event_id IN (${eventIds.map(() => '?').join(',')})
            ORDER BY s.name ASC
            `,
            eventIds
        );
        return shapeAttendeeDashboard(attendee, eventRows, speakerRows);

    } catch(err) {
        throw new AppError(err.message, StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

module.exports = getAttendeeDashboardSQL;

