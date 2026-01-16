# AI-Powered RFP Management System

An end-to-end AI-driven system to manage Request For Proposals (RFPs), receive vendor responses via email, parse them using AI, and compare proposals.

---

##  Features

- Create and manage RFPs
- Manage vendors
- Receive vendor responses
- Store raw vendor emails
- AI-based parsing of vendor emails
- Extract price, timeline, and scope
- Normalize price values
- Save parsed data to MongoDB
- Compare vendor proposals

---

##  Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- OpenAI API
- Nodemailer
- dotenv

### Frontend
- React (Vite)

---

##  Project Structure


rfp-ai-system/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   └── src/
│
└── README.md


---

##  Environment Variables

Create a .env file inside backend/:


PORT=5000
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password


---

## ▶ Running the Project

### Backend


cd backend
npm install
npm run dev


Backend runs on:

http://localhost:5000


---

### Frontend


cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173


---

##  API Endpoints

### RFP

POST /api/rfps
GET  /api/rfps


### Vendors

POST /api/vendors
GET  /api/vendors


### Vendor Responses

POST /api/vendor-responses
GET  /api/vendor-responses
POST /api/vendor-responses/:id/parse
GET  /api/vendor-responses/compare/:rfpId


---

##  AI Parsing Flow

1. Vendor email is saved as rawEmail
2. AI extracts:
   - Price
   - Timeline
   - Scope
3. Price is normalized (₹ removed, commas removed)
4. Parsed data is stored in MongoDB

---

##  Sample Parsed Output


{
  "price": 4000000,
  "timeline": "45 days",
  "scope": ["React", "Node.js"]
}


---

## 🏁 Assignment Status

✔ Backend APIs implemented  
✔ MongoDB integration completed  
✔ AI parsing working successfully  
✔ Data stored and retrievable  
✔ Proposal comparison available  

---

## Notes

- AI parsing is triggered using:

POST /api/vendor-responses/:id/parse

- Ensure rawEmail exists before parsing
- Ensure OpenAI API key is valid

---

##  Author

Shashank M