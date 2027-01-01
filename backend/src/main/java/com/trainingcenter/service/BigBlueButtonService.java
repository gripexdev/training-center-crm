package com.trainingcenter.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Document;
import org.w3c.dom.NodeList;
import org.w3c.dom.Node;
import org.xml.sax.InputSource;
import java.io.StringReader;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.net.URLEncoder;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;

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
     * The checksum is SHA1 of the callName + queryString + secret (per BBB docs).
     */
    private String generateChecksum(String callName, String queryString) {
        String data = callName + queryString + bbbSecret;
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
            // URLEncoder encodes spaces as '+' but encodeURIComponent-based clients use '%20';
            // match that so checksums agree. Also unescape other chars encoded differently.
            String encodedKey = URLEncoder.encode(entry.getKey(), StandardCharsets.UTF_8)
                .replace("+", "%20")
                .replace("%21", "!")
                .replace("%23", "#")
                .replace("%24", "$")
                .replace("%26", "&")
                .replace("%27", "'")
                .replace("%28", "(")
                .replace("%29", ")")
                .replace("%2A", "*");
            String encodedValue = URLEncoder.encode(entry.getValue(), StandardCharsets.UTF_8)
                .replace("+", "%20")
                .replace("%21", "!")
                .replace("%23", "#")
                .replace("%24", "$")
                .replace("%26", "&")
                .replace("%27", "'")
                .replace("%28", "(")
                .replace("%29", ")")
                .replace("%2A", "*");
            queryString.append(encodedKey)
                       .append("=")
                       .append(encodedValue);
            first = false;
        }

        String checksum = generateChecksum(apiEndpoint, queryString.toString());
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
     * Calls a BBB API endpoint and returns the raw XML response body as a string.
     * Real BBB responds with XML (not JSON) for all signed API calls.
     */
    private String callBbbApi(String url) {
        return restTemplate.getForObject(url, String.class);
    }

    /**
     * Extracts the text content of the first element with the given tag name from a BBB XML response.
     */
    private String extractXmlValue(String xml, String tagName) {
        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();
            Document doc = builder.parse(new InputSource(new StringReader(xml)));
            NodeList nodes = doc.getElementsByTagName(tagName);
            if (nodes.getLength() > 0) {
                return nodes.item(0).getTextContent();
            }
            return null;
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse BBB XML response: " + e.getMessage(), e);
        }
    }

    /**
     * Creates a meeting in BigBlueButton.
     * Returns the parsed API response as a map.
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
        String xml = callBbbApi(url);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("returncode", extractXmlValue(xml, "returncode"));
        result.put("meetingId", extractXmlValue(xml, "meetingID"));
        result.put("meetingName", extractXmlValue(xml, "meetingName"));
        result.put("meetingUrl", extractXmlValue(xml, "meetingUrl"));
        result.put("attendeePin", extractXmlValue(xml, "attendeePW"));
        result.put("moderatorPin", extractXmlValue(xml, "moderatorPW"));
        result.put("createTime", extractXmlValue(xml, "createTime"));
        result.put("voiceBridge", extractXmlValue(xml, "voiceBridge"));
        result.put("dialNumber", extractXmlValue(xml, "dialNumber"));
        result.put("hasBeenForciblyEnded", extractXmlValue(xml, "hasBeenForciblyEnded"));
        result.put("endTime", extractXmlValue(xml, "endTime"));
        result.put("participantCount", extractXmlValue(xml, "participantCount"));
        result.put("attendeeCount", extractXmlValue(xml, "attendeeCount"));
        result.put("moderatorCount", extractXmlValue(xml, "moderatorCount"));

        String messageKey = extractXmlValue(xml, "messageKey");
        if (messageKey != null) {
            result.put("messageKey", messageKey);
        }
        String message = extractXmlValue(xml, "message");
        if (message != null) {
            result.put("message", message);
        }

        return result;
    }

    /**
     * Generates a join URL for a user to enter a BigBlueButton meeting.
     * Calls BBB's join API with redirect=false to get the XML response containing the join URL.
     * role can be "attendee" or "moderator". Uses fullName (BBB 2.4+) instead of the deprecated username.
     */
    public String getJoinUrl(String meetingId, String fullName, String role, String userId) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("meetingID", meetingId);
        params.put("fullName", fullName);
        params.put("role", role);
        params.put("redirect", "false");
        if (userId != null && !userId.isEmpty()) {
            params.put("userID", userId);
        }

        String url = buildSignedUrl("join", params, bbbPublicUrl);
        String xml = callBbbApi(url);

        String returncode = extractXmlValue(xml, "returncode");
        if ("SUCCESS".equals(returncode)) {
            String joinUrl = extractXmlValue(xml, "joinUrl");
            if (joinUrl != null && !joinUrl.isEmpty()) {
                return joinUrl;
            }
            throw new RuntimeException("BBB join succeeded but no joinUrl in response");
        }

        String messageKey = extractXmlValue(xml, "messageKey");
        String message = extractXmlValue(xml, "message");
        throw new RuntimeException("BBB join failed: " +
            (message != null ? message : "unknown error") +
            (messageKey != null ? " (key: " + messageKey + ")" : ""));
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
        String xml = callBbbApi(url);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("returncode", extractXmlValue(xml, "returncode"));
        String messageKey = extractXmlValue(xml, "messageKey");
        if (messageKey != null) {
            result.put("messageKey", messageKey);
        }
        String message = extractXmlValue(xml, "message");
        if (message != null) {
            result.put("message", message);
        }
        return result;
    }

    /**
     * Gets information about a BigBlueButton meeting (whether it's running, attendees, etc.)
     */
    public Map<String, Object> getMeetingInfo(String meetingId) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("meetingID", meetingId);

        String url = buildSignedUrl("getMeetingInfo", params);
        String xml = callBbbApi(url);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("returncode", extractXmlValue(xml, "returncode"));
        result.put("running", extractXmlValue(xml, "running"));
        result.put("attendees", extractXmlValue(xml, "attendeeCount"));
        result.put("moderators", extractXmlValue(xml, "moderatorCount"));
        result.put("duration", extractXmlValue(xml, "duration"));
        result.put("createTime", extractXmlValue(xml, "createTime"));
        result.put("endTime", extractXmlValue(xml, "endTime"));
        result.put("hasBeenForciblyEnded", extractXmlValue(xml, "hasBeenForciblyEnded"));
        result.put("meetingId", extractXmlValue(xml, "meetingID"));

        String messageKey = extractXmlValue(xml, "messageKey");
        if (messageKey != null) {
            result.put("messageKey", messageKey);
        }
        String message = extractXmlValue(xml, "message");
        if (message != null) {
            result.put("message", message);
        }

        return result;
    }

    /**
     * Checks if the BigBlueButton server is reachable by calling the config endpoint.
     * BBB's config endpoint returns JSON and does not require a checksum.
     */
    public boolean isServerReachable() {
        try {
            String url = bbbUrl + "/api/config";
            String response = restTemplate.getForObject(url, String.class);
            return response != null && !response.isEmpty();
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Retrieves recordings for a given meeting ID.
     * Returns a map with a "recordings" key containing the list of recordings parsed from BBB's XML response.
     */
    public Map<String, Object> getRecordings(String meetingId) {
        Map<String, String> params = new LinkedHashMap<>();
        if (meetingId != null && !meetingId.isEmpty()) {
            params.put("meetingID", meetingId);
        }

        String url = buildSignedUrl("getRecordings", params);
        String xml = callBbbApi(url);

        List<Map<String, Object>> recordings = new ArrayList<>();
        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();
            Document doc = builder.parse(new InputSource(new StringReader(xml)));
            NodeList recordingNodes = doc.getElementsByTagName("recording");
            for (int i = 0; i < recordingNodes.getLength(); i++) {
                Node node = recordingNodes.item(i);
                if (node.getNodeType() == Node.ELEMENT_NODE) {
                    Map<String, Object> recording = new LinkedHashMap<>();
                    NodeList children = node.getChildNodes();
                    for (int j = 0; j < children.getLength(); j++) {
                        Node child = children.item(j);
                        if (child.getNodeType() == Node.ELEMENT_NODE) {
                            recording.put(child.getNodeName(), child.getTextContent());
                        }
                    }
                    recordings.add(recording);
                }
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse BBB recordings XML: " + e.getMessage(), e);
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("recordings", recordings);
        result.put("listReply", Map.of("returncode", "SUCCESS"));
        return result;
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
        String xml = callBbbApi(url);

        List<Map<String, Object>> recordings = new ArrayList<>();
        try {
            DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
            DocumentBuilder builder = factory.newDocumentBuilder();
            Document doc = builder.parse(new InputSource(new StringReader(xml)));
            NodeList recordingNodes = doc.getElementsByTagName("recording");
            for (int i = 0; i < recordingNodes.getLength(); i++) {
                Node node = recordingNodes.item(i);
                if (node.getNodeType() == Node.ELEMENT_NODE) {
                    Map<String, Object> recording = new LinkedHashMap<>();
                    NodeList children = node.getChildNodes();
                    for (int j = 0; j < children.getLength(); j++) {
                        Node child = children.item(j);
                        if (child.getNodeType() == Node.ELEMENT_NODE) {
                            recording.put(child.getNodeName(), child.getTextContent());
                        }
                    }
                    recordings.add(recording);
                }
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse BBB recordings XML: " + e.getMessage(), e);
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("recordings", recordings);
        result.put("listReply", Map.of("returncode", "SUCCESS"));
        return result;
    }

    /**
     * Publishes a recording (makes it available for playback).
     * @param recordId The recording ID to publish
     */
    public Map<String, Object> publishRecording(String recordId) {
        Map<String, String> params = new LinkedHashMap<>();
        params.put("recordID", recordId);

        String url = buildSignedUrl("publishRecording", params);
        String xml = callBbbApi(url);

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("returncode", extractXmlValue(xml, "returncode"));
        String messageKey = extractXmlValue(xml, "messageKey");
        if (messageKey != null) {
            result.put("messageKey", messageKey);
        }
        String message = extractXmlValue(xml, "message");
        if (message != null) {
            result.put("message", message);
        }
        String published = extractXmlValue(xml, "published");
        if (published != null) {
            result.put("published", published);
        }
        String download = extractXmlValue(xml, "download");
        if (download != null) {
            result.put("download", download);
        }
        return result;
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
