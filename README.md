<div align="center">
  <img src="public/logo.svg" alt="AlgoStudio Logo" width="76" height="76" />
  <h1>AlgoStudio</h1>
  <p><strong>Interactive Analysis of Algorithms (AOA) Engineering Lab</strong></p>
  <p>Visualize step-by-step execution, trace dry runs, read 5-language implementations, and benchmark sorting algorithms head-to-head.</p>

  <p>
    <img src="https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=white" alt="Express" />
  </p>
</div>

---

## Why AlgoStudio?

Students learning **Analysis of Algorithms (AOA)** often struggle with static textbook diagrams, manual dry runs on paper, and fragmented resources. **AlgoStudio** brings everything into one interactive lab where you can **see**, **step through**, **trace**, and **benchmark** algorithms on custom inputs.

---

## Key Features

- **Step-by-Step Visualizer & Playback Controller** — Play, Pause, Step Forward, Step Backward, Reset, Timeline Scrubber, and Speed Control (`0.5x` – `4x`) powered by deterministic state snapshots.
- **Live Telemetry & Dry-Run Trace** — Real-time comparisons, swaps/writes, iterations, execution time (`ms`), and auxiliary memory estimates (`KB`), plus a full **Execution Trace** view.
- **Interactive Graph Builder** — Explore BFS, DFS, Topological Sort, Dijkstra, Kruskal's MST, and Prim's MST on preset or custom weighted/directed SVG graphs.
- **Dynamic Programming Matrix Lab** — Watch 2D DP tables fill step-by-step for **0/1 Knapsack**, **Warshall's**, and **Floyd-Warshall**.
- **Algorithm Comparison Arena (`/compare`)** — Benchmark **6 sorting algorithms** head-to-head on `Random`, `Sorted`, `Reversed`, and `Nearly Sorted` inputs with **Recharts** bar charts, asymptotic growth curves ($O(N)$, $O(N \log N)$, $O(N^2)$), winner verdict banner, `.txt` report download, and print support.
- **5-Language Source Code Hub** — View and copy clean implementations in **C**, **C++**, **Java**, **Python**, and **JavaScript**.
- **Real Server-Side Authentication** — Sign In & Create Account with salted `crypto.scrypt` password hashing, signed HS256 JWT tokens, duplicate-email protection, session verification (`/api/auth/me`), and optional **Google / GitHub OAuth 2.0** (auto-enabled once credentials are set in `server/.env`).
- **Modern UX/UI** — Custom geometric SVG brand mark & favicon, persistent Dark/Light theme toggle, Hero live search autocomplete, working **`Ctrl+K` / `⌘K`** catalog shortcut, and responsive design.

---

## Implemented Algorithms

### Interactive Visualizers (11 Core AOA Algorithms)

| Category | Algorithm | Best Time | Avg Time | Worst Time | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sorting** | Quick Sort | $O(N \log N)$ | $O(N \log N)$ | $O(N^2)$ | $O(\log N)$ |
| **Sorting** | Merge Sort | $O(N \log N)$ | $O(N \log N)$ | $O(N \log N)$ | $O(N)$ |
| **Graph** | Breadth First Search (BFS) | $O(V + E)$ | $O(V + E)$ | $O(V + E)$ | $O(V)$ |
| **Graph** | Depth First Search (DFS) | $O(V + E)$ | $O(V + E)$ | $O(V + E)$ | $O(V)$ |
| **Graph** | Topological Sorting | $O(V + E)$ | $O(V + E)$ | $O(V + E)$ | $O(V)$ |
| **Graph** | Dijkstra's Algorithm | $O((V+E)\log V)$ | $O((V+E)\log V)$ | $O((V+E)\log V)$ | $O(V)$ |
| **Graph** | Kruskal's MST | $O(E \log E)$ | $O(E \log E)$ | $O(E \log E)$ | $O(V)$ |
| **Graph** | Prim's MST | $O((V+E)\log V)$ | $O((V+E)\log V)$ | $O((V+E)\log V)$ | $O(V)$ |
| **Dynamic Programming** | 0/1 Knapsack | $O(N \cdot W)$ | $O(N \cdot W)$ | $O(N \cdot W)$ | $O(N \cdot W)$ |
| **Dynamic Programming** | Warshall's Algorithm | $O(V^3)$ | $O(V^3)$ | $O(V^3)$ | $O(V^2)$ |
| **Dynamic Programming** | Floyd-Warshall Algorithm | $O(V^3)$ | $O(V^3)$ | $O(V^3)$ | $O(V^2)$ |

