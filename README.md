# String Sort API

A POST endpoint that receives a string, splits it into characters, sorts them alphabetically, and returns the sorted array as a `word` field.

## Endpoint

**POST** `/sort`

### Request Body
```json
{ "data": "example" }
```

### Response
```json
{ "word": ["a", "e", "e", "l", "m", "p", "x"] }
```

---

## Local Setup

```bash
npm install
npm start
# Server runs on http://localhost:3000
```

Test locally:
```bash
curl -X POST http://localhost:3000/sort \
  -H "Content-Type: application/json" \
  -d '{"data": "example"}'
```

---

## Deploying to Render (Free, Recommended)

1. Push this folder to a GitHub repo
2. Go to https://render.com → New → Web Service
3. Connect your GitHub repo
4. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment**: Node
5. Deploy — you'll get a public URL like `https://your-app.onrender.com`
6. Your endpoint will be: `https://your-app.onrender.com/sort`

## Deploying to Railway

1. Push to GitHub
2. Go to https://railway.app → New Project → Deploy from GitHub
3. Select the repo — Railway auto-detects Node.js
4. Your endpoint will be live in ~2 minutes

## Deploying to Vercel (Serverless)

For Vercel, use the `api/` folder structure:

1. Create `api/sort.js`:
```js
export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { data } = req.body;
  if (!data || typeof data !== 'string') {
    return res.status(400).json({ error: 'Invalid input' });
  }
  const word = data.split('').sort();
  res.status(200).json({ word });
}
```

2. Deploy with `vercel --prod`

---

## Testing Your Endpoint

Replace placeholders and open in browser:

```
https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task?url=YOUR_API_ENDPOINT_URL&email=YOUR_EMAIL_ADDRESS
```
