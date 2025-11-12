const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");

function shapeSpeaker(attendeeRows, eventRows = [], speaker = []) {
    try{
      const attendeesByEvent = attendeeRows.reduce((acc, row) => {
        if (!acc[row.event_id]){
          acc[row.event_id] = [];
        } 
        acc[row.event_id].push({ name: row.name, email: row.email });
        return acc;
      }, {});

      const events = eventRows.map(ev => ({
        title: ev.title,
        attendees: attendeesByEvent[ev.id] || []
      }));

      return {
        speaker: { name: speaker.name, email: speaker.email },
        events
      };
    } catch (err) {
        throw new AppError(err.message, StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = shapeSpeaker;