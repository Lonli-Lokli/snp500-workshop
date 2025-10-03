# 📈 S&P Analytics - Financial Dashboard

A modern, responsive financial analytics dashboard for S&P 500 companies built with React 19, TypeScript, and cutting-edge web technologies.

![S&P Analytics](./apps/citi-workshop-ui/src/assets/logo.svg)

## ✨ Features

### 📊 **Multi-Page Financial Dashboard**
- **Companies Overview** - Interactive table with S&P 500 company data
- **Price History** - Historical price charts with date range selection
- **Company Profiles** - Detailed company information and metrics
- **Comparison Tool** - Multi-company price comparison charts

### 🎨 **Modern UI/UX**
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Professional Navigation** - Desktop navbar with mobile burger menu
- **Interactive Charts** - Built with Recharts for data visualization
- **Date Pickers** - Advanced date range selection with presets
- **Loading States** - Smooth loading indicators and error handling

### 🔧 **Technical Excellence**
- **React 19** - Latest React with concurrent features
- **TypeScript** - Full type safety throughout the application
- **TanStack React Query** - Efficient data fetching and caching
- **TanStack React Table** - Powerful table component with sorting/filtering
- **Tailwind CSS** - Utility-first styling with custom design system
- **Nx Monorepo** - Scalable development architecture

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Lonli-Lokli/snp500-workshop.git
cd snp500-workshop

# Install dependencies
npm install

# Start development server
npm run start
```

The application will be available at `http://localhost:4200`

### Build for Production

```bash
# Build the application
npm run build

# The built files will be in dist/apps/citi-workshop-ui/
```

## 🏗️ Project Structure

```
├── apps/
│   └── citi-workshop-ui/          # Main React application
│       ├── src/
│       │   ├── app/               # Main app component and routing
│       │   ├── components/        # React components
│       │   │   ├── ui/           # Reusable UI components
│       │   │   ├── TickerTable.tsx
│       │   │   ├── PriceHistory.tsx
│       │   │   ├── CompanyProfiles.tsx
│       │   │   └── CompanyComparison.tsx
│       │   ├── generated/         # Auto-generated API code
│       │   ├── lib/              # Utility functions and hooks
│       │   ├── mocks/            # MSW mock data
│       │   └── assets/           # Images and SVG assets
│       ├── public/               # Static assets
│       └── index.html            # HTML entry point
├── tools/                        # Build and development tools
└── README.md                     # This file
```

## 🛠️ Technology Stack

### **Frontend Framework**
- **React 19** - Latest React with improved concurrent features
- **TypeScript** - Static type checking for robust development
- **Vite** - Fast build tool and development server

### **State Management & Data Fetching**
- **TanStack React Query v5** - Server state management with caching
- **React Router v6** - Client-side routing with modern patterns

### **UI Components & Styling**
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful SVG icon library
- **TanStack React Table** - Powerful table component
- **Recharts** - Composable charting library
- **react-day-picker** - Flexible date picker component
- **react-burger-menu** - Mobile navigation menu

### **API Integration**
- **Orval** - OpenAPI code generator for TypeScript
- **MSW (Mock Service Worker)** - API mocking for development

### **Development Tools**
- **Nx** - Extensible dev tools for monorepos
- **ESLint** - Code linting and formatting
- **Vitest** - Unit testing framework

## 📱 Pages & Features

### 1. Companies (`/companies`)
- **Interactive Data Table** - Sortable columns, search functionality
- **Company Metrics** - Key financial indicators
- **Responsive Design** - Optimized for all screen sizes

### 2. Price History (`/prices`)
- **Interactive Charts** - Line and area charts with Recharts
- **Date Range Picker** - Custom date selection with presets (7D, 30D, 90D, 1Y)
- **Multiple Visualizations** - Switch between chart types
- **Real-time Data** - Live price and volume information

### 3. Company Profiles (`/profiles`)
- **Company Cards** - Detailed company information
- **Quick Add Feature** - Add companies by ticker symbol
- **Metrics Display** - Market cap, employees, headquarters
- **Visual Cards** - Professional card-based layout

### 4. Comparison (`/comparison`)
- **Multi-Company Charts** - Compare up to 10 companies
- **Performance Metrics** - Calculate returns and statistics
- **Interactive Legends** - Toggle company visibility
- **Export Options** - Download chart data

## 🎨 Design System

### **Color Palette**
- **Primary**: Blue gradient (#3B82F6 to #1E40AF)
- **Secondary**: Tailwind gray scale
- **Success**: Green (#16A34A)
- **Error**: Red (#DC2626)

### **Typography**
- **Headers**: System fonts with gradient effects
- **Body**: Clean, readable sans-serif
- **Monospace**: For numerical data display

### **Components**
- **Buttons** - Multiple variants with hover states
- **Cards** - Elevated surfaces with shadows
- **Tables** - Zebra striping with hover effects
- **Charts** - Professional financial visualization

## 🔧 Development

### **API Code Generation**
```bash
# Generate TypeScript API client from OpenAPI spec
npm run generate:api
```

### **Mock Data**
The application uses MSW (Mock Service Worker) for development:
- **Realistic Data** - Custom mock handlers with proper S&P 500 tickers
- **API Simulation** - Simulates real API responses with delays
- **Development Mode** - Automatic mocking in development environment

### **Custom Hooks**
- `useMediaQuery` - Responsive breakpoint detection
- `useClickOutside` - Handle outside clicks for dropdowns

### **Performance Optimizations**
- **React.memo** - Component memoization for expensive renders
- **useMemo/useCallback** - Value and function memoization
- **Code Splitting** - Route-based code splitting
- **Asset Optimization** - SVG icons and optimized images

## 📱 Mobile Experience

### **Responsive Navigation**
- **Desktop** - Horizontal navbar with active states
- **Mobile** - Burger menu with slide-out navigation
- **Breadcrumbs** - Mobile-only breadcrumb navigation

### **Touch Optimizations**
- **Larger Touch Targets** - Mobile-friendly button sizes
- **Swipe Gestures** - Table horizontal scrolling
- **Optimized Charts** - Touch-friendly chart interactions

## 🚀 Deployment

### **Build Configuration**
- **Vite Production Build** - Optimized bundle with tree shaking
- **Asset Optimization** - Compressed images and fonts
- **Modern Browser Support** - ES2020+ with polyfills

### **Environment Variables**
```bash
# API Configuration
VITE_API_BASE_URL=https://api.your-domain.com

# Feature Flags
VITE_ENABLE_MOCK_API=false
```

## 🤝 Contributing

1. **Fork the repository**
2. **Create your feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add some amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### **Development Guidelines**
- **TypeScript First** - All new code should be TypeScript
- **Component Testing** - Write tests for new components
- **Responsive Design** - Ensure mobile compatibility
- **Performance** - Consider performance implications

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **S&P 500 Data** - Historical market data simulation
- **Design Inspiration** - Modern financial dashboard patterns
- **Open Source Libraries** - Built on top of amazing open source tools

---

**Built with ❤️ by the S&P Analytics Team**

For questions or support, please open an issue on GitHub.
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:
- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
