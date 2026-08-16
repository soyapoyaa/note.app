# Database Setup

## 1. Prerequisites
- Node.js installed
- A MongoDB instance — either:
  - **Local**: MongoDB Community Server running on `mongodb://localhost:27017`
  - **Cloud**: A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster

## 2. Environment Variables
Inside `server/`, create a `.env` file (copy `.env.example` and fill it in):

```
PORT=4000
MONGO_URI=mongodb://localhost:27017/notesDB
```

For Atlas, replace with:
```
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/notesDB?retryWrites=true&w=majority
```

`.env` is excluded via `.gitignore` — never commit it.

## 3. Install Dependencies
```bash
cd server
npm install
```

## 4. Run the Server
```bash
node index.js
```
On success you should see:
```
Successfully connected to MongoDB
Server running on http://localhost:4000
```

## 5. Using the App
- **Interface**: open `http://localhost:4000` in your browser — a full task manifest UI is served directly from the backend (`server/public/index.html`). Add, complete, filter, and delete tasks from there.
- **Postman**: import `postman/note-app.postman_collection.json`.
- **REST Client**: open `api.http` in VS Code with the REST Client extension and run requests directly.

All API endpoints are prefixed with `/api/tasks`.
