# 🚀 ApartHub - Complete Setup Guide

## Quick Start (3 Steps)

### Step 1: Extract the ZIP file
```bash
unzip apartment-rental-app.zip
cd apartment-rental-app
```

### Step 2: Install dependencies
```bash
npm install
```

### Step 3: Start the development server
```bash
npm start
```

The application will automatically open at `http://localhost:3000`

---

## Detailed Installation Guide

### System Requirements
- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **OS**: Windows, macOS, or Linux

### Check Node.js Installation
```bash
node --version
npm --version
```

### Complete Installation Steps

#### 1. Extract Project Files
```bash
unzip apartment-rental-app.zip
cd apartment-rental-app
```

#### 2. Install Dependencies
```bash
npm install
```

This will install:
- React 18
- Tailwind CSS
- Lucide React Icons
- All required dev dependencies

Installation may take 2-5 minutes depending on your internet speed.

#### 3. Start Development Server
```bash
npm start
```

The app will open automatically in your default browser at `http://localhost:3000`

#### 4. Build for Production
```bash
npm run build
```

This creates an optimized build in the `build/` folder, ready for deployment.

---

## 🔑 Demo Account Credentials

### Login as Landlord
- **Email**: `kamal@email.com`
- **Role**: Landlord (manage properties)
- **Status**: Has 2 active listings

### Login as Renter
- **Email**: `riyad@email.com`
- **Role**: Renter (browse and book apartments)
- **Status**: Has made booking requests

### Test Both Accounts
It's recommended to:
1. Open two browser windows/tabs
2. Login to one as a landlord
3. Login to another as a renter
4. Test messaging and booking features between accounts

---

## 📁 Project Structure

```
apartment-rental-app/
│
├── public/
│   └── index.html              # Main HTML file
│
├── src/
│   ├── components/
│   │   └── ApartmentRentalApp.jsx    # Main application component
│   ├── App.js                  # App wrapper
│   ├── index.js                # React DOM entry point
│   └── index.css               # Global styles + Tailwind
│
├── package.json                # Project dependencies
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── README.md                   # Project documentation
├── .gitignore                  # Git ignore rules
└── SETUP_GUIDE.md             # This file
```

---

## 🎨 Key Features to Explore

### 1. User Authentication
- Click "Sign Up" to create a new account
- Choose between "Renter" or "Landlord"
- Login with demo accounts to test existing data

### 2. Browse Apartments
- Go to "Search" in the navigation
- Use filters: location, price range, number of bedrooms
- Click on any apartment for details

### 3. Landlord Features (Login as kamal@email.com)
- Create new listings via "Dashboard"
- View booking requests from renters
- Accept or reject rental requests
- Check your rating and reviews

### 4. Renter Features (Login as riyad@email.com)
- Browse available apartments
- Request bookings with dates
- Save favorite apartments
- Message landlords
- Leave reviews after rental

### 5. Messaging System
- Click "Messages" to see conversations
- Send messages to other users
- Each message shows timestamp

### 6. Reviews & Ratings
- View ratings on user profiles
- Leave reviews after completed rentals
- Rate on a 5-star scale

---

## 🛠️ Troubleshooting

### Issue: Port 3000 Already in Use
**Solution**: Kill the process using port 3000 or use a different port:
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows (PowerShell)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
PORT=3001 npm start
```

### Issue: Dependencies Installation Fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Tailwind CSS Not Applied
**Solution**: 
```bash
# Restart the development server
npm start
```

### Issue: Application Won't Start
**Solution**:
1. Check Node.js version: `node --version`
2. Ensure all dependencies are installed: `npm install`
3. Check for errors in the console
4. Try clearing the build: `rm -rf node_modules && npm install`

---

## 📦 Available Scripts

### Development
```bash
npm start
```
Runs the app in development mode. Open http://localhost:3000

### Production Build
```bash
npm run build
```
Builds the app for production in the `build` folder.

### Testing
```bash
npm test
```
Launches the test runner in interactive mode.

### Eject Configuration
```bash
npm run eject
```
⚠️ **Warning**: This is a one-way operation. Once you eject, you can't go back!

---

## 🌐 Deployment Guide

### Deploy to Vercel (Recommended)

1. **Create a GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Done!** Your app is live at your Vercel URL

### Deploy to Netlify

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Visit https://app.netlify.com/drop
   - Drag and drop the `build` folder
   - Your app is now live!

### Deploy to Heroku

1. **Create a `Procfile`**
   ```
   web: npm start
   ```

2. **Deploy**
   ```bash
   heroku create your-app-name
   git push heroku main
   heroku open
   ```

### Deploy to AWS Amplify

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Click "New App" → "Host Web App"
   - Select GitHub
   - Choose your repository

2. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `build`

3. **Deploy** - Done automatically!

---

## 📝 Environment Variables (For Future)

Create a `.env` file in the root directory for environment variables:

```env
REACT_APP_API_URL=https://your-api.com
REACT_APP_MAX_UPLOAD_SIZE=5000000
```

Access in your code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

---

## 🔄 Backend Integration (Next Steps)

Currently, the app uses React state for data. To connect a real backend:

### 1. Create Backend API
- Node.js + Express
- Python + Django/Flask
- Any backend framework

### 2. Replace State with API Calls
```javascript
// Example with fetch
const [apartments, setApartments] = useState([]);

useEffect(() => {
  fetch('/api/apartments')
    .then(res => res.json())
    .then(data => setApartments(data));
}, []);
```

### 3. Setup Authentication
- JWT tokens
- OAuth 2.0
- Session management

### 4. Database
- MongoDB
- PostgreSQL
- MySQL

---

## 📚 Learning Resources

- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **JavaScript**: https://javascript.info
- **Web Development**: https://developer.mozilla.org

---

## 🤝 Contributing

Want to improve this project?

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Commit your changes: `git commit -m 'Add some AmazingFeature'`
4. Push to the branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📞 Support & Contact

- **Issues**: Create an issue on GitHub
- **Questions**: Check the README.md
- **Suggestions**: Open a discussion

---

## ✅ Checklist for First Time Users

- [ ] Extract the ZIP file
- [ ] Install Node.js if not already installed
- [ ] Run `npm install`
- [ ] Run `npm start`
- [ ] Browser opens automatically
- [ ] Login with demo account
- [ ] Explore all features
- [ ] Create your own account
- [ ] Test messaging
- [ ] Leave reviews

---

## 🎉 You're All Set!

The ApartHub application is now running on your machine. Enjoy exploring and testing the features!

For more information, refer to the main README.md file.

**Happy coding! 🚀**
