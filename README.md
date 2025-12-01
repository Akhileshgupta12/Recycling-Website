# Ucleve - Smart Recycling and Waste Material Sales Platform

## 🌍 Overview
Ucleve is a comprehensive eco-friendly recycling and e-commerce web platform that allows users to sell recyclable waste materials, track recycling progress, and buy new recycled products at affordable prices. The platform promotes sustainability, encourages recycling habits, and creates a digital marketplace connecting individuals, recyclers, and buyers.

## ✨ Features

### 🔐 User Roles and Authentication
- **Customer/User Login**: Register to sell waste items or buy recycled products
- **Admin Login**: Manage users, waste material data, products, and orders
- **Recycler/Staff Login**: Handle pickup requests, recycling processes, and quality checks

**Demo Credentials:**
- **Admin**: Email: `admin@ucleve.com`, Password: `admin123`
- **Recycler**: Email: `recycler@ucleve.com`, Password: `recycler123`
- **User**: Email: `john@example.com`, Password: `demo123`

### ♻️ Waste Material Management
- Upload waste material details (plastic, copper, iron, steel, etc.) with images and weight
- Automatic price estimation based on weight and material type
- Schedule pickup or drop-off for recycling
- Track waste collection status (pending, in-process, recycled)

### 🛒 Product Marketplace
- Browse eco-friendly, recycled products (bags, bottles, tools, furniture, etc.)
- Filter products by category, material, and price
- Add to cart, checkout, and secure payment system
- Discount system for users who sell recyclable waste frequently

### 📊 Dashboard Features

#### User Dashboard
- Track personal recycling contributions
- View impact analytics (waste recycled, CO₂ saved)
- Earn eco-points redeemable for discounts
- Monitor waste submissions and orders
- Carbon footprint tracker

#### Admin Dashboard
- Manage waste collection and recycling operations
- Add/edit/delete products and set prices
- View analytics and reports
- Track revenue and recycling statistics
- User management

#### Recycler Dashboard
- View and manage pickup requests
- Track processing status
- Complete collections
- Daily schedule management

### 📈 Analytics & Visualization
- Recycling statistics with interactive charts
- Material-wise collection data
- Revenue tracking
- Monthly/weekly recycling trends
- Carbon impact visualization

### 🎁 Extra Features
- **Eco-Reward System**: Earn 10 points per kg of waste recycled
- **Carbon Footprint Tracker**: Displays CO₂ reduction impact
- **Blogs Section**: Educational content on recycling and sustainability
- **Responsive Design**: Works seamlessly on all devices

## 🚀 Getting Started

### Prerequisites
- Web server (Apache/XAMPP recommended)
- Modern web browser
- No database required (uses localStorage)

### Installation

1. **Clone or download the project** to your XAMPP htdocs folder:
   ```
   c:/xampp/htdocs/recycle website/
   ```

2. **Start XAMPP** and enable Apache server

3. **Open your browser** and navigate to:
   ```
   http://localhost/recycle%20website/index.html
   ```

### File Structure
```
recycle website/
├── index.html              # Homepage
├── marketplace.html        # Product marketplace
├── sell-waste.html        # Waste submission form
├── cart.html              # Shopping cart
├── user-dashboard.html    # User dashboard
├── admin-dashboard.html   # Admin dashboard
├── recycler-dashboard.html # Recycler dashboard
├── blogs.html             # Blog articles
├── about.html             # About page
├── css/
│   ├── style.css          # Main styles
│   ├── dashboard.css      # Dashboard styles
│   ├── marketplace.css    # Marketplace styles
│   ├── sell-waste.css     # Sell waste page styles
│   ├── cart.css           # Cart page styles
│   ├── blogs.css          # Blog page styles
│   ├── about.css          # About page styles
│   └── admin.css          # Admin specific styles
└── js/
    ├── main.js            # Core JavaScript functions
    ├── marketplace.js     # Marketplace functionality
    ├── sell-waste.js      # Waste submission logic
    ├── cart.js            # Shopping cart logic
    ├── user-dashboard.js  # User dashboard logic
    ├── admin-dashboard.js # Admin dashboard logic
    └── recycler-dashboard.js # Recycler dashboard logic
```

## 💡 How to Use

### For Users
1. **Register** a new account or login with demo credentials
2. **Sell Waste**: Navigate to "Sell Waste" page
   - Select material type and enter weight
   - Upload images of waste materials
   - Schedule pickup date and time
   - Get instant price estimate
3. **Shop Products**: Browse the marketplace
   - Filter by category, material, or price
   - Add items to cart
   - Checkout with preferred payment method
4. **Track Progress**: View your dashboard
   - Monitor recycling contributions
   - Check eco-points balance
   - View carbon footprint impact
   - Redeem rewards

### For Admins
1. Login with admin credentials
2. **Manage Waste**: View and update waste submission status
3. **Manage Products**: Add, edit, or delete marketplace products
4. **View Analytics**: Monitor platform statistics and revenue
5. **Manage Users**: View user activity and contributions

### For Recyclers
1. Login with recycler credentials
2. **View Pickups**: See pending pickup requests
3. **Start Processing**: Mark pickups as in-process
4. **Complete Collections**: Mark completed pickups
5. **Track Schedule**: View daily pickup schedule

## 🎨 Technologies Used
- **HTML5**: Structure and content
- **CSS3**: Styling and animations
- **JavaScript**: Interactivity and logic
- **Chart.js**: Data visualization
- **Font Awesome**: Icons
- **LocalStorage**: Data persistence

## 📱 Responsive Design
The platform is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## 🌟 Key Features Highlights

### Material Pricing (per kg)
- Plastic: ₹15-25
- Paper: ₹8-12
- Copper: ₹450-550
- Iron: ₹25-35
- Steel: ₹30-40
- Glass: ₹5-8
- Aluminum: ₹70-90

### Eco-Rewards System
- Earn 10 points per kg of waste recycled
- Redeem points for discounts:
  - 100 points = 5% discount
  - 200 points = 10% discount
  - 300 points = 15% discount
  - 500 points = 20% discount

### Carbon Impact Calculation
- Automatic CO₂ savings calculation
- Tree planting equivalents
- Car driving distance avoided

## 🔒 Security Features
- Role-based access control
- Secure login system
- Data validation
- XSS protection

## 🐛 Known Limitations
- Uses localStorage (data clears on browser cache clear)
- No real payment gateway integration
- No email notifications
- No real-time updates

## 🚀 Future Enhancements
- Backend integration with database
- Real payment gateway integration
- Email/SMS notifications
- Real-time tracking with GPS
- Mobile app development
- AI-based waste classification
- Blockchain for transparency

## 📞 Support
For any issues or questions:
- Email: info@ucleve.com
- Phone: +91 98765 43210

## 📄 License
This project is created for educational and demonstration purposes.

## 👥 Credits
Developed as a comprehensive recycling and e-commerce platform to promote environmental sustainability.

---

**Made with 💚 for a sustainable future**
