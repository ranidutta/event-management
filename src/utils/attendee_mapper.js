function shapeAttendeeDashboard(rows) {
    try{
        const out = { attendee: { name: '', email: '' }, events: [] };
        const map = new Map();

        for (const r of rows) {
            if (!out.attendee.name) {
            out.attendee = { name: r.attendee_name, email: r.attendee_email };
            }

            const key = `${r.title}|${r.start_date}|${r.end_date}`;
            if (!map.has(key)) {
            map.set(key, {
                title: r.title,
                description: r.description,
                start_date: r.start_date,
                end_date: r.end_date,
                speakers: [],
            });
            }

                if (r.speaker_name && r.speaker_email) {
                const ev = map.get(key);
                if (!ev.speakers.some((s) => s.email === r.speaker_email)) {
                    ev.speakers.push({ name: r.speaker_name, email: r.speaker_email });
                }
                }
            }

            out.events = Array.from(map.values());
            return out;

    } catch (err) {
        throw new AppError(err.message ,StatusCodes.INTERNAL_SERVER_ERROR);
    }

}

module.exports = shapeAttendeeDashboard;