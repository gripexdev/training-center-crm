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
// Matches backend's URLEncoder encoding + post-processing
function buildQueryString(params, excludeChecksum = true) {
    const keys = Object.keys(params)
        .filter(k => k !== 'checksum' && (!excludeChecksum || k !== 'checksum'))
        .sort();
    return keys
        .map(key => {
            // Use encodeURIComponent but apply the same replacements as Java's URLEncoder
            // Note: encodeURIComponent encodes spaces as %20, URLEncoder encodes as +
            // We need to match what the backend produces
            const encodedValue = encodeURIComponent(params[key])
                .replace(/\+/g, '%20')
                .replace(/%21/g, '!')
                .replace(/%23/g, '#')
                .replace(/%24/g, '$')
                .replace(/%26/g, '&')
                .replace(/%27/g, "'")
                .replace(/%28/g, '(')
                .replace(/%29/g, ')')
                .replace(/%2A/g, '*');
            return `${key}=${encodedValue}`;
        })
        .join('&');
}

// Verify checksum - must match Java backend's calculation
// Java: checksum = SHA1(apiEndpoint + queryString + secret)
function verifyChecksum(queryString, checksum, secret, apiEndpoint = '') {
    const expected = generateChecksum(apiEndpoint + queryString, secret);
    return expected === checksum;
}

// Helper to send XML response
function sendXml(res, xml) {
    res.setHeader('Content-Type', 'text/xml; charset=utf-8');
    res.send(xml);
}

// Config endpoint
app.get('/api/config', (req, res) => {
    sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>SUCCESS</returncode>
    <version>
        <full>2.4.0</full>
        <major>2</major>
        <minor>4</minor>
        <patch>0</patch>
    </version>
</response>`);
});

// Create meeting endpoint - returns XML like real BBB
app.get('/api/create', (req, res) => {
    const params = req.query;
    const queryString = buildQueryString(params);

    if (!verifyChecksum(queryString, params.checksum, SECRET, 'create')) {
        return sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>FAILED</returncode>
    <message>Checksum parameter does not match</message>
</response>`);
    }

    const meetingId = params.meetingID;
    const attendeePin = params.attendeePin || '1111';
    const moderatorPin = params.moderatorPin || '2222';
    const duration = params.duration || '60';

    const joinUrl = `http://localhost:${PORT}/html5client?meetingId=${meetingId}&role=moderator&fullName=${encodeURIComponent(params.name || 'Moderator')}`;
    const attendeePw = attendeePin;
    const moderatorPw = moderatorPin;
    const voiceBridge = '1';
    const dialNumber = '';

    sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>SUCCESS</returncode>
    <message>Meeting created successfully</message>
    <meetingID>${meetingId}</meetingID>
    <meetingName>${params.name || 'Meeting'}</meetingName>
    <attendeePW>${attendeePw}</attendeePW>
    <moderatorPW>${moderatorPw}</moderatorPW>
    <attendeeUrl>${joinUrl.replace('role=moderator', 'role=attendee')}</attendeeUrl>
    <moderatorUrl>${joinUrl}</moderatorUrl>
    <voiceBridge>${voiceBridge}</voiceBridge>
    <dialNumber>${dialNumber}</dialNumber>
    <hasBeenForciblyEnded>false</hasBeenForciblyEnded>
    <endTime></endTime>
    <participantCount>0</participantCount>
    <attendeeCount>0</attendeeCount>
    <moderatorCount>0</moderatorCount>
    <createTime></createTime>
    <duration>${duration}</duration>
</response>`);
});

// Get meeting info endpoint - returns XML
app.get('/api/getMeetingInfo', (req, res) => {
    const params = req.query;
    const queryString = buildQueryString(params);

    if (!verifyChecksum(queryString, params.checksum, SECRET, 'getMeetingInfo')) {
        return sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>FAILED</returncode>
    <message>Checksum parameter does not match</message>
</response>`);
    }

    sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>SUCCESS</returncode>
    <meeting>
        <running>true</running>
        <attendees>1</attendees>
        <moderators>1</moderators>
        <duration>${params.duration || '60'}</duration>
        <meetingID>${params.meetingID}</meetingID>
        <hasBeenForciblyEnded>false</hasBeenForciblyEnded>
        <endTime></endTime>
    </meeting>
</response>`);
});

// Join endpoint - returns XML with join URL (like real BBB API)
// The real BBB API returns XML with a joinUrl element
app.get('/api/join', (req, res) => {
    const params = req.query;
    const queryString = buildQueryString(params);

    if (!verifyChecksum(queryString, params.checksum, SECRET, 'join')) {
        return sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>FAILED</returncode>
    <message>Checksum parameter does not match</message>
</response>`);
    }

    const meetingId = params.meetingID || 'unknown';
    const role = params.role || 'Attendee';
    const fullName = params.fullName || 'User';

    // Build the HTML5 client URL
    const html5BaseUrl = `http://localhost:${PORT}`;
    const joinUrl = `${html5BaseUrl}/html5client?meetingId=${encodeURIComponent(meetingId)}&fullName=${encodeURIComponent(fullName)}&role=${encodeURIComponent(role)}`;

    sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>SUCCESS</returncode>
    <joinUrl>${joinUrl}</joinUrl>
</response>`);
});

// End meeting endpoint - returns XML
app.get('/api/end', (req, res) => {
    const params = req.query;
    const queryString = buildQueryString(params);

    if (!verifyChecksum(queryString, params.checksum, SECRET, 'end')) {
        return sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>FAILED</returncode>
    <message>Checksum parameter does not match</message>
</response>`);
    }

    sendXml(res, `<?xml version="1.0" encoding="UTF-8"?>
<response>
    <returncode>SUCCESS</returncode>
    <message>Meeting ended</message>
    <turnOffTerminals>true</turnOffTerminals>
    <shutdown>true</shutdown>
    <end>true</end>
</response>`);
});

// HTML5 client endpoint - serves the mock meeting page
app.get('/html5client', (req, res) => {
    // Set headers to prevent being shown as API response
    res.setHeader('Content-Type', 'text/html');

    // Read and serve the meeting.html file
    const meetingHtmlPath = path.join(__dirname, 'meeting.html');
    res.sendFile(meetingHtmlPath, (err) => {
        if (err) {
            console.error('Error serving meeting.html:', err);
            res.status(500).send('Error loading meeting interface');
        }
    });
});

// Health check endpoint (no checksum required)
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'mock-bbb' });
});

// Root endpoint - serves the meeting page for any path
app.get('/', (req, res) => {
    res.redirect(302, '/html5client');
});

// Serve static files for the meeting client
app.use(express.static(path.join(__dirname, 'public')));

console.log(`Mock BBB Server running on port ${PORT}`);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mock BBB server listening on port ${PORT}`);
    console.log(`Test with: http://localhost:${PORT}/html5client?meetingId=test-meeting&fullName=TestUser&role=Attendee`);
});