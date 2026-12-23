# AI-Powered Task Manager

A full-stack task management application built with React, Node.js, Express and MongoDB. It includes AI-powered priority recommendations and task summarization.

## Features

- Create, view, update and delete tasks.
- Organize tasks by category, status, priority and due date.
- Filter tasks.
- Recommend task priority using AI (Low, Medium, High or Critical).
- Generate short task summaries and actionable steps using AI.
- Validate AI inputs and responses and handle service failures.

## Prerequisites

- Node.js (20.19+ or 22.12+ recommended for recent Vite versions)
- npm
- MongoDB (local installation or MongoDB Atlas)
- An API key for the configured AI provider

## Setup Instructions

### 1. Get the project

Clone your repository or extract the submitted project, then open its root directory in a terminal.

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanager
OPENROUTER_API_KEY=gemini api key 
OPENROUTER_MODEL=gemini-3.5-flash-lite
```

| Variable | Description |
| --- | --- |
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `OPENROUTER_API_KEY` | API key for the AI provider |
| `OPENROUTER_MODEL` | API key for the AI provider |

**Configuration note:** These are example variable names. Match them to the actual `process.env` references in your database configuration, server and AI service. For example, your AI service may use `GEMINI_API_KEY` or `OPENAI_API_KEY` instead of `AI_API_KEY`.

If using local MongoDB, ensure the MongoDB service is running. For MongoDB Atlas, replace the local URI with your Atlas connection string.

### 3. Start the backend

```bash
npm run dev
```

Expected backend URL: `http://localhost:5000`

If the project does not define a `dev` script, use its configured start script (`npm start`) or run the server entry file directly (`node server.js`, if applicable).

### 4. Configure the frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

If the frontend reads its API URL from an environment variable, create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Match the variable name and URL prefix to the frontend API configuration. If the URL is already configured in the source code, this file is not required.

### 5. Start the frontend

```bash
npm run dev
```

Open `http://localhost:5173` in your browser, or use the URL printed by Vite.

Keep both terminals running while using the application.

## How to Use

1. Open the application in your browser.
2. Click **Create Task** and enter the task details.
3. Use the AI priority recommendation to obtain a suggested priority and reason.
4. Use AI summarization to generate a concise summary and action items.
5. Review the suggestions and save the task.
6. Use the task list to filter, edit or delete existing tasks.

## AI Integration

The backend exposes two AI controller functions:

- `recommendPriority`: accepts `title`, `description`, `category` and `dueDate`; returns a recommended `priority` and `reason`.
- `summarizeTask`: accepts `description`; returns a `summary` and an `actionItems` array.

Both controllers validate input, construct prompts, call the reusable `generateAIResponse()` service, parse the AI-generated JSON and validate the output before returning it to the frontend.

## Troubleshooting

- **MongoDB connection failed:** Verify the connection string and ensure MongoDB is running.
- **AI service unavailable:** Check the API key, provider configuration, internet connection and API quota.
- **Frontend cannot connect to backend:** Verify the backend port, API URL and CORS configuration.
- **Missing npm script:** Run `npm run` to see the scripts defined in `package.json`.

## Security

- Keep API keys and database credentials on the backend.
- Never commit `.env` files or real credentials to Git.
- Add `.env`, `node_modules/` and `dist/` to `.gitignore`.
- Treat user input and AI-generated responses as untrusted data.

## Tech Stack

- Frontend: React, Vite
- Backend: Node.js, Express.js
- Database: MongoDB
- AI: External LLM API through a reusable backend service
