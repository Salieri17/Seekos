# Data Model Design

## User
- id, email, displayName, role

## CalendarEvent
- id, userId, title, type, startDate, endDate, tags, notes

## NewsItem
- id, userId, title, source, url, summary, tags, createdAt

## MediaPost
- id, userId, albumId, mediaType, mediaUrl, caption, rating, comments, createdAt

## WeatherSnapshot
- id, userId, locationName, lat, lon, visibilityIndex, createdAt

## JournalEntry
- id, userId, title, content, links, createdAt, updatedAt
