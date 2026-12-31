# Student Records REST API

A Student Record Management REST API built with Node.js, Express.js, MongoDB and Mongoose.

## Features
- Create a student record
- Get all students
- Filter students by minimum age using `?minAge=20`
- Get a student by ID
- Update student details
- Delete a student
- Validate required fields and minimum age of 18
- Prevent duplicate email addresses

## Requirements
- Node.js (LTS recommended)
- MongoDB Atlas account or local MongoDB
- Postman (for API testing)

## Setup
1. Open this folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Add your MongoDB connection string to `MONGO_URI` in `.env`.
5. Start the development server:
   ```bash
   npm run dev
   ```

The server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Create a student |
| GET | `/students` | Get all students |
| GET | `/students?minAge=20` | Get students aged 20 or above |
| GET | `/students/:id` | Get a student by ID |
| PUT | `/students/:id` | Update student details |
| DELETE | `/students/:id` | Delete a student |

## Example POST body
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "age": 20,
  "course": "B.Tech CSE"
}
```

For PUT, send the fields to update as JSON, for example:
```json
{
  "age": 21,
  "course": "B.Tech IT"
}
```

## Notes
- `enrollmentDate` defaults to the current date.
- The `.env` file is ignored by Git. Never commit database credentials.
- MongoDB Atlas must allow connections from your current IP address.
