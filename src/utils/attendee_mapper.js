const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");

function shapeAttendeeDashboard(attendee, eventRows = [], speakerRows = []) {
    try{
        const speakersByEvent = speakerRows.reduce((acc, row) => {
            if (!acc[row.event_id]) {
                acc[row.event_id] = [];
            }
            acc[row.event_id].push({
                name: row.name,
                email: row.email
            });
            return acc;
        }, {});

        const events = eventRows.map(e => ({
            title: e.title,
            description: e.description,
            start_date: e.start_date,
            end_date: e.end_date,
            speakers: speakersByEvent[e.id]
        }));
        return { attendee: { name: attendee.name, email: attendee.email}, events };
    } catch (err) {
        throw new AppError(err.message, StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = shapeAttendeeDashboard;