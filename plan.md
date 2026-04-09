# Space - Nairobi Property Listing Platform

A comprehensive real estate platform specifically for Nairobi, Kenya, catering to Proprietors (landlords), Residents (tenants), and Admins.

## 1. Feature Breakdown
- **User Authentication**:
  - Roles: Proprietor, Resident, Admin.
  - Features: Sign in (email/password), Sign up (new users).
- **Resident Experience**:
  - Browse available listings with advanced filtering (Location, Price, Amenities).
  - List of Nairobi municipalities for location filtering.
- **Proprietor Dashboard**:
  - Manage listings: Create, Edit, Mark as Occupied.
  - Payment Integration (Simulated): Pay a fee to create a new listing.
  - Overview of live vs. occupied listings.
- **Admin Dashboard**:
  - Platform overview and activity monitoring.
- **Branding**:
  - Named "Space" with a focus on Nairobi local areas.

## 2. File Changes
### Core
- `src/types/index.ts`: TypeScript interfaces for Users, Listings, etc.
- `src/store/auth.tsx`: Auth context for role-based access.
- `src/data/mock.ts`: Mock data for listings and Nairobi municipalities.
- `src/App.tsx`: Routing logic using `react-router-dom`.

### Components
- `src/components/Layout.tsx`: Main navigation and layout wrapper.
- `src/components/ListingCard.tsx`: Display card for property listings.
- `src/components/FilterBar.tsx`: Filtering controls for residents.
- `src/components/PaymentModal.tsx`: Simulated payment flow for proprietors.

### Pages
- `src/pages/Home.tsx`: Landing page.
- `src/pages/Auth.tsx`: Combined Login/Signup page with role selection.
- `src/pages/ResidentDashboard.tsx`: Search and explore listings.
- `src/pages/ProprietorDashboard.tsx`: Management dashboard.
- `src/pages/CreateListing.tsx`: Form to add new properties.
- `src/pages/AdminDashboard.tsx`: Admin control panel.

## 3. Component Structure
- **Auth**: Tabbed interface for Login/Signup, with a radio selector for Role.
- **Filters**: Select for Nairobi Municipalities, Slider for Price, Checkboxes for Amenities (Wifi, Parking, Pool, etc.).
- **Dashboard**: Stats cards at the top, followed by a data table or grid of listings.

## 4. Animation Approach
- **Page Transitions**: Framer Motion `AnimatePresence` and `motion.div`.
- **Interactions**: Button hover effects, modal entrance/exit, list item stagger.
- **Forms**: Smooth validation feedback and multi-step progress indicators.

## 5. Technical Details
- **Role-based Routing**: Protected routes that redirect based on user role.
- **Local Storage**: Persist auth state and mock listings locally during the session.
- **Responsive Design**: Mobile-first navigation and listing grid.
