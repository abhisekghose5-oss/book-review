# Postman Testing Guide - Book Review API

## Quick Start

1. **Download Postman**: https://www.postman.com/downloads/
2. **Import Collection**: Open Postman > Click "Import" > Select `BookReviewAPI.postman_collection.json`
3. **Server Running**: Make sure `node server.js` is running on port 5000
4. **Test Endpoints**: Start testing!

## Testing Checklist (for Course Submission)

### ✅ Task 1: Get All Books (2 pts)
**Endpoint**: `GET http://localhost:5000/api/v1/books`
**Expected**: 200 OK with array of 5 books
**Screenshot Name**: `1-getallbooks.png`

Steps:
1. Open Postman
2. Create new GET request
3. URL: `http://localhost:5000/api/v1/books`
4. Click Send
5. Should see all 5 books in response

---

### ✅ Task 2: Get Book by ISBN (2 pts)
**Endpoint**: `GET http://localhost:5000/api/v1/books/isbn/978-0-13-110362-7`
**Expected**: 200 OK with Clean Code book
**Screenshot Name**: `2-gedetailsISBN.png`

Steps:
1. Create new GET request
2. URL: `http://localhost:5000/api/v1/books/isbn/978-0-13-110362-7`
3. Click Send
4. Should see Clean Code book details

