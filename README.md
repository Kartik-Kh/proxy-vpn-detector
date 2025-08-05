# 🛡️ Proxy & VPN Detector

A modern web application that detects proxy and VPN connections from IP addresses using advanced CIDR range checking and WHOIS lookups.

![Proxy VPN Detector](https://img.shields.io/badge/Status-Active-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18+-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🔍 **Real-time IP Detection** - Instant analysis of IP addresses
- 🛡️ **CIDR Range Checking** - Advanced proxy/VPN detection using IP ranges
- 📊 **WHOIS Information** - Detailed registration and geographic data
- 🎨 **Modern UI** - Beautiful, responsive design with gradient themes
- ⚡ **Fast Response** - Optimized backend with efficient algorithms
- 📱 **Mobile Friendly** - Fully responsive across all devices
- ✅ **Input Validation** - Real-time IP address format validation

## 🚀 Demo

Enter any IP address (e.g., `8.8.8.8`) to see:
- ✅ **ORIGINAL** - Clean IP addresses
- 🚫 **PROXY/VPN** - Detected proxy or VPN connections
- 📋 **WHOIS Data** - Registrar, creation date, and country information

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **ip-cidr** - CIDR range checking
- **whois-json** - WHOIS data retrieval
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **Modern CSS** - Custom styling with CSS variables
- **Responsive Design** - Mobile-first approach

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### 1. Clone the Repository
\`\`\`bash
git clone https://github.com/Kartik-Kh/proxy-vpn-detector.git
cd proxy-vpn-detector
\`\`\`

### 2. Backend Setup
\`\`\`bash
cd backend
npm install
\`\`\`

Create a \`.env\` file in the backend directory:
\`\`\`env
PORT=5000
\`\`\`

### 3. Frontend Setup
\`\`\`bash
cd ../frontend
npm install
\`\`\`

Create a \`.env\` file in the frontend directory:
\`\`\`env
VITE_API_BASE_URL=http://localhost:5000
\`\`\`

## 🚀 Running the Application

### Development Mode

**Start Backend Server:**
\`\`\`bash
cd backend
node src/server.js
\`\`\`
Backend runs on: http://localhost:5000

**Start Frontend Server:**
\`\`\`bash
cd frontend
npm run dev
\`\`\`
Frontend runs on: http://localhost:5173

### Production Build

**Build Frontend:**
\`\`\`bash
cd frontend
npm run build
\`\`\`

## 📁 Project Structure

\`\`\`
proxy-vpn-detector/
├── backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── vpn_ranges.json     # VPN/Proxy IP ranges
│   │   ├── routes/
│   │   │   └── detect.js           # Detection API endpoint
│   │   ├── services/
│   │   │   ├── cidrCheck.js        # CIDR range validation
│   │   │   └── whoisService.js     # WHOIS data retrieval
│   │   ├── app.js                  # Express app configuration
│   │   └── server.js               # Server entry point
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LookupForm.jsx      # IP input form
│   │   │   └── ResultCard.jsx      # Results display
│   │   ├── pages/
│   │   │   └── DetectPage.jsx      # Main detection page
│   │   ├── App.jsx                 # Root component
│   │   ├── App.css                 # Component styles
│   │   ├── index.css               # Global styles
│   │   └── main.jsx                # React entry point
│   ├── index.html
│   ├── package.json
│   └── .env
├── .gitignore
└── README.md
\`\`\`

## 🔧 API Endpoints

### POST /api/detect
Detects if an IP address is a proxy or VPN.

**Request:**
\`\`\`json
{
  "ip": "8.8.8.8"
}
\`\`\`

**Response:**
\`\`\`json
{
  "ip": "8.8.8.8",
  "verdict": "ORIGINAL",
  "whois": {
    "registrar": "Example Registrar",
    "created": "2025-05-08",
    "country": "India"
  }
}
\`\`\`

## 🎨 Features Showcase

- **🌈 Gradient Design** - Modern purple-to-blue gradient background
- **💫 Smooth Animations** - Hover effects and transitions
- **🎯 Smart Validation** - Real-time IP format checking
- **📊 Data Visualization** - Clean, organized results display
- **⚡ Loading States** - User-friendly loading indicators
- **🚀 Performance** - Optimized for speed and efficiency

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Thanks to the open-source community for the amazing libraries
- CIDR range data sources for VPN/Proxy detection
- Modern web design inspiration

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact: kartikkhorwal001@gmail.com

---

⭐ **Star this repository if you found it helpful!**