### Comparison Arena Sorting Contenders (6 Algorithms)
`Quick Sort` • `Merge Sort` • `Heap Sort` • `Insertion Sort` • `Bubble Sort` • `Selection Sort`

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Zustand, Recharts, React Router DOM, Lucide React
- **Backend:** Node.js, Express.js, TypeScript, built-in `crypto` (`scrypt` + HS256 JWT), CORS, dotenv

---

## Project Structure

```text
algostudio/
├── public/
│   └── logo.svg                 # Custom SVG logo & favicon
├── src/
│   ├── algorithms/              # Step-by-step simulation generators
│   │   ├── sorting/             # Quick Sort, Merge Sort
│   │   ├── graph/               # BFS, DFS, TopoSort, Dijkstra, Kruskal, Prim
│   │   └── dp/                  # 0/1 Knapsack, Warshall, Floyd-Warshall
│   ├── components/
│   │   ├── common/              # BrandLogo, Navbar, Footer, AuthModal
│   │   ├── compare/             # Recharts comparison charts
│   │   ├── dp/                  # 2D DP matrix canvas & input panel
│   │   ├── graph/               # Interactive SVG graph canvas & builder
│   │   ├── home/                # Hero, Features, Stats, Categories, Testimonials
│   │   ├── visualizer/          # PlaybackController, MetricsPanel, TraceView
│   │   └── ui/                  # Reusable Button, Card, Badge
│   ├── data/                    # Algorithm catalog, theory & 5-language code
│   ├── hooks/                   # useVisualizerPlayback hook
│   ├── layouts/                 # RootLayout with auth session check
│   ├── pages/                   # Home, Dashboard, AlgorithmDetail, Compare, NotFound
│   ├── store/                   # Zustand stores (theme, algorithms, auth)
│   ├── types/                   # TypeScript definitions
│   └── utils/                   # Sorting benchmark runner & complexity curves
├── server/
│   ├── src/
│   │   ├── routes/              # health, algorithms, benchmark, auth
│   │   ├── utils/               # auth (scrypt/JWT) & persistent userStore
│   │   └── server.ts            # Express API entry point
│   └── .env.example             # Environment variable template
├── index.html
├── render.yaml                  # Render backend deployment config
├── vercel.json                  # Vercel frontend deployment config
└── vite.config.ts               # Dev server & /api proxy config
```

---

## Local Development

### 1. Clone the Repository
```bash
git clone https://github.com/Preeti-Mahala/algostudio.git
cd algostudio
```

### 2. Run the Frontend
```bash
npm install
npm run dev
```
The app runs at **http://localhost:3000/**.

### 3. Run the Backend API (Optional for Visualizers, Required for Auth)
```bash
cd server
npm install
cp .env.example .env
npm run build
npm start
```
The API runs at **http://localhost:5000/**.

#### Environment Variables (`server/.env`)
```env
PORT=5000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=change-this-to-a-long-random-secret

# Optional: Enable real Google OAuth
# Redirect URI: http://localhost:5000/api/auth/oauth/google/callback
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# Optional: Enable real GitHub OAuth
# Callback URL: http://localhost:5000/api/auth/oauth/github/callback
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server health & uptime check |
| `GET` | `/api/algorithms` | List all algorithms metadata |
| `GET` | `/api/algorithms/:id` | Get a single algorithm by ID |
| `POST` | `/api/benchmark` | Run a server-side benchmark comparison |
| `GET` | `/api/auth/providers` | Check enabled OAuth providers (`google`, `github`) |
| `POST` | `/api/auth/register` | Create a new user account |
| `POST` | `/api/auth/login` | Sign in and receive a signed JWT |
| `GET` | `/api/auth/me` | Validate `Bearer` token and return current user |
| `POST` | `/api/auth/logout` | Sign out current session |

---

## Deployment

- **Frontend (Vercel):** Connect your GitHub repo on [Vercel](https://vercel.com/) — `vercel.json` is already configured. Set `VITE_API_BASE_URL` to your deployed backend `/api` URL if hosting the backend.
- **Backend (Render):** Connect your GitHub repo on [Render](https://render.com/) — `render.yaml` is included. Add `JWT_SECRET`, `FRONTEND_URL`, and optional OAuth keys in Render's Environment Variables panel.

---

## Support

Have questions, feedback, or need help? Reach out at **[mahalapri@gmail.com](mailto:mahalapri@gmail.com)**.

---

## License

This project is open source and available under the [MIT License](LICENSE).
