package com.trainingcenter.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.net.URLEncoder;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class BigBlueButtonService {

    @Value("${bbb.url:http://bigbluebutton:80}")
    private String bbbUrl;

    /**
     * URL the browser uses to reach BigBlueButton. Defaults to bbb.url, but in Docker
     * the backend talks to BBB over the internal network while users join via the host.
     */
    @Value("${bbb.public-url:${bbb.url}}")
    private String bbbPublicUrl;

    @Value("${bbb.secret:}")
    private String bbbSecret;

    private final RestTemplate restTemplate = new RestTemplate();

    /**
     * Generates the SHA1 checksum required by BigBlueButton API v2.4.
     * The checksum is SHA1 of the query string (without checksum param) concatenated with the secret.
     */
    private String generateChecksum(String queryString) {
        String data = queryString + bbbSecret;
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-1");
            byte[] hash = digest.digest(data.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("SHA-1 algorithm not available", e);
        }
    }

    /**
     * Builds a signed BigBlueButton API URL on a given base URL.
     * Parameters are sorted alphabetically by key (BBB requirement).
     */
    private String buildSignedUrl(String apiEndpoint, Map<String, String> params, String baseUrl) {
        // Sort parameters alphabetically by key (BBB requires this for checksum)
        Map<String, String> sortedParams = new LinkedHashMap<>();
        params.entrySet().stream()
            .sorted(Map.Entry.comparingByKey())
            .forEachOrdered(e -> sortedParams.put(e.getKey(), e.getValue()));

        // Build query string
        StringBuilder queryString = new StringBuilder();
        boolean first = true;
        for (Map.Entry<String, String> entry : sortedParams.entrySet()) {
            if (!first) queryString.append("&");
            // URLEncoder encodes spaces as '+' but the mock BBB (and encodeURIComponent-based
            // clients) use '%20'; match that so checksums agree.
            String encodedKey = URLEncoder.encode(entry.getKey(), StandardCharsets.UTF_8).replace("+", "%20");
            String encodedValue = URLEncoder.encode(entry.getValue(), StandardCharsets.UTF_8).replace("+", "%20");
            queryString.append(encodedKey)
                       .append("=")
                       .append(encodedValue);
            first = false;
        }

        String checksum = generateChecksum(queryString.toString());
        queryString.append("&checksum=").append(URLEncoder.encode(checksum, StandardCharsets.UTF_8));

        return baseUrl + "/api/" + apiEndpoint + "?" + queryString.toString();
    }

    /**
     * Builds a signed BigBlueButton API URL on the default bbbUrl base.
     * Parameters are sorted alphabetically by key (BBB requirement).
     */
    private String buildSignedUrl(String apiEndpoint, Map<String, String> params) {
        return buildSignedUrl(apiEndpoint, params, bbbUrl);
    }

    /**
     * Creates a meeting in BigBlueButton.
     * Returns the raw API response as a map.
     */
    public Map<String, Object> createMeeting(String meetingId, String name, String attendeePin, String moderatorPin,
                                             Integer durationMinutes, String welcomeMessage) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("meetingID", meetingId);
        params.put("name", name);
        params.put("attendeePin", attendeePin);
        params.put("moderatorPin", moderatorPin);
        if (durationMinutes != null) {
            params.put("duration", durationMinutes.toString());
        }
        if (welcomeMessage != null && !welcomeMessage.isEmpty()) {
            params.put("welcomeMessage", welcomeMessage);
        }
        params.put("record", "false");
        params.put("autoStartRecording", "false");

        String url = buildSignedUrl("create", params);
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return response.getBody();
    }

    /**
     * Generates a join URL for a user to enter a BigBlueButton meeting.
     * role can be "attendee" or "moderator".
     */
    public String getJoinUrl(String meetingId, String username, String role, String userId) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("meetingID", meetingId);
        params.put("username", username);
        params.put("role", role);
        if (userId != null && !userId.isEmpty()) {
            params.put("userID", userId);
        }

        String url = buildSignedUrl("join", params, bbbPublicUrl);
        return url;
    }

    /**
     * Ends a BigBlueButton meeting.
     * Requires the moderator password.
     */
    public Map<String, Object> endMeeting(String meetingId, String moderatorPin) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("meetingID", meetingId);
        params.put("password", moderatorPin);

        String url = buildSignedUrl("end", params);
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return response.getBody();
    }

    /**
     * Gets information about a BigBlueButton meeting (whether it's running, attendees, etc.)
     */
    public Map<String, Object> getMeetingInfo(String meetingId) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("meetingID", meetingId);

        String url = buildSignedUrl("getMeetingInfo", params);
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return response.getBody();
    }

    /**
     * Checks if the BigBlueButton server is reachable by calling the config endpoint.
     */
    public boolean isServerReachable() {
        try {
            String url = bbbUrl + "/api/config";
            restTemplate.getForEntity(url, Map.class);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Retrieves recordings for a given meeting ID.
     * Returns raw API response as a map containing recordings array.
     */
    public Map<String, Object> getRecordings(String meetingId) {
        Map<String, String> params = new LinkedHashMap<>();
        if (meetingId != null && !meetingId.isEmpty()) {
            params.put("meetingID", meetingId);
        }

        String url = buildSignedUrl("getRecordings", params);
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return response.getBody();
    }

    /**
     * Retrieves recordings with pagination support.
     * @param meetingId The meeting ID to filter by
     * @param offset Number of recordings to skip (optional)
     * @param limit Maximum number of recordings to return (optional)
     */
    public Map<String, Object> getRecordings(String meetingId, Integer offset, Integer limit) {
        Map<String, String> params = new LinkedHashMap<>();
        if (meetingId != null && !meetingId.isEmpty()) {
            params.put("meetingID", meetingId);
        }
        if (offset != null) {
            params.put("offset", offset.toString());
        }
        if (limit != null) {
            params.put("limit", limit.toString());
        }

        String url = buildSignedUrl("getRecordings", params);
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return response.getBody();
    }

    /**
     * Publishes a recording (makes it available for playback).
     * @param recordId The recording ID to publish
     */
    public Map<String, Object> publishRecording(String recordId) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("recordID", recordId);

        String url = buildSignedUrl("publishRecording", params);
        ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
        return response.getBody();
    }

    public String getBbbUrl() {
        return bbbUrl;
    }

    public void setBbbUrl(String bbbUrl) {
        this.bbbUrl = bbbUrl;
    }

    public String getBbbSecret() {
        return bbbSecret;
    }

    public void setBbbSecret(String bbbSecret) {
        this.bbbSecret = bbbSecret;
    }
}
