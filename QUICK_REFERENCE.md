# 🎯 Quick Reference - Book Review API

## Server Status
✅ **Running on**: http://localhost:5000

## Start Server
```bash
cd c:\Users\asmit\Desktop\book-review-app
node server.js
```

## File Locations
```
📁 Project: c:\Users\asmit\Desktop\book-review-app\
  └─ 📄 server.js (main application)
  └─ 📄 package.json (dependencies)
  └─ 📄 .env (config)
  └─ 📄 README.md (API docs)
  └─ 📄 SETUP.md (setup guide)
  └─ 📄 POSTMAN_TESTING_GUIDE.md (testing steps)
  └─ 📄 PROJECT_SUMMARY.md (complete overview)
  └─ 📄 BookReviewAPI.postman_collection.json (Postman import)
```

## 🔗 Quick API Endpoints

### Public Access (No Login)
```
GET  /api/v1/books
GET  /api/v1/books/isbn/978-0-13-110362-7
GET  /api/v1/books/author/Robert%20C.%20Martin
GET  /api/v1/books/title/Clean%20Code
GET  /api/v1/reviews/isbn/978-0-13-110362-7
```

### Authentication
```
POST /api/v1/register  (username, password, email)
POST /api/v1/login     (username, password)
POST /api/v1/logout
```

### Reviews (After Login)
```
POST   /api/v1/reviews/isbn/978-0-13-110362-7  (add/modify)
DELETE /api/v1/reviews/isbn/978-0-13-110362-7  (delete)
```

## 📊 Sample Books (ISBNs)

| Title | Author | ISBN |
|-------|--------|------|
| Clean Code | Robert C. Martin | 978-0-13-110362-7 |
| Design Patterns | Gang of Four | 978-0-201-63361-0 |
| Code Complete | Steve McConnell | 978-0-201-71088-8 |
| You Don't Know JS | Kyle Simpson | 978-1-617-29476-5 |
| JS: The Good Parts | Douglas Crockford | 978-0-596-00712-6 |

## 🧪 Test Workflow

1. **Register**: POST `/api/v1/register`
2. **Login**: POST `/api/v1/login`
3. **View Books**: GET `/api/v1/books`
4. **Search**: GET `/api/v1/books/isbn/:isbn`
5. **Add Review**: POST `/api/v1/reviews/isbn/:isbn`
6. **View Reviews**: GET `/api/v1/reviews/isbn/:isbn`
7. **Delete Review**: DELETE `/api/v1/reviews/isbn/:isbn`

## 🎓 Task Screenshots Needed

| Task | Endpoint | Screenshot Name | Points |
|------|----------|-----------------|--------|
| 1 | GET /books | 1-getallbooks.png | 2 |
| 2 | GET /books/isbn/:isbn | 2-gedetailsISBN.png | 2 |
| 3 | GET /books/author/:author | 3-getbooksbyauthor.png | 2 |
| 4 | GET /books/title/:title | 4-getbooksbytitle.png | 2 |
| 5 | GET /reviews/isbn/:isbn | 5-getbookreview.png | 2 |
| 6 | POST /register | 6-register.png | 3 |
| 7 | POST /login | 7-login.png | 3 |
| 8 | POST /reviews/isbn/:isbn | 8-reviewadded.png | 2 |
| 9 | DELETE /reviews/isbn/:isbn | 9-deletereview.png | 2 |

**Total: 21 points**

## 💾 Git Commands

```bash
# Check status
git status

# Add all files
git add .

# Commit
git commit -m "message"

# View history
git log --oneline

# Push to GitHub (when remote set)
git push origin master
```

## 🔐 Test Credentials

### Option 1: Register New User
```json
{
  "username": "testuser",
  "password": "password123",
  "email": "test@example.com"
}
```

### Option 2: Use Existing
```json
{
  "username": "testuser",
  "password": "test123"
}
```

## ⚙️ Environment Variables (.env)

```
JWT_SECRET=your_jwt_secret_key_change_this_in_production
SESSION_SECRET=your_session_secret_key_change_this_in_production
PORT=5000
```

## 📝 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

## 🚨 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Port 5000 in use | Change PORT in .env |
| Module not found | Run `npm install` |
| Can't login | Register user first |
| No session cookie | Complete login in Postman |
| Review not deleted | Make sure you added it first |

## 📚 Documentation Files

1. **README.md** - Full API reference
2. **SETUP.md** - Installation guide
3. **POSTMAN_TESTING_GUIDE.md** - Step-by-step tasks
4. **PROJECT_SUMMARY.md** - Complete overview
5. **QUICK_REFERENCE.md** - This file!

## ✅ Checklist

- [ ] Start server: `node server.js`
- [ ] Import Postman collection
- [ ] Register new user
- [ ] Login successfully
- [ ] Test all 9 endpoints
- [ ] Take 9 screenshots
- [ ] Push to GitHub
- [ ] Submit GitHub URL

---

**Everything is ready! Start testing now! 🚀**
