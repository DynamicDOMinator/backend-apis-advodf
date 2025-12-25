# Adventure Dashboard API

## Base URL

- `http://localhost:3002`

## Authentication

- `POST /api/auth/login`
  - Headers: `Content-Type: application/json`
  - Body:
    ```json
    {
      "email": "admin@site.com",
      "password": "Admin123!"
    }
    ```
  - Response:
    ```json
    { "token": "<JWT_TOKEN>" }
    ```
- Policy: All `POST` endpoints require `Authorization: Bearer <token>` except login

## Uploads

- File serving: `GET /uploads/<filename>`
- Accepts only image files
- Accepted file field names for uploads: `img` or `image`
- Returned image URLs are absolute (e.g. `http://localhost:3000/uploads/<filename>`)
- Image upload rules:
  - Trips: single image per trip
  - Activities card: single image per card
  - Activities hero: single image only
  - Partners: single image or bulk upload supported (see Partners section)

## Health

- `GET /api/health`
  - Response:
    ```json
    { "status": "ok" }
    ```

## Popup

- `POST /api/popup` (upload main popup image)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - `image` File or `img` File (required)
    - `enabled` Text boolean (optional: `true`/`false`)
  - Response:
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
- `GET /api/popup` (public)
  - Response:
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

- `POST /api/trips` (create trip with image)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - File (required unless `imgUrl` provided): `img` or `image`
    - Required text:
      - `title_en` string
      - `title_ar` string
      - `price` number (as text is fine)
    - Optional text:
      - `description_en` string
      - `description_ar` string
      - `time_range_en` string
      - `time_range_ar` string
      - `location_en` string
      - `location_ar` string
      - `map_url` string
      - `currency` string (default `SAR`)
      - `sooner` boolean (`true`/`false`)
      - `startDate` ISO datetime (e.g. `2026-01-05T14:00:00.000Z`)
      - `endDate` ISO datetime (e.g. `2026-01-07T14:00:00.000Z`)
      - `imgUrl` string (optional fallback to skip file upload)
      - `fridayLinks` JSON string (optional), example:
        ```json
        [
          {
            "date": "2026-01-08T00:00:00.000Z",
            "link": "https://landing.example/2026-01-08"
          },
          {
            "date": "2026-01-15T00:00:00.000Z",
            "link": "https://landing.example/2026-01-15"
          }
        ]
        ```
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
      "fridayLinks": [
        {
          "date": "2026-01-08T00:00:00.000Z",
          "link": "https://landing.example/2026-01-08"
        }
      ],
      "dates": [],
      "createdAt": "2025-12-24T20:31:51.864Z",
      "updatedAt": "2025-12-24T20:31:51.864Z",
      "__v": 0
    }
    ```
- `GET /api/trips` (public)
  - Returns only upcoming trips and adds `nextDate`
  - Upcoming means any of: `startDate` in future, any `dates` in future, or `endDate` in future (ongoing range).
  - Each trip includes `fridays`: all Fridays within `startDate`..`endDate`, with `link` if set via `PUT /api/trips/:id/fridays`.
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
        "dates": [],
        "createdAt": "2025-12-24T20:31:51.864Z",
        "updatedAt": "2025-12-24T20:31:51.864Z",
        "__v": 0,
        "nextDate": "2026-01-05T14:00:00.000Z"
      }
    ]
    ```
