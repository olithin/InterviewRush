# QA Quest

Original gamified coding interview learning app for a **C# QA Automation Engineer**.

## Monorepo structure

```text
.
├── content/
│   └── problems/
│       ├── hashset/
│       ├── dictionary/
│       ├── two-pointers/
│       └── sliding-window/
├── backend/
│   └── src/
│       └── QAQuest.Api/
└── frontend/
    └── src/
        ├── app/
        ├── components/
        ├── data/
        └── lib/
```

## Backend stack
- ASP.NET Core Web API
- EF Core + SQLite

## Frontend stack
- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui-style component setup
- Framer Motion
- lucide-react icons

## Run backend
1. Install .NET 10 SDK (project pinned via `global.json`).
2. From repo root:
   ```bash
   cd backend/src/QAQuest.Api
   dotnet restore
   dotnet run
   ```
3. Swagger (development): `http://localhost:5000/swagger` (or printed port).

## Import problem content from JSON
Problem content is file-driven. Each task is one JSON file:

```text
content/problems/<pattern-folder>/<slug>.json
```

Run importer explicitly (it does not auto-import on normal startup):

```bash
cd backend/src/QAQuest.Api
dotnet run -- import-content
```

Importer behavior:
- scans all JSON files under `content/problems`
- validates required fields
- upserts by `id`/`slug`
  - creates a problem if it does not exist
  - updates existing problem/explanation/solution if it exists
- logs validation/parse errors per file

## Import interview questions (Q&A markdown)
Interview questions live in `content/imports/*.md` and are imported in file-name order:

| File | Tracks |
|---|---|
| `01_core_qa_automation_qna.md` | language-agnostic core (testing theory, OOP/SOLID/patterns, API, UI, SQL, CI, payments, security, behavioral) → C#, Java and Python tracks; OOP/SOLID/patterns blocks also → OOP track |
| `02_csharp_dotnet_qna.md` | C# / .NET only |
| `03_java_qna.md` | Java only |

Format: `## Category` starts a block, `**Tracks** testing, csharp, java, python, oop` right under it sets the coach tracks,
`### Title` starts a question, then the bold sections `**English interview answer**`, `**Простое объяснение на русском**`,
`**Memory cue**`, `**Common trap**`, `**Possible follow-up questions**` (a `- ` list).
Russian locale fields: `**Вопрос на русском**`, `**Ответ на русском**` (the old `**Простое объяснение на русском**` still works),
`**Подсказка для запоминания**`, `**Типичная ловушка**`, `**Уточняющие вопросы**` (a `- ` list). If they are absent the RU view falls back to English.

```bash
cd backend/src/QAQuest.Api
dotnet run -- import-qa                    # upsert all files from content/imports
dotnet run -- import-qa --prune-missing    # also deactivate imported questions no longer in the files
dotnet run -- import-qa path/to/file.md    # one file or folder
```

- Questions are matched by title: existing rows are updated (category, tracks, answers), new titles are inserted.
- `--prune-missing` soft-deletes (`IsActive = false`) rows from earlier imports whose titles are gone,
  including rows created by the old 17-block C# import. Run it once after this restructuring.
- On a fresh database (e.g. Render free tier) the import runs automatically at startup.
- `import-csharp-qa` still works as an alias.

## Run frontend
1. Install Node.js 20+.
2. From repo root:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000`.

Frontend calls backend API for problem content.  
If needed, set API URL:

```bash
# frontend/.env.local
API_BASE_URL=http://localhost:5000
```

## API endpoints (MVP)
- `GET /api/topics`
- `GET /api/topics/{id}`
- `GET /api/problems`
- `GET /api/problems/{id}`
- `GET /api/problems/{id}/explanation`
- `GET /api/problems/{id}/solutions`
- `GET /api/gaps`
- `GET /api/flashcards`
- `POST /api/attempts`
- `POST /api/gaps`

## Database migration steps
From `backend/src/QAQuest.Api`:
```bash
dotnet tool install --global dotnet-ef
dotnet ef migrations add InitialCreate
dotnet ef database update
```

> Note: app also calls `Database.Migrate()` on startup.

## Seed data notes
- Problem tasks are now intended to come from `content/problems/*.json` via `import-content`.
- Existing DB rows are updated by re-import (upsert), not duplicated.

## JSON task schema
Required fields:
- `id`
- `slug`
- `title`
- `topic`
- `pattern`
- `difficulty`
- `statement`
- `signals[]`
- `mnemonic`
- `think[]`
- `algorithm[]`
- `code`
- `tests`
- `interview`
- `ru`
- `visualExplanation`
- `mistakes.critical[]`
- `mistakes.important[]`
- `mistakes.nice[]`
- `gaps[]`
- `edgeCases[]`

Optional fields:
- `sortOrder`
- `status`
- `examples[]`
- `constraints`
- `whyThisPattern`
- `whyNotOtherPatterns[]`

## Add a new task
1. Create file: `content/problems/<pattern-folder>/<slug>.json`
2. Fill required fields from the schema above.
3. Run importer:
   ```bash
   cd backend/src/QAQuest.Api
   dotnet run -- import-content
   ```
4. Start backend and frontend.
5. Open `/problems` and `/problems/{id}` to verify the new task appears.

## Suggested next steps
1. Integrate frontend pages with backend APIs.
2. Add persisted user profile/progress with auth.
3. Implement Learn/Practice/Interview action flows and submission logic.
4. Add animation polish and achievement system.
