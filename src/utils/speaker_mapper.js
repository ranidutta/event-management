
function mapEventsWithAttendees(events, attendeesByEvent) {
    
  return events.map(ev => ({
    title: ev.title,
    start_date: ev.start_date,
    attendees: attendeesByEvent[ev.id] || []
  }));
}

function shapeSpeakerAttendeesResponse({ speaker, events, attendeesByEvent, page, limit, count }) {
  const shapedEvents = mapEventsWithAttendees(events, attendeesByEvent);
  return {
    status: 1,
    data: {
      speaker: { name: speaker.name, email: speaker.email },
      events: shapedEvents
    },
    pagination: {
      page,
      limit,
      total_events: count,
      total_pages: limit ? Math.ceil(count / limit) : 1
    }
  };
}


module.exports = shapeSpeakerAttendeesResponse;