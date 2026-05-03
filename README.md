# 💰 Finance Tracker - Frontend

Welcome to the **Finance Tracker** frontend repository! This is a comprehensive React-based application designed to help users track their income, expenses, and overall financial health.

---

## 🚀 Live Links

> [!IMPORTANT]  
> 🔗 **Project Live Link:** [https://finance-tracker-22da0.web.app/](https://finance-tracker-22da0.web.app/)
> 
> 🔗 **Backend Github Link:** [https://github.com/ekra024/finance-project-backend](https://github.com/ekra024/finance-project-backend)
>
> *(The backend link is required for the frontend to communicate with the database and authentication services)*

---

## ✨ Features

- **Secure Authentication:** Powered by Firebase Auth.
- **Dashboard Overview:** Visual representation of total income, expenses, and current balance.
- **Transaction Management:** Add, withdraw, and track your financial transactions.
- **Real-time Updates:** Seamlessly interacts with the backend for real-time balance calculations.
- **Modern UI/UX:** Clean, intuitive, and responsive design with SweetAlert2 notifications.

## 🛠️ Technology Stack

- **React:** Frontend library (Vite)
- **Firebase:** Authentication & Hosting
- **Axios:** API communication
- **React Router:** Navigation
- **SweetAlert2:** Beautiful popups and alerts

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in the `frontend` root directory and add your Firebase and API configuration:
   ```env
   VITE_apiKey="your_api_key"
   VITE_authDomain="your_auth_domain"
   VITE_projectId="your_project_id"
   VITE_storageBucket="your_storage_bucket"
   VITE_messagingSenderId="your_messaging_sender_id"
   VITE_appId="your_app_id"
   VITE_API_URL="https://backend-sigma-flame-93.vercel.app/api"
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 📂 Folder Structure

- `/src/components` - Reusable UI components
- `/src/pages` - Main application pages (Dashboard, Login, Register)
- `/src/context` - React Context for state management (AuthContext)
- `/src/services` - API service configuration (Axios interceptors)
- `/src/config` - Firebase and other configurations

---
Built with ❤️ for better financial management!
