# Bangalore Pincode Explorer 📍

A premium full-stack application to explore Bangalore (Bengaluru) pincodes and areas. Search for area names by pincode or find pincodes for specific areas in the Garden City.

## ✨ Features

- **Pincode ↔ Area Search**: Search by 6-digit pincode or area name.
- **Premium UI**: Modern glassmorphism design with smooth animations.
- **Responsive**: Works perfectly on mobile, tablet, and desktop.
- **Fast Search**: Instant results as you type.
- **Location Insights**: Displays latitude and longitude for each area.

## 🚀 Tech Stack

- **Frontend**: React.js, Vite, Framer Motion (Animations), Lucide React (Icons), Vanilla CSS.
- **Backend**: Node.js, Express.js.
- **Data Source**: Custom Bangalore postal dataset (CSV).

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/bangalore-pincode-explorer.git
cd bangalore-pincode-explorer
```

### 2. Setup the Server
```bash
cd server
npm install
node index.js
```
The server will run on `http://localhost:5000`.

### 3. Setup the Client
```bash
cd ../client
npm install
npm run dev
```
The client will run on `http://localhost:5173`.

## 📁 Project Structure

```text
bangalore-pincode-explorer/
├── client/              # React frontend (Vite)
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── App.jsx      # Main application logic
│   │   └── index.css    # Global styles & design system
├── server/              # Express backend
│   ├── data/            # Pincode dataset (CSV)
│   ├── index.js         # API server
└── README.md
```

## 📸 Preview
*(Add screenshots here)*

---
Built with ❤️ for Bangalore.
