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

The service loads the available exercises from the database, sends their IDs and relevant attributes together with the image to Gemini, then keeps only IDs that exist in that database result. The response contains the exercise summary fields defined by `exerciseSummarySelect`; the internal `equipment` field is used for matching but omitted from the response. An omitted image returns `400`; an unavailable Gemini service or invalid Gemini response returns `503`.

The full exercise catalog is sent to Gemini for each image search. Large catalogs may increase response time and token usage. The results depend on image quality and Gemini's interpretation of the equipment.
