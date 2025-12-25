# Adventure Dashboard GET APIs

## Base URL

- `http://localhost:3002`

## Auth

- All GET endpoints are public and do not require a token.
- Images are always returned with absolute URLs (e.g. `http://localhost:3000/uploads/<filename>`).

## Health

- `GET /api/health`
  - Response:
    ```json
    { "status": "ok" }
    ```

## Popup

- `GET /api/popup`
  - Returns the current popup image and status.
  - Response (404 if not enabled):
    ```json
    {
      "_id": "xxx",
      "imageUrl": "http://localhost:3000/uploads/<filename>",
      "enabled": true,
      "createdAt": "2025-12-24T20:31:35.639Z",
      "updatedAt": "2025-12-24T21:01:58.993Z",
      "__v": 0
    }
    ```

## Trips

- `GET /api/trips`
  - Returns only upcoming/ongoing trips.
  - Adds `nextDate`: nearest upcoming date among `startDate`, `endDate`, and any entries in `dates`.
  - Includes `fridays`: all Fridays within `startDate`..`endDate`, each item:
    ```json
    {
      "date": "2026-01-08T22:00:00.000Z",
      "link": "https://landing.example/2026-01-08"
    }
    ```
  - Response:
    ```json
    [
      {
        "_id": "xxx",
        "title_en": "Choose Your Adventure",
        "title_ar": "اختر مغامرتك",
        "description_en": "Trip to Adventure Camp",
        "description_ar": "رحلة الى ادفنشر كامب",
        "time_range_en": "2:00 PM to 11:00 PM",
        "time_range_ar": "من 2:00 ظهرًا حتى 11:00 مساءً",
        "price": 299,
        "currency": "SAR",
        "location_en": "Al Muzahimiyah – Riyadh",
        "location_ar": "المزاحمية – الرياض",
        "map_url": "https://maps.google.com",
        "imgUrl": "http://localhost:3000/uploads/<filename>",
        "sooner": false,
        "startDate": "2026-01-05T14:00:00.000Z",
        "endDate": "2026-01-07T14:00:00.000Z",
        "dates": [],
        "createdAt": "2025-12-24T20:31:51.864Z",
        "updatedAt": "2025-12-24T20:31:51.864Z",
        "__v": 0,
        "nextDate": "2026-01-05T14:00:00.000Z"
      }
    ]
    ```
- `GET /api/trips/:id`
  - Returns a single trip by id with absolute `imgUrl`.
  - Includes `fridays` with optional `link` as above.
  - Response:
    ```json
    {
      "_id": "xxx",
      "title_en": "Choose Your Adventure",
      "title_ar": "اختر مغامرتك",
      "description_en": "Trip to Adventure Camp",
      "description_ar": "رحلة الى ادفنشر كامب",
      "time_range_en": "2:00 PM to 11:00 PM",
      "time_range_ar": "من 2:00 ظهرًا حتى 11:00 مساءً",
      "price": 299,
      "currency": "SAR",
      "location_en": "Al Muzahimiyah – Riyadh",
      "location_ar": "المزاحمية – الرياض",
      "map_url": "https://maps.google.com",
      "imgUrl": "http://localhost:3000/uploads/<filename>",
      "sooner": false,
      "startDate": "2026-01-05T14:00:00.000Z",
      "endDate": "2026-01-07T14:00:00.000Z",
      "dates": [],
      "createdAt": "2025-12-24T20:31:51.864Z",
      "updatedAt": "2025-12-24T20:31:51.864Z",
      "__v": 0,
      "nextDate": "2026-01-05T14:00:00.000Z"
    }
    ```

## Activities

- `GET /api/activities`
  - Returns the list of activity cards, each with absolute `imgUrl`.
  - Response:
    ```json
    [
      {
        "_id": "xxx",
        "title_en": "Zipline",
        "title_ar": "زيبلان",
        "description_en": "Fly over the camp",
        "description_ar": "طيران فوق المخيم",
        "imgUrl": "http://localhost:3000/uploads/<filename>",
        "createdAt": "2025-12-24T20:32:09.296Z",
        "updatedAt": "2025-12-24T20:32:09.296Z",
        "__v": 0
      }
    ]
    ```
- `GET /api/activities/:id`
  - Returns a single activity card by id.
  - Response:
    ```json
    {
      "_id": "xxx",
      "title_en": "Zipline",
      "title_ar": "زيبلان",
      "description_en": "Fly over the camp",
      "description_ar": "طيران فوق المخيم",
      "imgUrl": "http://localhost:3000/uploads/<filename>",
      "createdAt": "2025-12-24T20:32:09.296Z",
      "updatedAt": "2025-12-24T20:32:09.296Z",
      "__v": 0
    }
    ```
- `GET /api/activities/hero`
  - Returns the hero image document with absolute `imageUrl`.
  - Response:
    ```json
    {
      "_id": "xxx",
      "imageUrl": "http://localhost:3000/uploads/<filename>",
      "createdAt": "2025-12-24T20:32:24.176Z",
      "updatedAt": "2025-12-24T20:32:24.176Z",
      "__v": 0
    }
    ```

## Static Uploads

- `GET /uploads/<filename>`
  - Serves uploaded images.
  - Example: `GET /uploads/1766618838013-logo-03.png` → `200 OK` with `Content-Type: image/png`.

## Companies Ticker

- `GET /api/ticker`
  - Response:
    ```json
    {
      "_id": "xxx",
      "text_en": "Live the adventure",
      "text_ar": "نعيش المغامرة",
      "createdAt": "2025-12-25T03:20:00.000Z",
      "updatedAt": "2025-12-25T03:20:00.000Z",
      "__v": 0
    }
    ```

## Partners Logos

- `GET /api/partners`
  - Response:
    ```json
    [
      {
        "_id": "xxx",
        "imageUrl": "http://localhost:3000/uploads/<filename>",
        "link": "https://partner.example/",
        "createdAt": "2025-12-25T03:25:00.000Z",
        "updatedAt": "2025-12-25T03:25:00.000Z",
        "__v": 0
      }
    ]
    ```
