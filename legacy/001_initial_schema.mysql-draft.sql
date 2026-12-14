-- Volunteering schema for VolunteerConnect

CREATE TABLE volunteers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(15),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    event_date TIMESTAMP NOT NULL,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE identity_verifications (
    id SERIAL PRIMARY KEY,
    volunteer_id INT REFERENCES volunteers(id) ON DELETE CASCADE,
    verified BOOLEAN DEFAULT FALSE,
    verification_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE ai_matches (
    id SERIAL PRIMARY KEY,
    volunteer_id INT REFERENCES volunteers(id) ON DELETE CASCADE,
    event_id INT REFERENCES events(id) ON DELETE CASCADE,
    match_score FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE qr_attendance_logs (
    id SERIAL PRIMARY KEY,
    event_id INT REFERENCES events(id) ON DELETE CASCADE,
    volunteer_id INT REFERENCES volunteers(id) ON DELETE CASCADE,
    scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE blockchain_credentials (
    id SERIAL PRIMARY KEY,
    volunteer_id INT REFERENCES volunteers(id) ON DELETE CASCADE,
    credential_data JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE trust_scores (
    id SERIAL PRIMARY KEY,
    volunteer_id INT REFERENCES volunteers(id) ON DELETE CASCADE,
    score INT CHECK (score >= 0 AND score <= 100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_volunteer_email ON volunteers(email);
CREATE INDEX idx_event_date ON events(event_date);
CREATE INDEX idx_volunteer_event ON ai_matches(volunteer_id, event_id);

-- Row-level security policies for volunteers table
ALTER TABLE volunteers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Volunteers can view their own data" ON volunteers
    FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Volunteers can modify their own data" ON volunteers
    FOR UPDATE USING (auth.uid() = id);

-- Add row-level policies for other tables as needed.

