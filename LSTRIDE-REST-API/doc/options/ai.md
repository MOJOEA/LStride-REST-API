# AI API

AI endpoints use Gemini and require `Authorization: Bearer <token>`.

Configure the key and model in `.env`:

```env
GEMINI_API_KEY=<your Gemini API key>
GEMINI_MODEL=gemini-2.5-flash
```

## Chat with the exercise assistant

`POST /api/ai/chat`

Request (`application/json`):

```json
{
  "message": "อยากเริ่มออกกำลังกาย ควรเริ่มอย่างไรดี"
}
```

Success response (`200`):

```json
{
  "data": {
    "reply": "..."
  }
}
```

The assistant is prompted to provide concise, safe exercise guidance in Thai. It does not diagnose medical conditions. An empty or missing `message` returns `400`; an unavailable Gemini service returns `503`.

## Translate English to Thai

`POST /api/ai/translate`

Configure a Google Cloud Translation API key in `.env`:

```env
GOOGLE_TRANSLATE_API_KEY=<your Google Cloud Translation API key>
```

Request (`application/json`):

```json
{
  "text": "Build strength with a balanced workout plan."
}
```

Success response (`200`):

```json
{
  "data": {
    "translatedText": "สร้างความแข็งแรงด้วยแผนการออกกำลังกายที่สมดุล"
  }
}
```

This endpoint uses Google Cloud Translation Basic v2 with source language `en`, target language `th`, and plain text format. An empty or missing `text` returns `400`; an unavailable translation service returns `503`.

## Find exercises from equipment image

`POST /api/ai/exercises-from-image`

Send `multipart/form-data` with an image in the `image` field. Accepted files must have an `image/*` MIME type and be at most 5 MB. The upload is held in memory for the request and is not saved to disk.

Example using curl:

```bash
curl -X POST http://localhost:3000/api/ai/exercises-from-image \
  -H "Authorization: Bearer <token>" \
  -F "image=@equipment.jpg"
```

Success response (`200`):

```json
{
  "data": [
    {
      "id": "...",
      "name": "...",
      "primaryMuscles": [],
      "level": "...",
      "category": "...",
      "images": []
    }
  ]
}
```

The service processes the image in two steps. First, Gemini identifies equipment from the distinct `equipment` values already in the database. The API validates those values against the database options, then queries only exercises that use the identified equipment. Second, Gemini selects compatible exercise IDs from this smaller candidate list. IDs are validated against the query result before returning the exercise summary fields defined by `exerciseSummarySelect`; the internal `equipment` field is omitted. Gemini is asked to return structured JSON and at most 30 exercise IDs. An omitted image returns `400`; an unavailable Gemini service or invalid Gemini response returns `503`.

This avoids sending the full exercise catalog (about 750 entries) on every request. The response still depends on image quality and Gemini's equipment identification and exercise selection.
