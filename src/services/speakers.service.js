
const Speaker = require('../models/Speaker.js');
const getPagination = require('../utils/pagination.js');
const shapeSpeaker = require('../utils/speaker_mapper.js');
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");
const EventSpeaker = require('../models/EventSpeakers.js');
const Registration = require('../models/Registration.js');

async function getSpeakerAttendees (speakerId, query) {
  try {
      const speaker = await Speaker.findById(speakerId);
      if (!speaker) throw new AppError("Speaker not found in database.", StatusCodes.NOT_FOUND);

      //Pagination
      const { limit, offset, page } = getPagination(query);

      const eventRows = await EventSpeaker.geteventRows(speakerId, limit, offset);

      //if there is no event for this speaker
      if (eventRows.length === 0) {
        return {
          speaker: { name: speaker.name, email: speaker.email },
          events: []
        };
      }

      // array of event ids for this speaker
      const eventIds = eventRows.map(r => r.id);

      // fetch attendees for those events
      const attendeeRows = await Registration.getattendeeRows(eventIds);

      return shapeSpeaker(attendeeRows, eventRows, speaker);

  } catch(err) {
    throw new AppError(err.message, StatusCodes.INTERNAL_SERVER_ERROR);
  }
  
};

module.exports = getSpeakerAttendees;