- `GET /api/trips/:id` (public)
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
      "dates": [],
      "createdAt": "2025-12-24T20:31:51.864Z",
      "updatedAt": "2025-12-24T20:31:51.864Z",
      "__v": 0,
      "nextDate": "2026-01-05T14:00:00.000Z"
    }
    ```
- `PUT /api/trips/:id` (update, protected)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - File: `img` or `image` (optional)
    - Update any fields from the create schema; send only what you want to change:
      - `title_en`, `title_ar`, `description_en`, `description_ar`
      - `time_range_en`, `time_range_ar`, `location_en`, `location_ar`
      - `map_url`, `currency`, `sooner`, `price`
      - `startDate`, `endDate`
      - `fridayLinks` JSON string (optional; same format as POST)
      - `imgUrl` (to set without uploading)
    - Notes:
      - Image upload is optional; omit if not changing the image.
      - Arrays like `dates` are not recommended via form-data in Postman; prefer `startDate`/`endDate`.
- `PUT /api/trips/:id/fridays` (set Friday links, protected)
  - Headers: `Authorization: Bearer <token>`, `Content-Type: application/json`
  - Body:
    ```json
    {
      "links": [
        {
          "date": "2026-01-08T00:00:00.000Z",
          "link": "https://landing.example/2026-01-08"
        },
        {
          "date": "2026-01-15T00:00:00.000Z",
          "link": "https://landing.example/2026-01-15"
        }
      ]
    }
    ```
  - Response:
    ```json
    { "success": true, "count": 2 }
    ```
  - Response: updated trip object with absolute `imgUrl`
- `DELETE /api/trips/:id` (protected)
  - Headers: `Authorization: Bearer <token>`
  - Response:
    ```json
    { "success": true }
    ```

## Activities

- `POST /api/activities` (create activity card with image)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - File: `img` or `image` (required)
    - Text:
      - `title_en` string (required)
      - `title_ar` string (required)
      - `description_en` string (required)
      - `description_ar` string (required)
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
- `GET /api/activities` (public)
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
- `GET /api/activities/:id` (public)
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
- `PUT /api/activities/:id` (update, protected)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - File: `img` or `image` (optional)
    - Update any fields from the create schema; send only what you want to change:
      - `title_en`, `title_ar`, `description_en`, `description_ar`
      - `imgUrl` (to set without uploading)
    - Notes:
      - Image upload is optional; omit if not changing the image.
  - Response: updated activity object with absolute `imgUrl`
- `DELETE /api/activities/:id` (protected)
  - Headers: `Authorization: Bearer <token>`
  - Response:
    ```json
    { "success": true }
    ```

## Activities Hero

- `POST /api/activities/hero` (upload hero image)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - File: `image` or `img` (required)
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
- `GET /api/activities/hero` (public)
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

## Environment Variables

- `ADMIN_EMAIL` bootstrap admin email
- `ADMIN_PASSWORD` bootstrap admin password
- `JWT_SECRET` required for auth tokens
- `MONGODB_URI` database URI (default `mongodb://localhost:27017/adventure_dashboard`)

## Companies Ticker

- `POST /api/ticker` (set ticker texts)
  - Headers: `Authorization: Bearer <token>`
  - Body: `application/json`
    ```json
    {
      "text_en": "Live the adventure",
      "text_ar": "نعيش المغامرة"
    }
    ```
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
- `GET /api/ticker` (public)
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

- `POST /api/partners` (add a partner logo)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - File: `image` or `img` (required unless `imageUrl` is provided)
    - Text optional: `link` (landing page URL)
    - Optional fallback: `imageUrl` string
  - Response:
    ```json
    {
      "_id": "xxx",
      "imageUrl": "http://localhost:3000/uploads/<filename>",
      "link": "https://partner.example/",
      "createdAt": "2025-12-25T03:25:00.000Z",
      "updatedAt": "2025-12-25T03:25:00.000Z",
      "__v": 0
    }
    ```
- `GET /api/partners` (public)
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
- `DELETE /api/partners/:id` (protected)
  - Headers: `Authorization: Bearer <token>`
  - Response:
    ```json
    { "success": true }
    ```
- `POST /api/partners/bulk` (upload multiple partner logos)
  - Headers: `Authorization: Bearer <token>`
  - Body: `multipart/form-data`
    - Files: repeat `images` field for each file (e.g. `images` x N)
    - Optional: `links` JSON array to map per-image order, example:
      ```json
      ["https://partner1.example", "https://partner2.example"]
      ```
  - Response:
    ```json
    [
      {
        "_id": "xxx",
        "imageUrl": "http://localhost:3000/uploads/<filename>",
        "link": "https://partner1.example",
        "createdAt": "2025-12-25T03:25:00.000Z",
        "updatedAt": "2025-12-25T03:25:00.000Z",
        "__v": 0
      },
      {
        "_id": "yyy",
        "imageUrl": "http://localhost:3000/uploads/<filename>",
        "link": "https://partner2.example",
        "createdAt": "2025-12-25T03:25:00.000Z",
        "updatedAt": "2025-12-25T03:25:00.000Z",
        "__v": 0
      }
    ]
    ```
