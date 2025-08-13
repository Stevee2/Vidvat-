# YouTube Clone

A comprehensive YouTube clone built with React, TypeScript, and Tailwind CSS. This application replicates all major YouTube features and screens with a modern, responsive design.

## 🚀 Features

### Core Screens & Functionality

- **Home Page** - Video grid with category filters and recommendations
- **Video Player** - Full video player with comments, descriptions, and suggested videos
- **Search Results** - Advanced search with filters (relevance, upload date, duration)
- **Channel Pages** - Complete channel profiles with videos, playlists, and about sections
- **Trending** - Trending videos by categories (Now, Music, Gaming, Movies)
- **Subscriptions** - Subscription feed with channel management
- **Library** - Watch history, playlists, and saved videos
- **Upload** - Drag-and-drop video upload with metadata forms
- **Profile** - User profile management with analytics and activity
- **Settings** - Comprehensive settings for privacy, notifications, and security

### Key Features

- 🎨 **Modern UI/UX** - Clean, responsive design matching YouTube's interface
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎯 **Interactive Elements** - Hover effects, transitions, and animations
- 🔍 **Advanced Search** - Search with filters and sorting options
- 📺 **Video Management** - Upload, organize, and manage video content
- 👥 **Channel System** - Complete channel profiles and subscriptions
- 📊 **Analytics Dashboard** - View statistics and performance metrics
- ⚙️ **Settings Panel** - Comprehensive user preferences and privacy controls

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Routing**: React Router DOM
- **Icons**: Heroicons
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.tsx          # Navigation header with search
│   │   ├── Sidebar.tsx         # Navigation sidebar
│   │   └── Layout.tsx          # Main layout wrapper
│   ├── VideoCard.tsx           # Video thumbnail component
│   └── CategoryFilter.tsx      # Category filter component
├── pages/
│   ├── Home.tsx               # Homepage with video grid
│   ├── VideoPlayer.tsx        # Video player page
│   ├── Search.tsx             # Search results page
│   ├── Channel.tsx            # Channel profile page
│   ├── Trending.tsx           # Trending videos page
│   ├── Subscriptions.tsx      # Subscriptions feed
│   ├── Library.tsx            # User library page
│   ├── Upload.tsx             # Video upload page
│   ├── Profile.tsx            # User profile page
│   └── Settings.tsx           # Settings page
├── App.tsx                    # Main app component with routing
└── index.css                  # Global styles and Tailwind imports
```

## 🎨 Design Features

### Color Scheme
- **Primary**: YouTube Red (#ff0000)
- **Background**: Light Gray (#f9f9f9)
- **Cards**: White with subtle shadows
- **Text**: Gray scale for hierarchy

### Components
- **Video Cards** - Hover effects with thumbnail scaling
- **Category Filters** - Scrollable pill-style buttons
- **Navigation** - Collapsible sidebar with active states
- **Forms** - Clean input fields with focus states
- **Buttons** - Consistent styling with hover animations

## 📱 Responsive Design

- **Desktop**: Full sidebar with detailed layouts
- **Tablet**: Collapsible sidebar with grid adjustments
- **Mobile**: Hamburger menu with stacked layouts

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd youtube-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Usage

### Navigation
- Use the sidebar to navigate between different sections
- Search for content using the header search bar
- Toggle sidebar visibility with the hamburger menu

### Video Management
- Upload videos via the Upload page with drag-and-drop
- Organize content in playlists and library
- Manage channel settings and profile information

### User Features
- Subscribe to channels and manage subscriptions
- Create and manage playlists
- Customize settings for privacy and notifications
- View analytics and account statistics

## 🚀 Deployment

The application can be deployed to any static hosting service:

- **Vercel**: `npm run build` then deploy the `build` folder
- **Netlify**: Connect repository for automatic deployments
- **GitHub Pages**: Use `gh-pages` package for deployment

## 🔮 Future Enhancements

- **Video Streaming**: Integrate with video hosting services
- **Real-time Features**: Live chat and notifications
- **Backend Integration**: User authentication and data persistence
- **Advanced Analytics**: Detailed performance metrics
- **Mobile App**: React Native version
- **PWA Features**: Offline support and push notifications

## 📄 License

This project is for educational purposes. YouTube is a trademark of Google LLC.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Note**: This is a demo application created for educational purposes. All video thumbnails and content are placeholder data.