Available ISBNs to test:
- 978-0-13-110362-7 (Clean Code)
- 978-0-201-63361-0 (Design Patterns)
- 978-0-201-71088-8 (Code Complete)
- 978-1-617-29476-5 (You Don't Know JS Yet)
- 978-0-596-00712-6 (JavaScript: The Good Parts)

---

### ✅ Task 3: Get Books by Author (2 pts)
**Endpoint**: `GET http://localhost:5000/api/v1/books/author/Robert%20C.%20Martin`
**Expected**: 200 OK with books by Robert C. Martin
**Screenshot Name**: `3-getbooksbyauthor.png`

Steps:
1. Create new GET request
2. URL: `http://localhost:5000/api/v1/books/author/Robert%20C.%20Martin`
3. Click Send
4. Should see Clean Code book (by Robert C. Martin)

Note: Space in author name becomes `%20` in URL

---

### ✅ Task 4: Get Books by Title (2 pts)
**Endpoint**: `GET http://localhost:5000/api/v1/books/title/Clean%20Code`
**Expected**: 200 OK with books matching title
**Screenshot Name**: `4-getbooksbytitle.png`

Steps:
1. Create new GET request
2. URL: `http://localhost:5000/api/v1/books/title/Clean%20Code`
3. Click Send
4. Should see Clean Code book

---

### ✅ Task 5: Get Book Review (2 pts)
**Endpoint**: `GET http://localhost:5000/api/v1/reviews/isbn/978-0-13-110362-7`
**Expected**: 200 OK with empty reviews array
**Screenshot Name**: `5-getbookreview.png`

Steps:
1. Create new GET request
2. URL: `http://localhost:5000/api/v1/reviews/isbn/978-0-13-110362-7`
3. Click Send
4. Should see empty reviews array initially

---

### ✅ Task 6: Register New User (3 pts)
**Endpoint**: `POST http://localhost:5000/api/v1/register`
**Expected**: 201 Created with user details
**Screenshot Name**: `6-register.png`

Steps:
1. Create new POST request
2. URL: `http://localhost:5000/api/v1/register`
3. Headers tab: Add `Content-Type: application/json`
4. Body tab > Select "raw" > Paste:
```json
{
  "username": "bookreviewer1",
  "password": "password123",
  "email": "reviewer@example.com"
}
```
5. Click Send
6. Should see 201 status with user created message

---

### ✅ Task 7: Login User (3 pts)
**Endpoint**: `POST http://localhost:5000/api/v1/login`
**Expected**: 200 OK with JWT token and user info
**Screenshot Name**: `7-login.png`

Steps:
1. Create new POST request
2. URL: `http://localhost:5000/api/v1/login`
3. Headers tab: Add `Content-Type: application/json`
4. Body tab > Select "raw" > Paste:
```json
{
  "username": "bookreviewer1",
  "password": "password123"
}
```
5. Click Send
6. Should see 200 status with JWT token
7. **IMPORTANT**: Postman will automatically save the session cookie
   - This allows authenticated requests next

---

### ✅ Task 8: Add/Modify Review (2 pts)
**Endpoint**: `POST http://localhost:5000/api/v1/reviews/isbn/978-0-13-110362-7`
**Expected**: 201 Created with review added
**Screenshot Name**: `8-reviewadded.png`

Prerequisites:
- Must be logged in (completed Task 7)
- Session cookie should be saved

Steps:
1. Create new POST request
2. URL: `http://localhost:5000/api/v1/reviews/isbn/978-0-13-110362-7`
3. Headers tab: Add `Content-Type: application/json`
4. Body tab > Select "raw" > Paste:
```json
{
  "review": "This is an excellent book on clean code practices! Highly recommended for all software engineers."
}
```
5. Click Send
6. Should see 201 status with review added

**To Modify Same Review**:
- Submit POST request again with different review text
- Should return 200 status (updated)

---

### ✅ Task 9: Delete Review (2 pts)
**Endpoint**: `DELETE http://localhost:5000/api/v1/reviews/isbn/978-0-13-110362-7`
**Expected**: 200 OK with review deleted
**Screenshot Name**: `9-deletereview.png`

Prerequisites:
- Must be logged in
- Review must exist (completed Task 8)
- Session cookie should be saved

Steps:
1. Create new DELETE request
2. URL: `http://localhost:5000/api/v1/reviews/isbn/978-0-13-110362-7`
3. Click Send
4. Should see 200 status with review deleted

---

## Troubleshooting

### "Not authenticated. Please login first"
- This means session cookie wasn't saved
- Solution: Complete login (Task 7) again
- In Postman Settings > Cookies, verify `localhost:5000` has session cookie

### "Review not found for this user"
- This happens when trying to delete non-existent review
- Solution: Add review first (Task 8) before deleting

### "User already exists"
- You already registered this username
- Solution: Use different username (e.g., `bookreviewer2`)

### "Invalid credentials"
- Wrong username or password
- Solution: Register new user or use correct password

### Server not running
- Error: "Could not get any response"
- Solution: Start server with `node server.js`

---

## Taking Screenshots

For each task:
1. Complete the Postman request
2. Ensure you see the response in the "Response" panel
3. Use `Print Screen` or screenshot tool
4. Crop to show:
   - URL bar
   - Request method and headers
   - Response status code
   - Response body
5. Save as exact filename specified

### Screenshot Tips
- Windows: Use `Snipping Tool` or `Print Screen` + `Paint`
- Mac: `Cmd + Shift + 4`
- Show clear response with status 200/201
- Make sure response is visible and readable

---

## Response Examples

### Successful Get All Books
```json
[
  {
    "ISBN": "978-0-13-110362-7",
    "author": "Robert C. Martin",
    "title": "Clean Code: A Handbook of Agile Software Craftsmanship",
    "reviews": []
  },
  ...
]
```

### Successful Login
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 2,
    "username": "bookreviewer1",
    "email": "reviewer@example.com"
  }
}
```

### Successful Add Review
```json
{
  "message": "Review added successfully",
  "review": {
    "username": "bookreviewer1",
    "review": "Excellent book on clean code practices!",
    "timestamp": "2025-11-16T18:00:00.000Z"
  }
}
```

---

## Checklist for Submission

- [ ] Task 1 screenshot (1-getallbooks.png)
- [ ] Task 2 screenshot (2-gedetailsISBN.png)
- [ ] Task 3 screenshot (3-getbooksbyauthor.png)
- [ ] Task 4 screenshot (4-getbooksbytitle.png)
- [ ] Task 5 screenshot (5-getbookreview.png)
- [ ] Task 6 screenshot (6-register.png)
- [ ] Task 7 screenshot (7-login.png)
- [ ] Task 8 screenshot (8-reviewadded.png)
- [ ] Task 9 screenshot (9-deletereview.png)
- [ ] GitHub repository URL ready
- [ ] All code committed to GitHub

---

## Total Points: 21 points
- Tasks 1-5, 8-9: 2 pts each = 14 pts
- Tasks 6-7: 3 pts each = 6 pts
- Submission: 1 pt

Good luck! 🎓
