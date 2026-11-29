# Railvoice Hop

A bilingual (English `en-IN` / Hindi `hi-IN`) voice railway route assistant
starter. The sample fares and delay minutes are illustrative, not live railway
data.

## Backend

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
uvicorn backend.main:app --reload
```

The API is available at `http://localhost:8000`. Send a request to
`POST /api/plan`:

```json
{
  "origin": "New Delhi",
  "destination": "Mumbai Central",
  "language": "en-IN"
}
```

The route endpoint is a stub: it returns empty direct-train and two-leg option
lists with a localized summary flashcard. Implement route matching in
`backend/router.py`. The train examples are in `data/trains.json`; the request
and response contracts are in `contracts/api_schema.json`.

## Frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal. The starter UI supports English/Hindi
labels and browser speech recognition where available. To use a non-default
backend URL, set `VITE_API_BASE_URL` before starting Vite; the default is
`http://localhost:8000`.

Run the frontend checks with:

```bash
npm run lint
npm run build
```
