import React, { useState, useEffect } from 'react';
import {
  Home,
  MapPin,
  TrendingUp,
  Search,
  Heart,
  MessageCircle,
  Star,
  Users,
  LogOut,
  Menu,
  X,
  Plus,
  Filter,
  ChevronRight,
  Bed,
  Bath,
  Ruler,
  Wifi,
  UtensilsCrossed,
  ParkingCircle,
  Zap,
  Phone,
  Mail,
  Clock,
  AlertCircle,
  Send,
  Reply,
  Settings,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  DollarSign,
  Calendar,
  User,
  LogIn,
  BookOpen,
  Award,
  TrendingDown
} from 'lucide-react';

const ApartmentRentalApp = () => {
  // ==================== STATE MANAGEMENT ====================
  const [currentUser, setCurrentUser] = useState(null);
  const [userType, setUserType] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [signupUserType, setSignupUserType] = useState('renter');
  const [formData, setFormData] = useState({});

  // Apartments Data
  const [apartments, setApartments] = useState([
    {
      id: 1,
      landlordId: 1,
      title: 'Luxurious Apartment in Dhanmondi',
      price: 45000,
      location: 'Dhanmondi, Dhaka',
      coordinates: [23.7632, 90.3657],
      rooms: 2,
      bathrooms: 2,
      area: 1200,
      description: 'Beautiful 2-bedroom apartment with modern furnishings and excellent natural light.',
      facilities: ['WiFi', 'Air Conditioning', 'Parking', 'Kitchen'],
      images: ['🏢', '🛋️', '🪟'],
      posted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      views: 342,
      favorites: 45,
    },
    {
      id: 2,
      landlordId: 1,
      title: 'Cozy Studio in Gulshan',
      price: 28000,
      location: 'Gulshan, Dhaka',
      coordinates: [23.8103, 90.4142],
      rooms: 1,
      bathrooms: 1,
      area: 600,
      description: 'Compact studio perfect for professionals. Close to restaurants and shopping.',
      facilities: ['WiFi', 'Kitchen', 'Air Conditioning'],
      images: ['🏢', '🛏️'],
      posted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      views: 218,
      favorites: 28,
    },
    {
      id: 3,
      landlordId: 2,
      title: 'Family House in Banani',
      price: 65000,
      location: 'Banani, Dhaka',
      coordinates: [23.8340, 90.4170],
      rooms: 3,
      bathrooms: 3,
      area: 1800,
      description: 'Spacious 3-bedroom house with garden. Perfect for families.',
      facilities: ['WiFi', 'Garden', 'Parking', 'Kitchen', 'Electricity'],
      images: ['🏠', '🌳', '🛏️'],
      posted: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      views: 512,
      favorites: 67,
    },
    {
      id: 4,
      landlordId: 2,
      title: 'Modern Flat in Mirpur',
      price: 35000,
      location: 'Mirpur, Dhaka',
      coordinates: [23.8203, 90.3646],
      rooms: 2,
      bathrooms: 2,
      area: 900,
      description: 'Recently renovated apartment with contemporary design.',
      facilities: ['WiFi', 'Air Conditioning', 'Kitchen'],
      images: ['🏢', '💡'],
      posted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      views: 156,
      favorites: 12,
    },
  ]);

  // Users Data
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Kamal Ahmed',
      email: 'kamal@email.com',
      type: 'landlord',
      phone: '+880 1700 123456',
      rating: 4.7,
      reviews: 12,
      totalListings: 2,
      joinDate: '2023-01-15',
      bio: 'Professional property manager with 5 years experience',
    },
    {
      id: 2,
      name: 'Fatima Khan',
      email: 'fatima@email.com',
      type: 'landlord',
      phone: '+880 1800 654321',
      rating: 4.9,
      reviews: 8,
      totalListings: 1,
      joinDate: '2023-06-20',
      bio: 'Trusted landlord committed to customer satisfaction',
    },
    {
      id: 3,
      name: 'Riyad Hassan',
      email: 'riyad@email.com',
      type: 'renter',
      phone: '+880 1900 111111',
      rating: 4.5,
      reviews: 5,
      joinDate: '2023-11-10',
    },
  ]);

  // Messages Data
  const [messages, setMessages] = useState([
    {
      id: 1,
      senderId: 3,
      receiverId: 1,
      apartmentId: 1,
      content: 'Hi, is this apartment still available?',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true,
    },
    {
      id: 2,
      senderId: 1,
      receiverId: 3,
      apartmentId: 1,
      content: 'Yes, it is! Would you like to schedule a viewing?',
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
      read: true,
    },
  ]);

  // Bookings/Rental Requests Data
  const [bookings, setBookings] = useState([
    {
      id: 1,
      renterId: 3,
      landlordId: 1,
      apartmentId: 1,
      status: 'completed',
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      totalRent: 90000,
    },
    {
      id: 2,
      renterId: 3,
      landlordId: 2,
      apartmentId: 3,
      status: 'pending',
      startDate: '2025-03-01',
      endDate: '2025-12-31',
      totalRent: 650000,
    },
  ]);

  // Reviews Data
  const [reviews, setReviews] = useState([
    {
      id: 1,
      fromUserId: 3,
      toUserId: 1,
      apartmentId: 1,
      rating: 4.5,
      comment: 'Great landlord, apartment was clean and well-maintained.',
      timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
    {
      id: 2,
      fromUserId: 1,
      toUserId: 3,
      apartmentId: 1,
      rating: 4.0,
      comment: 'Responsible tenant, no issues during rental.',
      timestamp: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    },
  ]);

  // Favorites
  const [favorites, setFavorites] = useState([]);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    minPrice: 0,
    maxPrice: 100000,
    rooms: null,
  });

  // ==================== UTILITY FUNCTIONS ====================

  const getUserById = (id) => users.find((u) => u.id === id);

  const getApartmentById = (id) => apartments.find((a) => a.id === id);

  const getMessagesForUser = (userId) =>
    messages.filter((m) => m.senderId === userId || m.receiverId === userId);

  const getConversation = (userId1, userId2) =>
    messages.filter(
      (m) =>
        (m.senderId === userId1 && m.receiverId === userId2) ||
        (m.senderId === userId2 && m.receiverId === userId1)
    );

  const calculateAverageRating = (userId) => {
    const userReviews = reviews.filter((r) => r.toUserId === userId);
    if (userReviews.length === 0) return 0;
    return (
      userReviews.reduce((acc, r) => acc + r.rating, 0) / userReviews.length
    ).toFixed(1);
  };

  const filteredApartments = apartments.filter((apt) => {
    const matchesSearch =
      searchQuery === '' ||
      apt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      filters.location === '' ||
      apt.location.toLowerCase().includes(filters.location.toLowerCase());

    const matchesPrice =
      apt.price >= filters.minPrice && apt.price <= filters.maxPrice;

    const matchesRooms =
      filters.rooms === null || apt.rooms === parseInt(filters.rooms);

    return matchesSearch && matchesLocation && matchesPrice && matchesRooms;
  });

  const getUserApartments = (userId) =>
    apartments.filter((apt) => apt.landlordId === userId);

  const getUserBookings = (userId) =>
    bookings.filter((b) => b.renterId === userId || b.landlordId === userId);

  // ==================== AUTHENTICATION ====================

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find((u) => u.email === formData.email);
    if (user) {
      setCurrentUser(user);
      setUserType(user.type);
      setShowLoginModal(false);
      setFormData({});
      setCurrentPage('home');
    } else {
      alert('User not found');
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const newUser = {
      id: users.length + 1,
      name: formData.name,
      email: formData.email,
      type: signupUserType,
      phone: formData.phone || '',
      rating: 5,
      reviews: 0,
      totalListings: signupUserType === 'landlord' ? 0 : undefined,
      joinDate: new Date().toISOString().split('T')[0],
      bio: formData.bio || '',
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setUserType(signupUserType);
    setShowSignupModal(false);
    setFormData({});
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserType(null);
    setCurrentPage('home');
  };

  // ==================== NAVIGATION ====================

  const Nav = () => (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Home className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">ApartHub</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {currentUser ? (
              <>
                <button
                  onClick={() => setCurrentPage('listings')}
                  className="text-gray-600 hover:text-gray-900 transition"
                >
                  Search
                </button>
                {currentUser.type === 'landlord' && (
                  <button
                    onClick={() => setCurrentPage('landlord-dashboard')}
                    className="text-gray-600 hover:text-gray-900 transition"
                  >
                    Dashboard
                  </button>
                )}
                {currentUser.type === 'renter' && (
                  <button
                    onClick={() => setCurrentPage('renter-dashboard')}
                    className="text-gray-600 hover:text-gray-900 transition"
                  >
                    My Requests
                  </button>
                )}
                <button
                  onClick={() => setCurrentPage('messages')}
                  className="relative text-gray-600 hover:text-gray-900 transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  {getMessagesForUser(currentUser.id).length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {getMessagesForUser(currentUser.id).length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setCurrentPage('profile')}
                  className="text-gray-600 hover:text-gray-900 transition"
                >
                  <User className="w-5 h-5" />
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                >
                  Login
                </button>
                <button
                  onClick={() => setShowSignupModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            {currentUser ? (
              <>
                <button
                  onClick={() => {
                    setCurrentPage('listings');
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100"
                >
                  Search
                </button>
                {currentUser.type === 'landlord' && (
                  <button
                    onClick={() => {
                      setCurrentPage('landlord-dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    Dashboard
                  </button>
                )}
                {currentUser.type === 'renter' && (
                  <button
                    onClick={() => {
                      setCurrentPage('renter-dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100"
                  >
                    My Requests
                  </button>
                )}
                <button
                  onClick={() => {
                    setCurrentPage('messages');
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-gray-600 hover:bg-gray-100"
                >
                  Messages
                </button>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setShowLoginModal(true);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-blue-600 hover:bg-blue-50"
                >
                  Login
                </button>
                <button
                  onClick={() => {
                    setShowSignupModal(true);
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-blue-600 hover:bg-blue-50"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );

  // ==================== MODAL COMPONENTS ====================

  const LoginModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Login</h2>
          <button
            onClick={() => setShowLoginModal(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email || ''}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="your@email.com"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Login
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={() => {
              setShowLoginModal(false);
              setShowSignupModal(true);
            }}
            className="text-blue-600 hover:underline"
          >
            Sign up
          </button>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-2">Demo Accounts:</p>
          <p className="text-xs text-gray-600 mb-1">
            <strong>Landlord:</strong> kamal@email.com
          </p>
          <p className="text-xs text-gray-600">
            <strong>Renter:</strong> riyad@email.com
          </p>
        </div>
      </div>
    </div>
  );

  const SignupModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
          <button
            onClick={() => setShowSignupModal(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setSignupUserType('renter')}
            className={`flex-1 py-2 rounded-lg font-medium transition ${
              signupUserType === 'renter'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            I'm a Renter
          </button>
          <button
            onClick={() => setSignupUserType('landlord')}
            className={`flex-1 py-2 rounded-lg font-medium transition ${
              signupUserType === 'landlord'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            I'm a Landlord
          </button>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={formData.name || ''}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email || ''}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone (Optional)
            </label>
            <input
              type="tel"
              value={formData.phone || ''}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="+880 1234567890"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Create Account
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <button
            onClick={() => {
              setShowSignupModal(false);
              setShowLoginModal(true);
            }}
            className="text-blue-600 hover:underline"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );

  // ==================== PAGE COMPONENTS ====================

  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Your Perfect <span className="text-blue-600">Apartment</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover the best apartments in Bangladesh. Whether you're looking to rent or lease your property, ApartHub
            makes it simple and secure.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-2 flex gap-2 mb-8">
            <input
              type="text"
              placeholder="Search location, apartment name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 outline-none text-gray-700"
            />
            <button
              onClick={() => setCurrentPage('listings')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2 font-medium"
            >
              <Search className="w-5 h-5" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-4 shadow">
              <div className="text-2xl font-bold text-blue-600">{apartments.length}</div>
              <div className="text-sm text-gray-600">Active Listings</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <div className="text-2xl font-bold text-green-600">{users.filter((u) => u.type === 'landlord').length}</div>
              <div className="text-sm text-gray-600">Landlords</div>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <div className="text-2xl font-bold text-purple-600">{users.filter((u) => u.type === 'renter').length}</div>
              <div className="text-sm text-gray-600">Renters</div>
            </div>
          </div>
        </div>

        {/* Featured Listings */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Listings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {apartments.slice(0, 4).map((apt) => (
              <div
                key={apt.id}
                onClick={() => setCurrentPage(`apartment-${apt.id}`)}
                className="bg-white rounded-lg overflow-hidden shadow hover:shadow-xl transition cursor-pointer group"
              >
                <div className="h-40 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-4xl overflow-hidden relative group-hover:scale-105 transition">
                  {apt.images[0]}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-2 line-clamp-1">{apt.title}</h3>
                  <div className="flex items-center gap-1 text-gray-500 mb-3 text-sm">
                    <MapPin className="w-4 h-4" />
                    {apt.location}
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-2xl font-bold text-blue-600">৳{(apt.price / 1000).toFixed(0)}k</div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setFavorites(
                          favorites.includes(apt.id)
                            ? favorites.filter((f) => f !== apt.id)
                            : [...favorites, apt.id]
                        );
                      }}
                      className={`p-2 rounded-lg transition ${
                        favorites.includes(apt.id)
                          ? 'bg-red-100 text-red-600'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Heart className="w-5 h-5" fill={favorites.includes(apt.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white rounded-lg p-8 shadow text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Easy Search</h3>
            <p className="text-gray-600">Find apartments with advanced filtering by location, price, and features</p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Safe Connection</h3>
            <p className="text-gray-600">Connect directly with verified landlords and renters on our platform</p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Trusted Reviews</h3>
            <p className="text-gray-600">Read verified reviews and ratings from real users</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!currentUser && (
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-blue-100 mb-8">Join ApartHub and find your next home or list your property today</p>
            <button
              onClick={() => setShowSignupModal(true)}
              className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition font-bold inline-block"
            >
              Sign Up Now
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const ListingsPage = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Find Your Apartment</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow sticky top-20">
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="Search location..."
                    value={filters.location}
                    onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => setFilters({ ...filters, minPrice: parseInt(e.target.value) || 0 })}
                      className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) || 100000 })}
                      className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                  <select
                    value={filters.rooms || ''}
                    onChange={(e) => setFilters({ ...filters, rooms: e.target.value ? parseInt(e.target.value) : null })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Any</option>
                    <option value="1">1 Bedroom</option>
                    <option value="2">2 Bedrooms</option>
                    <option value="3">3 Bedrooms</option>
                    <option value="4">4+ Bedrooms</option>
                  </select>
                </div>

                <button
                  onClick={() =>
                    setFilters({ location: '', minPrice: 0, maxPrice: 100000, rooms: null })
                  }
                  className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm font-medium"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>

          {/* Listings */}
          <div className="lg:col-span-3">
            <div className="mb-4 text-sm text-gray-600">
              Showing {filteredApartments.length} apartments
            </div>

            {filteredApartments.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center shadow">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">No apartments found</h3>
                <p className="text-gray-600">Try adjusting your filters or search criteria</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredApartments.map((apt) => (
                  <div
                    key={apt.id}
                    className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition cursor-pointer group"
                  >
                    <div
                      onClick={() => setCurrentPage(`apartment-${apt.id}`)}
                      className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-5xl overflow-hidden relative group-hover:scale-105 transition"
                    >
                      {apt.images[0]}
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{apt.title}</h3>

                      <div className="flex items-center gap-1 text-gray-500 mb-4 text-sm">
                        <MapPin className="w-4 h-4" />
                        {apt.location}
                      </div>

                      <div className="grid grid-cols-3 gap-2 mb-4 py-3 border-y border-gray-200">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-600 text-sm">
                            <Bed className="w-4 h-4" />
                            {apt.rooms}
                          </div>
                          <div className="text-xs text-gray-500">Beds</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-600 text-sm">
                            <Bath className="w-4 h-4" />
                            {apt.bathrooms}
                          </div>
                          <div className="text-xs text-gray-500">Baths</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-600 text-sm">
                            <Ruler className="w-4 h-4" />
                            {apt.area}
                          </div>
                          <div className="text-xs text-gray-500">sqft</div>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{apt.description}</p>

                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-3xl font-bold text-blue-600">৳{(apt.price / 1000).toFixed(0)}k</div>
                          <div className="text-xs text-gray-500">per month</div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setCurrentPage(`apartment-${apt.id}`)}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm"
                          >
                            View
                          </button>
                          <button
                            onClick={() =>
                              setFavorites(
                                favorites.includes(apt.id)
                                  ? favorites.filter((f) => f !== apt.id)
                                  : [...favorites, apt.id]
                              )
                            }
                            className={`p-2 rounded-lg transition ${
                              favorites.includes(apt.id)
                                ? 'bg-red-100 text-red-600'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            <Heart className="w-5 h-5" fill={favorites.includes(apt.id) ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const ApartmentDetailsPage = ({ apartmentId }) => {
    const apt = getApartmentById(apartmentId);
    const landlord = getUserById(apt.landlordId);
    const landlordRating = calculateAverageRating(apt.landlordId);
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [bookingData, setBookingData] = useState({ startDate: '', endDate: '' });

    if (!apt) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Apartment not found</p>
        </div>
      );
    }

    const handleBooking = () => {
      if (!currentUser) {
        setShowLoginModal(true);
        return;
      }
      if (currentUser.type !== 'renter') {
        alert('Only renters can book apartments');
        return;
      }

      const newBooking = {
        id: bookings.length + 1,
        renterId: currentUser.id,
        landlordId: apt.landlordId,
        apartmentId: apt.id,
        status: 'pending',
        startDate: bookingData.startDate,
        endDate: bookingData.endDate,
        totalRent: 0,
      };
      setBookings([...bookings, newBooking]);
      alert('Booking request sent! The landlord will review your request.');
      setShowBookingForm(false);
      setBookingData({ startDate: '', endDate: '' });
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => setCurrentPage('listings')}
            className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back to listings
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Images and Details */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg overflow-hidden shadow-lg mb-6">
                <div className="h-96 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-9xl">
                  {apt.images[0]}
                </div>

                <div className="p-6">
                  <h1 className="text-3xl font-bold text-gray-900 mb-3">{apt.title}</h1>

                  <div className="flex items-center gap-2 text-gray-600 mb-6">
                    <MapPin className="w-5 h-5" />
                    {apt.location}
                  </div>

                  <div className="grid grid-cols-4 gap-4 py-6 border-y border-gray-200 mb-6">
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Bed className="w-5 h-5" />
                        {apt.rooms}
                      </div>
                      <div className="text-sm text-gray-500">Bedrooms</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Bath className="w-5 h-5" />
                        {apt.bathrooms}
                      </div>
                      <div className="text-sm text-gray-500">Bathrooms</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Ruler className="w-5 h-5" />
                        {apt.area}
                      </div>
                      <div className="text-sm text-gray-500">Square Feet</div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Eye className="w-5 h-5" />
                        {apt.views}
                      </div>
                      <div className="text-sm text-gray-500">Views</div>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
                  <p className="text-gray-600 mb-6">{apt.description}</p>

                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Facilities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {apt.facilities.map((facility) => (
                      <div key={facility} className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
                        {facility === 'WiFi' && <Wifi className="w-4 h-4 text-blue-600" />}
                        {facility === 'Air Conditioning' && <Zap className="w-4 h-4 text-blue-600" />}
                        {facility === 'Parking' && <ParkingCircle className="w-4 h-4 text-blue-600" />}
                        {facility === 'Kitchen' && <UtensilsCrossed className="w-4 h-4 text-blue-600" />}
                        {facility === 'Garden' && <Home className="w-4 h-4 text-blue-600" />}
                        {facility === 'Electricity' && <Zap className="w-4 h-4 text-blue-600" />}
                        <span className="text-sm font-medium text-gray-700">{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Landlord Card and Booking */}
            <div className="lg:col-span-1">
              {/* Price and Booking Card */}
              <div className="bg-white rounded-lg p-6 shadow-lg sticky top-20 mb-6">
                <div className="mb-6">
                  <div className="text-4xl font-bold text-blue-600 mb-1">৳{(apt.price / 1000).toFixed(0)}k</div>
                  <div className="text-gray-600">per month</div>
                </div>

                {currentUser?.type === 'renter' ? (
                  <>
                    {showBookingForm ? (
                      <div className="space-y-3">
                        <input
                          type="date"
                          value={bookingData.startDate}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, startDate: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                        <input
                          type="date"
                          value={bookingData.endDate}
                          onChange={(e) =>
                            setBookingData({ ...bookingData, endDate: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                        <button
                          onClick={handleBooking}
                          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium"
                        >
                          Confirm Request
                        </button>
                        <button
                          onClick={() => setShowBookingForm(false)}
                          className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition font-medium"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowBookingForm(true)}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-bold mb-3"
                      >
                        <Calendar className="w-5 h-5 inline mr-2" />
                        Request Booking
                      </button>
                    )}
                  </>
                ) : currentUser ? (
                  <button
                    onClick={() => setCurrentPage(`chat-${apt.landlordId}`)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-bold mb-3 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Message Landlord
                  </button>
                ) : (
                  <button
                    onClick={() => setShowLoginModal(true)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-bold"
                  >
                    Login to Book
                  </button>
                )}

                <button
                  onClick={() =>
                    setFavorites(
                      favorites.includes(apt.id)
                        ? favorites.filter((f) => f !== apt.id)
                        : [...favorites, apt.id]
                    )
                  }
                  className={`w-full mt-3 py-3 rounded-lg font-bold transition flex items-center justify-center gap-2 ${
                    favorites.includes(apt.id)
                      ? 'bg-red-100 text-red-600 hover:bg-red-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className="w-5 h-5" fill={favorites.includes(apt.id) ? 'currentColor' : 'none'} />
                  {favorites.includes(apt.id) ? 'Saved' : 'Save'}
                </button>
              </div>

              {/* Landlord Card */}
              <div
                className="bg-white rounded-lg p-6 shadow-lg cursor-pointer hover:shadow-xl transition"
                onClick={() => setCurrentPage(`profile-${apt.landlordId}`)}
              >
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                    {landlord.name.charAt(0)}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{landlord.name}</h3>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-gray-900">{landlordRating}</span>
                    <span className="text-gray-600 text-sm">({landlord.reviews} reviews)</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-4 h-4" />
                    {landlord.phone}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4" />
                    {landlord.email}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    Member since {landlord.joinDate}
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!currentUser) {
                      setShowLoginModal(true);
                    } else {
                      setCurrentPage(`chat-${apt.landlordId}`);
                    }
                  }}
                  className="w-full mt-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition font-medium text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const LandlordDashboard = () => {
    if (!currentUser || currentUser.type !== 'landlord') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">You must be logged in as a landlord to access this page</p>
        </div>
      );
    }

    const myApartments = getUserApartments(currentUser.id);
    const myBookings = getUserBookings(currentUser.id).filter((b) => b.landlordId === currentUser.id);
    const [showNewListing, setShowNewListing] = useState(false);
    const [newApartment, setNewApartment] = useState({});

    const handleAddListing = (e) => {
      e.preventDefault();
      const apt = {
        id: apartments.length + 1,
        landlordId: currentUser.id,
        title: newApartment.title || '',
        price: parseInt(newApartment.price) || 0,
        location: newApartment.location || '',
        rooms: parseInt(newApartment.rooms) || 1,
        bathrooms: parseInt(newApartment.bathrooms) || 1,
        area: parseInt(newApartment.area) || 0,
        description: newApartment.description || '',
        facilities: newApartment.facilities ? newApartment.facilities.split(',').map((f) => f.trim()) : [],
        images: ['🏢'],
        posted: new Date(),
        views: 0,
        favorites: 0,
      };
      setApartments([...apartments, apt]);
      setShowNewListing(false);
      setNewApartment({});
      alert('Listing created successfully!');
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Landlord Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage your listings and bookings</p>
            </div>
            <button
              onClick={() => setShowNewListing(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Listing
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-blue-600">{myApartments.length}</div>
              <div className="text-sm text-gray-600 mt-1">Total Listings</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-green-600">{myApartments.reduce((acc, a) => acc + a.views, 0)}</div>
              <div className="text-sm text-gray-600 mt-1">Total Views</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-purple-600">{myBookings.filter((b) => b.status === 'pending').length}</div>
              <div className="text-sm text-gray-600 mt-1">Pending Requests</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-3xl font-bold text-gray-900">{calculateAverageRating(currentUser.id)}</span>
              </div>
              <div className="text-sm text-gray-600 mt-1">Your Rating</div>
            </div>
          </div>

          {/* Listings */}
          <div className="bg-white rounded-lg shadow mb-8">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">My Listings</h2>
            </div>

            {myApartments.length === 0 ? (
              <div className="p-6 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">You haven't created any listings yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Title</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Location</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Price</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Views</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myApartments.map((apt) => (
                      <tr key={apt.id} className="border-b border-gray-200 hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900 font-medium">{apt.title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{apt.location}</td>
                        <td className="px-6 py-4 text-sm font-bold text-blue-600">৳{(apt.price / 1000).toFixed(0)}k</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{apt.views}</td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            onClick={() => setCurrentPage(`apartment-${apt.id}`)}
                            className="text-blue-600 hover:text-blue-700 font-medium mr-4"
                          >
                            <Eye className="w-4 h-4 inline" /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Booking Requests */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Booking Requests</h2>
            </div>

            {myBookings.length === 0 ? (
              <div className="p-6 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No booking requests yet</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {myBookings.map((booking) => (
                  <div key={booking.id} className="p-6 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900">
                          {getApartmentById(booking.apartmentId)?.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          From {getUserById(booking.renterId)?.name}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          booking.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : booking.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                      <div>
                        <div className="text-gray-500">Start Date</div>
                        <div className="font-medium text-gray-900">{booking.startDate}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">End Date</div>
                        <div className="font-medium text-gray-900">{booking.endDate}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Total Rent</div>
                        <div className="font-medium text-gray-900">৳{booking.totalRent}</div>
                      </div>
                    </div>

                    {booking.status === 'pending' && (
                      <div className="flex gap-3">
                        <button
                          onClick={() => {
                            setBookings(
                              bookings.map((b) =>
                                b.id === booking.id ? { ...b, status: 'accepted' } : b
                              )
                            );
                          }}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => {
                            setBookings(
                              bookings.map((b) =>
                                b.id === booking.id ? { ...b, status: 'rejected' } : b
                              )
                            );
                          }}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* New Listing Modal */}
          {showNewListing && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
              <div className="bg-white rounded-xl max-w-2xl w-full p-6 shadow-xl my-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Create New Listing</h2>
                  <button
                    onClick={() => setShowNewListing(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleAddListing} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        required
                        value={newApartment.title || ''}
                        onChange={(e) =>
                          setNewApartment({ ...newApartment, title: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Location
                      </label>
                      <input
                        type="text"
                        required
                        value={newApartment.location || ''}
                        onChange={(e) =>
                          setNewApartment({ ...newApartment, location: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Price (per month)
                      </label>
                      <input
                        type="number"
                        required
                        value={newApartment.price || ''}
                        onChange={(e) =>
                          setNewApartment({ ...newApartment, price: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Area (sq ft)
                      </label>
                      <input
                        type="number"
                        required
                        value={newApartment.area || ''}
                        onChange={(e) =>
                          setNewApartment({ ...newApartment, area: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Bedrooms
                      </label>
                      <input
                        type="number"
                        required
                        value={newApartment.rooms || ''}
                        onChange={(e) =>
                          setNewApartment({ ...newApartment, rooms: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Bathrooms
                      </label>
                      <input
                        type="number"
                        required
                        value={newApartment.bathrooms || ''}
                        onChange={(e) =>
                          setNewApartment({ ...newApartment, bathrooms: e.target.value })
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={newApartment.description || ''}
                      onChange={(e) =>
                        setNewApartment({ ...newApartment, description: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 h-24"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Facilities (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={newApartment.facilities || ''}
                      onChange={(e) =>
                        setNewApartment({ ...newApartment, facilities: e.target.value })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="WiFi, Air Conditioning, Parking, Kitchen"
                    />
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                      Create Listing
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNewListing(false)}
                      className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const RenterDashboard = () => {
    if (!currentUser || currentUser.type !== 'renter') {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">You must be logged in as a renter to access this page</p>
        </div>
      );
    }

    const myBookings = getUserBookings(currentUser.id).filter((b) => b.renterId === currentUser.id);
    const savedApartments = apartments.filter((apt) => favorites.includes(apt.id));

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Your Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your bookings and saved apartments</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-8">
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-blue-600">{myBookings.length}</div>
              <div className="text-sm text-gray-600 mt-1">Active Bookings</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="text-3xl font-bold text-purple-600">{savedApartments.length}</div>
              <div className="text-sm text-gray-600 mt-1">Saved Apartments</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="text-3xl font-bold text-gray-900">{calculateAverageRating(currentUser.id)}</span>
              </div>
              <div className="text-sm text-gray-600 mt-1">Your Rating</div>
            </div>
          </div>

          {/* Booking Requests */}
          <div className="bg-white rounded-lg shadow mb-8">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">My Booking Requests</h2>
            </div>

            {myBookings.length === 0 ? (
              <div className="p-6 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't requested any bookings yet</p>
                <button
                  onClick={() => setCurrentPage('listings')}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Browse Apartments
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-200">
                {myBookings.map((booking) => {
                  const apt = getApartmentById(booking.apartmentId);
                  const landlord = getUserById(booking.landlordId);
                  return (
                    <div key={booking.id} className="p-6 hover:bg-gray-50">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-gray-900">{apt?.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Landlord: {landlord?.name}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${
                            booking.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : booking.status === 'accepted'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                        <div>
                          <div className="text-gray-500">Start Date</div>
                          <div className="font-medium text-gray-900">{booking.startDate}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">End Date</div>
                          <div className="font-medium text-gray-900">{booking.endDate}</div>
                        </div>
                        <div>
                          <div className="text-gray-500">Status</div>
                          <div className="font-medium text-gray-900 capitalize">{booking.status}</div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => setCurrentPage(`chat-${booking.landlordId}`)}
                          className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition text-sm font-medium flex items-center gap-2"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Message
                        </button>
                        {booking.status === 'completed' && (
                          <button
                            onClick={() => setCurrentPage(`review-${booking.landlordId}-${booking.id}`)}
                            className="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition text-sm font-medium flex items-center gap-2"
                          >
                            <Star className="w-4 h-4" />
                            Leave Review
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Saved Apartments */}
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Saved Apartments</h2>
            </div>

            {savedApartments.length === 0 ? (
              <div className="p-6 text-center">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">You haven't saved any apartments yet</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                {savedApartments.map((apt) => (
                  <div
                    key={apt.id}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
                  >
                    <div className="h-32 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center text-4xl">
                      {apt.images[0]}
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-1">{apt.title}</h3>
                      <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
                        <MapPin className="w-4 h-4" />
                        {apt.location}
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-xl font-bold text-blue-600">৳{(apt.price / 1000).toFixed(0)}k</div>
                        <button
                          onClick={() => setCurrentPage(`apartment-${apt.id}`)}
                          className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const MessagesPage = () => {
    if (!currentUser) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">You must be logged in to view messages</p>
        </div>
      );
    }

    const userMessages = getMessagesForUser(currentUser.id);
    const uniqueUsers = [...new Set(userMessages.map((m) => (m.senderId === currentUser.id ? m.receiverId : m.senderId)))];

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Messages</h1>

          {uniqueUsers.length === 0 ? (
            <div className="bg-white rounded-lg p-12 text-center shadow">
              <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">No messages yet</h3>
              <p className="text-gray-600">Start a conversation by messaging a landlord or renter</p>
            </div>
          ) : (
            <div className="space-y-4">
              {uniqueUsers.map((userId) => {
                const otherUser = getUserById(userId);
                const conversation = getConversation(currentUser.id, userId);
                const lastMessage = conversation[conversation.length - 1];

                return (
                  <div
                    key={userId}
                    onClick={() => setCurrentPage(`chat-${userId}`)}
                    className="bg-white rounded-lg p-4 shadow hover:shadow-lg transition cursor-pointer border-l-4 border-blue-600"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900">{otherUser?.name}</h3>
                      <span className="text-xs text-gray-500">
                        {lastMessage?.timestamp && new Date(lastMessage.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm line-clamp-1">{lastMessage?.content}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  };

  const ChatPage = ({ otherUserId }) => {
    if (!currentUser) {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">You must be logged in to chat</p>
        </div>
      );
    }

    const otherUser = getUserById(otherUserId);
    const conversation = getConversation(currentUser.id, otherUserId);
    const [messageInput, setMessageInput] = useState('');

    const handleSendMessage = () => {
      if (messageInput.trim()) {
        const newMessage = {
          id: messages.length + 1,
          senderId: currentUser.id,
          receiverId: otherUserId,
          apartmentId: null,
          content: messageInput,
          timestamp: new Date(),
          read: false,
        };
        setMessages([...messages, newMessage]);
        setMessageInput('');
      }
    };

    if (!otherUser) {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">User not found</p>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="bg-white rounded-t-lg p-6 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {otherUser.name.charAt(0)}
              </div>
              <div>
                <h2 className="font-bold text-gray-900">{otherUser.name}</h2>
                <p className="text-sm text-gray-600">{otherUser.type === 'landlord' ? 'Landlord' : 'Renter'}</p>
              </div>
            </div>
            <button
              onClick={() => setCurrentPage('messages')}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages */}
          <div className="bg-white h-96 overflow-y-auto p-6 space-y-4">
            {conversation.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <p className="text-gray-500 text-center">
                  Start the conversation by sending a message
                </p>
              </div>
            ) : (
              conversation.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.senderId === currentUser.id
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-gray-200 text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <span
                      className={`text-xs mt-1 block ${
                        msg.senderId === currentUser.id ? 'text-blue-100' : 'text-gray-500'
                      }`}
                    >
                      {new Date(msg.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <div className="bg-white rounded-b-lg p-4 border-t border-gray-200 flex gap-3">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSendMessage}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const ProfilePage = ({ userId }) => {
    const user = getUserById(userId);
    const userReviews = reviews.filter((r) => r.toUserId === userId);
    const userRating = calculateAverageRating(userId);

    if (!user) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">User not found</p>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => setCurrentPage('home')}
            className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back
          </button>

          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold flex-shrink-0">
                {user.name.charAt(0)}
              </div>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                <p className="text-gray-600 mt-2 capitalize">{user.type}</p>

                <div className="flex items-center gap-4 mt-4 justify-center md:justify-start flex-wrap">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-gray-900">{userRating}/5</span>
                    <span className="text-gray-600">({userReviews.length} reviews)</span>
                  </div>

                  {user.type === 'landlord' && (
                    <div className="text-gray-600">
                      <strong>{user.totalListings}</strong> listings
                    </div>
                  )}

                  <div className="text-gray-600">
                    Member since {user.joinDate}
                  </div>
                </div>
              </div>

              {currentUser && currentUser.id !== userId && (
                <button
                  onClick={() => setCurrentPage(`chat-${userId}`)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold flex items-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" />
                  Message
                </button>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h2 className="text-lg font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-600">{user.bio || 'No bio provided'}</p>

              <div className="mt-6 grid grid-cols-2 gap-6">
                {user.phone && (
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Phone</div>
                    <div className="flex items-center gap-2 text-gray-900 font-medium">
                      <Phone className="w-4 h-4" />
                      {user.phone}
                    </div>
                  </div>
                )}
                <div>
                  <div className="text-sm text-gray-500 mb-1">Email</div>
                  <div className="flex items-center gap-2 text-gray-900 font-medium">
                    <Mail className="w-4 h-4" />
                    {user.email}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Reviews ({userReviews.length})</h2>

            {userReviews.length === 0 ? (
              <div className="text-center py-12">
                <Star className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No reviews yet</p>
              </div>
            ) : (
              <div className="space-y-6">
                {userReviews.map((review) => {
                  const reviewer = getUserById(review.fromUserId);
                  return (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-start gap-4 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center text-white font-bold">
                          {reviewer?.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-gray-900">{reviewer?.name}</div>
                          <div className="text-sm text-gray-600">
                            {new Date(review.timestamp).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-bold text-gray-900">{review.rating}/5</span>
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ReviewPage = ({ landlordId, bookingId }) => {
    const landlord = getUserById(landlordId);
    const booking = bookings.find((b) => b.id === bookingId);
    const apt = getApartmentById(booking?.apartmentId);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmitReview = () => {
      if (rating === 0) {
        alert('Please select a rating');
        return;
      }

      const newReview = {
        id: reviews.length + 1,
        fromUserId: currentUser.id,
        toUserId: landlordId,
        apartmentId: booking.apartmentId,
        rating,
        comment,
        timestamp: new Date(),
      };

      setReviews([...reviews, newReview]);
      setIsSubmitted(true);

      setTimeout(() => {
        setCurrentPage('renter-dashboard');
      }, 2000);
    };

    if (!currentUser || !landlord || !booking) {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Invalid review request</p>
        </div>
      );
    }

    if (isSubmitted) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md mx-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank you!</h2>
            <p className="text-gray-600 mb-6">Your review has been submitted successfully.</p>
            <p className="text-sm text-gray-500">Redirecting you back to dashboard...</p>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setCurrentPage('renter-dashboard')}
            className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700 transition"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Back
          </button>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Leave a Review</h1>
            <p className="text-gray-600 mb-8">Share your experience with this landlord</p>

            {/* Apartment Info */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="font-bold text-gray-900 mb-2">{apt?.title}</h3>
              <p className="text-gray-600 text-sm">
                Rental period: {booking.startDate} to {booking.endDate}
              </p>
            </div>

            {/* Landlord Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8 flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                {landlord.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{landlord.name}</h3>
                <p className="text-gray-600 text-sm">Landlord</p>
              </div>
            </div>

            {/* Rating Section */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-gray-900 mb-4">
                Rate your experience
              </label>
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-12 h-12 ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="text-sm text-gray-600">
                {rating === 0 && 'Click to rate'}
                {rating === 1 && 'Poor'}
                {rating === 2 && 'Fair'}
                {rating === 3 && 'Good'}
                {rating === 4 && 'Very Good'}
                {rating === 5 && 'Excellent'}
              </div>
            </div>

            {/* Comment Section */}
            <div className="mb-8">
              <label className="block text-lg font-bold text-gray-900 mb-4">
                Share your feedback (optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell others about your experience..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 h-32"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleSubmitReview}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-bold"
              >
                Submit Review
              </button>
              <button
                onClick={() => setCurrentPage('renter-dashboard')}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition font-bold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const MyProfilePage = () => {
    if (!currentUser) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">You must be logged in</p>
        </div>
      );
    }

    return (
      <ProfilePage userId={currentUser.id} />
    );
  };

  // ==================== PAGE ROUTING ====================

  const renderPage = () => {
    if (currentPage === 'home') return <HomePage />;
    if (currentPage === 'listings') return <ListingsPage />;
    if (currentPage.startsWith('apartment-')) {
      const aptId = parseInt(currentPage.split('-')[1]);
      return <ApartmentDetailsPage apartmentId={aptId} />;
    }
    if (currentPage === 'landlord-dashboard') return <LandlordDashboard />;
    if (currentPage === 'renter-dashboard') return <RenterDashboard />;
    if (currentPage === 'messages') return <MessagesPage />;
    if (currentPage.startsWith('chat-')) {
      const userId = parseInt(currentPage.split('-')[1]);
      return <ChatPage otherUserId={userId} />;
    }
    if (currentPage.startsWith('profile-')) {
      const userId = parseInt(currentPage.split('-')[1]);
      return <ProfilePage userId={userId} />;
    }
    if (currentPage === 'profile') return <MyProfilePage />;
    if (currentPage.startsWith('review-')) {
      const parts = currentPage.split('-');
      const landlordId = parseInt(parts[1]);
      const bookingId = parseInt(parts[2]);
      return <ReviewPage landlordId={landlordId} bookingId={bookingId} />;
    }
    return <HomePage />;
  };

  return (
    <div className="min-h-screen bg-white">
      <Nav />
      {renderPage()}
      {showLoginModal && <LoginModal />}
      {showSignupModal && <SignupModal />}
    </div>
  );
};

export default ApartmentRentalApp;
