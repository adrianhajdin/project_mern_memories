# Memories

![Memories application screenshot](https://i.ibb.co/Z8Y0CJv/Screenshot-2020-10-30-at-11-10-04.png)

Memories is a full-stack MERN social application for creating, editing, liking, and deleting posts about memorable events.

This repository accompanies the [MERN Stack Tutorial playlist](https://youtube.com/playlist?list=PL6QREj8te1P7VSwhrMf3D3Xt4V6_SRkhu).

## Technology Stack

- **Frontend:** React 16, Redux, Redux Thunk, Material UI, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Development:** npm, Nodemon

## Features

- Create and edit memory posts
- Upload an image as a base64-encoded payload
- Add creator, title, message, and tags
- Like posts
- Delete posts
- Store posts in MongoDB

## Project Structure

```text
project_mern_memories/
├── client/   # React frontend
└── server/   # Express and Mongoose API
```

## Prerequisites

- Node.js 14 or newer
- npm
- A MongoDB database

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/adrianhajdin/project_mern_memories.git
cd project_mern_memories
```

### 2. Start the API

```bash
cd server
npm install
npm start
```

The API runs on `http://localhost:5000` by default.

### 3. Start the React client

Open a second terminal:

```bash
cd client
npm install
npm start
```

The client runs on `http://localhost:3000`.

## API Overview

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/posts` | Retrieve posts |
| `POST` | `/posts` | Create a post |
| `PATCH` | `/posts/:id` | Update a post |
| `DELETE` | `/posts/:id` | Delete a post |
| `PATCH` | `/posts/:id/likePost` | Increment a post's like count |

## Configuration

The API currently contains a development database connection in `server/index.js`. For local work, replace it with a MongoDB connection string for your own database and keep credentials outside source control.

The client sends API requests to `http://localhost:5000/posts`. Update `client/src/api/index.js` if the backend runs on another host or port.

## Available Scripts

### Client

```bash
npm start   # Start the development server
npm run build # Create a production build
npm test    # Run tests
```

### Server

```bash
npm start   # Start the API with Nodemon
```

## Contributing

Contributions are welcome. Before submitting a pull request:

1. Fork the repository and create a focused feature branch.
2. Keep the frontend and backend changes small and testable.
3. Document new environment variables or setup requirements.
4. Run the relevant client build and server checks.
5. Link the pull request to the issue or describe the problem clearly.

## License

No license is currently declared in this repository. Consult the repository owner before reuse or distribution.
