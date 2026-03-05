# ApartHub - Apartment Rental Platform for Bangladesh

A modern, responsive apartment rental website built with React and Tailwind CSS. This platform enables users to sign up as renters or landlords, browse apartments, make bookings, communicate via messaging, and rate each other.

## 🚀 Features

### User Management
- **Dual User Types**: Sign up as Renter or Landlord
- **Email Authentication**: Simple email-based login system
- **User Profiles**: Detailed profiles with ratings and reviews
- **Two-Way Ratings**: Both renters and landlords can rate each other

### Apartment Management
- **Create Listings**: Landlords can post apartments with:
  - Title, location, price, bedrooms, bathrooms, area
  - Detailed descriptions and facilities
  - Image support
- **Advanced Search & Filter**: Find apartments by location, price range, and number of rooms
- **Detailed Property Pages**: Complete apartment information with landlord details

### Booking System
- **Rental Requests**: Renters can request bookings with date selection
- **Accept/Reject**: Landlords can review and approve/reject booking requests
- **Status Tracking**: Monitor booking status (pending, accepted, rejected, completed)

### Messaging System
- **Real-Time Chat**: Direct messaging between renters and landlords
- **Conversation History**: Access past conversations
- **Message Timestamps**: Know when messages were sent

### Review & Rating System
- **5-Star Rating**: Rate experiences on a 5-star scale
- **Detailed Reviews**: Add comments about your experience
- **Overall Ratings**: View average ratings on user profiles
- **Review Count**: See how many reviews each user has

### Dashboards
**Landlord Dashboard:**
- View all listings with statistics
- Create new apartment listings
- Manage booking requests
- Track apartment views

**Renter Dashboard:**
- View your booking requests
- Save favorite apartments
- Leave reviews after rentals
- Track your rating

## 📋 Pages

- **Homepage**: Featured listings and platform overview
- **Listings Page**: Search and filter apartments
- **Property Details**: Full apartment information and booking
- **Landlord Dashboard**: Manage listings and bookings
- **Renter Dashboard**: Manage requests and saved apartments
- **Messages**: Communication hub
- **User Profiles**: View reviews and ratings
- **Reviews**: Leave and view user reviews

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd apartment-rental-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - Visit `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 🔐 Demo Accounts

Test the application with these demo accounts:

**Landlord Account:**
- Email: `kamal@email.com`
- Type: Landlord

**Renter Account:**
- Email: `riyad@email.com`
- Type: Renter

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones

## 🎨 Technology Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📦 Project Structure

```
apartment-rental-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── ApartmentRentalApp.jsx
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── .gitignore
```

## 🚀 Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `build`

## 💡 Usage Guide

### For Renters
1. Sign up as a renter
2. Browse apartments using search and filters
3. View apartment details and landlord information
4. Send booking requests with your desired dates
5. Message landlords to ask questions
6. Leave reviews after rental completion

### For Landlords
1. Sign up as a landlord
2. Create apartment listings with details
3. View booking requests from renters
4. Accept or reject rental requests
5. Communicate with renters via messaging
6. View your profile ratings and reviews

## 🔄 State Management

The application uses React's built-in `useState` hook for state management. All data is stored in component state, making it suitable for:
- Learning and development
- Small-scale deployment
- Demo purposes

For production, consider integrating:
- Backend API (Node.js, Django, etc.)
- Database (MongoDB, PostgreSQL, etc.)
- Authentication system (JWT, OAuth, etc.)

## 🎯 Future Enhancements

- Payment integration
- Advanced image gallery
- Google Maps integration
- Email notifications
- Admin panel
- Analytics dashboard
- Multi-language support
- Dark mode
- Verification badges
- Transaction history

## 📞 Support

For questions or issues, please create an issue in the repository.

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ for Bangladesh**
