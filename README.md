# 🍽️ AI Restaurant Management System (Pre-LangGraph)

An AI-powered Restaurant Management backend built using **Node.js**, **Express.js**, **LangChain**, **Google Gemini**, and **MongoDB**.

This project demonstrates how an LLM can interact with restaurant data using custom LangChain tools. At this stage, the application uses two AI tools:

* 📖 Get Menu Tool
* ✏️ Update Menu Tool

Both tools have been successfully tested using **Postman**.

---

# 🚀 Features

* AI-powered restaurant assistant
* Retrieve menu based on meal type
* Update existing menu items using AI
* MongoDB database integration
* LangChain Tool Calling
* Google Gemini LLM
* REST API endpoints
* Postman tested APIs

---

# 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* LangChain
* Google Gemini (Gemini 2.5 Flash)
* Zod
* dotenv
* Postman

---

# 📁 Project Structure

```
restaurant_management/
│
├── models/
│   └── Menu.js
│
├── tools/
│   ├── getMenuTool.js
│   └── updateMenuTool.js
│
├── server.js
├── seed.js
├── package.json
├── .env
└── README.md
```

#

---

# 🌱 Seed the Database

```bash
node seed.js
```

This inserts sample restaurant menu data into MongoDB.

---

# ▶️ Run the Server

```bash
nodemon server.js
```

```bash
node server.js
```

---

# 🤖 AI Tools

## 1. Get Menu Tool

Returns menu items for a specific meal.

### Example Input

```json
{
  "meal": "breakfast"
}
```

### Example Output

```text
Breakfast Menu

- Idli
- Dosa
- Tea
```

---

## 2. Update Menu Tool

Updates the menu for a specified meal.

### Example Input

```json
{
  "meal": "breakfast",
  "menu": [
    "Idli",
    "Masala Dosa",
    "Coffee"
  ]
}
```

### Example Output

```text
Breakfast menu updated successfully.
```

---

# 📬 API Testing

All APIs were tested using **Postman**.

Example request:

```
POST /chat
```

Request Body

```json
{
  "message": "Show me the breakfast menu"
}
```

Another Example

```json
{
  "message": "Update breakfast menu with Idli, Dosa and Coffee"
}
```

---

# 🧠 How It Works

```
User
   │
   ▼
Express API
   │
   ▼
LangChain Agent
   │
   ├───────────────┐
   ▼               ▼
GetMenuTool   UpdateMenuTool
   │               │
   └──────┬────────┘
          ▼
      MongoDB
          │
          ▼
 Gemini generates final response
```

---

# 📌 Current Progress

✅ Node.js backend created

✅ MongoDB connected

✅ Menu schema created

✅ Database seeded

✅ LangChain integrated

✅ Google Gemini integrated

✅ Get Menu Tool implemented

✅ Update Menu Tool implemented

✅ AI Tool Calling working

✅ APIs tested in Postman

---

# 🔜 Upcoming Features

* LangGraph Integration
* Memory Support
* Multi-Agent Workflow
* Order Management
* Customer Interaction
* Reservation System
* Bill Generation
* Admin Dashboard

---

# 👨‍💻 Author

**Avinash Mutum**

Passionate about AI, LLMs, LangChain, LangGraph, RAG, MCP, and Full-Stack Development.

---

## ⭐ If you found this project useful, consider giving it a Star!
