const shapeAttendeeDashboard = require("../utils/attendee_mapper");
const Attendee = require('../models/Attendee.js');
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");
const EventSpeaker = require('../models/EventSpeakers.js');
const Registration = require('../models/Registration.js');

async function getAttendeeDashboardSQL(attendeeId) {

    try {
        const attendeeRows = await Attendee.findById(attendeeId);
        if (!attendeeRows.length) throw new AppError("Attendee not found in database", StatusCodes.NOT_FOUND);

        const attendee = attendeeRows[0];
        const eventRows = await Registration.geteventRows(attendeeId);
           
        if (!eventRows.length) return { attendee, events: [] };

        const eventIds = eventRows.map(e => e.id);
        const speakerRows = await EventSpeaker.getspeakerRows(eventIds);

        return shapeAttendeeDashboard(attendee, eventRows, speakerRows);

    } catch(err) {
        throw new AppError(err.message, StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = getAttendeeDashboardSQL;

