
const db = require('../config/knexfile');

const TABLE = 'event_speakers';

const EventSpeaker = {
  async getspeakerRows(eventIds) {
    return db('event_speakers as es')
        .join('speakers as s', 's.id', 'es.speaker_id')
        .whereIn('es.event_id', eventIds)
        .orderBy('s.name', 'asc')
        .select('es.event_id', 's.name', 's.email')
  },

  async geteventRows(speakerId, limit, offset) {
    return db('event_speakers as es')
        .join('events as e', 'e.id', 'es.event_id')
        .where('es.speaker_id', speakerId)
        .orderBy('e.start_date', 'asc')
        .limit(limit)
        .offset(offset)
        .select('e.id', 'e.title');
  }
};


module.exports = EventSpeaker;
