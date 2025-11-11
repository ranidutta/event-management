USE event_mgmt;

INSERT INTO attendees (name, email) VALUES
('Rohit Sharma', 'rohit@example.com'),
('Anjali Mehta', 'anjali@example.com'),
('Kiran Das', 'kiran@example.com');

INSERT INTO speakers (name, email) VALUES
('Dr. Neha Verma', 'neha.verma@example.com'),
('Amit Khanna', 'amit.k@example.com');

INSERT INTO events (title, description, start_date, end_date) VALUES
('Tech Innovation 2025', 'A deep dive into modern tech trends', '2025-11-20', '2025-11-22'),
('Cloud Futures', 'Next-gen cloud architectures', '2025-12-01', '2025-12-02');

-- event_speakers
-- Tech Innovation 2025 -> Neha + Amit
INSERT INTO event_speakers (event_id, speaker_id)
SELECT e.id, s.id FROM events e, speakers s
WHERE e.title='Tech Innovation 2025' AND s.email IN ('neha.verma@example.com','amit.k@example.com');

-- Cloud Futures -> Amit
INSERT INTO event_speakers (event_id, speaker_id)
SELECT e.id, s.id FROM events e, speakers s
WHERE e.title='Cloud Futures' AND s.email='amit.k@example.com';

-- registrations
-- Rohit -> Tech Innovation 2025
INSERT INTO registrations (attendee_id, event_id)
SELECT a.id, e.id FROM attendees a, events e
WHERE a.email='rohit@example.com' AND e.title='Tech Innovation 2025';

-- Rohit -> Cloud Futures
INSERT INTO registrations (attendee_id, event_id)
SELECT a.id, e.id FROM attendees a, events e
WHERE a.email='rohit@example.com' AND e.title='Cloud Futures';

-- Anjali -> Tech Innovation 2025
INSERT INTO registrations (attendee_id, event_id)
SELECT a.id, e.id FROM attendees a, events e
WHERE a.email='anjali@example.com' AND e.title='Tech Innovation 2025';
