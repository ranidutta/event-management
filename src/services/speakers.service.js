
const Speaker = require('../models/Speaker.js');
const db = require('../config/knexfile.js'); // ensure this exports a KNEX INSTANCE
const getPagination = require('../utils/pagination.js'); // <- matches your module.exports
const shapeSpeakerAttendeesResponse = require('../utils/speaker_mapper.js');
const { StatusCodes } = require("http-status-codes");
const {AppError} = require("../middlewares/appError");

async function getSpeakerAttendees (speakerId, query) {
  try {
        // 1) Validate & load speaker
      const speaker = await Speaker.findById(speakerId);
      if (!speaker) throw new AppError("Speaker not found in database.", StatusCodes.NOT_FOUND);

      // 2) Pagination setup
      const { limit, offset, page } = getPagination(query);

      // 3) Base (unselected) query for reuse
      const base = db('events as e')
        .join('event_speakers as es', 'es.event_id', 'e.id')
        .where('es.speaker_id', speaker.id);

      // 3a) COUNT query — IMPORTANT: clear selects & order, then count distinct
      const countRow = await base
        .clone()
        .clearSelect()
        .clearOrder()
        .countDistinct({ count: 'e.id' })
        .first();

      const count = parseInt(countRow?.count ?? 0, 10) || 0;

      // 3b) PAGE query — select only what you need; use DISTINCT to avoid dupes
      const events = await base
        .clone()
        .distinct('e.id')
        .select('e.id', 'e.title', 'e.start_date')
        .orderBy('e.start_date', 'asc')
        .limit(limit)
        .offset(offset);

      // 4) Attach attendees for each event
      const eventIds = events.map(ev => ev.id);
      let attendeesByEvent = {};
      if (eventIds.length) {
        const attendees = await db('registrations as r')
          .join('attendees as a', 'a.id', 'r.attendee_id')
          .whereIn('r.event_id', eventIds)
          .select('r.event_id', 'a.name', 'a.email');

        attendeesByEvent = attendees.reduce((acc, row) => {
          (acc[row.event_id] ||= []).push({ name: row.name, email: row.email });
          return acc;
        }, {});
      }

    return shapeSpeakerAttendeesResponse({
        speaker,
        events,
        attendeesByEvent,
        page,
        limit,
        count
      });

  } catch(err) {
    throw new AppError(err.message ,StatusCodes.INTERNAL_SERVER_ERROR);
  }
  
};

module.exports = getSpeakerAttendees;
