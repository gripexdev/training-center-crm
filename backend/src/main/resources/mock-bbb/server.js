#!/usr/bin/env node
/**
 * Mock BigBlueButton Server for Development
 *
 * This server simulates BBB API responses and serves a mock meeting interface
 * for development purposes when a real BBB server is not available.
 *
 * Usage: node server.js
 * Default port: 8081
 */

const express = require('express');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.MOCK_BBB_PORT || 8081;
const SECRET = process.env.MOCK_BBB_SECRET || '8cd4ef46e7a5cc80078c5f9b1d3e2f4a6b5c7d9e0f1a2b3c4d5e6f7a8b9c0d1e';

// Generate checksum for BBB API
function generateChecksum(params, secret) {
    const data = params + secret;
    return crypto.createHash('sha1').update(data).digest('hex');
}

// Build query string from params (sorted alphabetically as per BBB API requirements)
function buildQueryString(params, excludeChecksum = true) {
    const keys = Object.keys(params)
        .filter(k => k !== 'checksum' && (!excludeChecksum || k !== 'checksum'))
        .sort();
    return keys
        .map(key => `${key}=${encodeURIComponent(params[key])}`)
        .join('&');
}

// Verify checksum
function verifyChecksum(queryString, checksum, secret) {
    const expected = generateChecksum(queryString, secret);
    return expected === checksum;
}

// Config endpoint
app.get('/api/config', (req, res) => {
    res.json({
        checksum: generateChecksum('', SECRET),
        version: {
            full: '2.4.0',
            major: 2,
            minor: 4,
            patch: 0
        }
    });
});

// Create meeting endpoint
app.get('/api/create', (req, res) => {
    const params = req.query;
    const queryString = buildQueryString(params);

    if (!verifyChecksum(queryString, params.checksum, SECRET)) {
        return res.status(403).json({
            returncode: '0',
            message: 'Checksum parameter does not match'
        });
    }

    const meetingId = params.meetingID;
    const attendeePin = params.attendeePin;
    const moderatorPin = params.moderatorPin;

    res.json({
        returncode: '1',
        message: 'Meeting created successfully',
        meeting: {
            meetingID: meetingId,
            name: params.name,
            attendee: {
                external: false,
                pin: attendeePin || '1111'
            },
            moderator: {
                external: false,
                pin: moderatorPin || '2222'
            },
            duration: parseInt(params.duration) || 60
        },
        checksum: params.checksum
    });
});

// Get meeting info endpoint
app.get('/api/getMeetingInfo', (req, res) => {
    const params = req.query;
    const queryString = buildQueryString(params);

    if (!verifyChecksum(queryString, params.checksum, SECRET)) {
        return res.status(403).json({
            returncode: '0',
            message: 'Checksum parameter does not match'
        });
    }

    res.json({
        returncode: '1',
        meeting: {
            running: true,
            attendees: 1,
            moderators: 1,
            duration: params.duration || '60',
            meetingId: params.meetingID
        }
    });
});

// Join endpoint - redirects to the mock meeting page
// In real BBB, this returns a redirect to the HTML5 client
app.get('/api/join', (req, res) => {
    const params = req.query;
    const queryString = buildQueryString(params);

    if (!verifyChecksum(queryString, params.checksum, SECRET)) {
        return res.status(403).json({
            returncode: '0',
            message: 'Checksum parameter does not match'
        });
    }

    // Instead of returning JSON, redirect to the HTML5 client (mock meeting page)
    // This simulates what a real BBB server would do
    const role = params.role || 'Attendee';
    const meetingId = params.meetingID || 'unknown';

    // Redirect to the HTML5 client with the meeting parameters
    const redirectUrl = `/html5client?meetingId=${meetingId}&role=${role}&userName=${encodeURIComponent(params.username || 'User')}`;
    res.redirect(302, redirectUrl);
});

// HTML5 client endpoint - serves the mock meeting page
app.get('/html5client', (req, res) => {
    // Set headers to prevent being shown as API response
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('X-BBB-Meeting-Info', 'mock-session-active');

    // Read and serve the meeting.html file
    const meetingHtmlPath = path.join(__dirname, 'meeting.html');
    res.sendFile(meetingHtmlPath, (err) => {
        if (err) {
            console.error('Error serving meeting.html:', err);
            res.status(500).send('Error loading meeting interface');
        }
    });
});

// Alternative join endpoint for direct HTML5 client access
// This handles URLs like /bigbluebutton/sessions/join/...
app.get('/bigbluebutton/sessions/join/:sessionId', (req, res) => {
    res.redirect(302, '/html5client');
});

// Root endpoint - serves the meeting page for any path
app.get('/', (req, res) => {
    res.redirect(302, '/html5client');
});

// Serve static files for the meeting client
app.use(express.static(path.join(__dirname, 'public')));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'mock-bbb' });
});

console.log(`Mock BBB Server running on port ${PORT}`);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mock BBB server listening on port ${PORT}`);
    console.log(`Test with: http://localhost:${PORT}/html5client?meetingId=test-meeting&userName=TestUser&role=Attendee`);
});