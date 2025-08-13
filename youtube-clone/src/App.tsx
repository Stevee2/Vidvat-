import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import VideoPlayer from './pages/VideoPlayer';
import Search from './pages/Search';
import Channel from './pages/Channel';
import Trending from './pages/Trending';
import Subscriptions from './pages/Subscriptions';
import Library from './pages/Library';
import Upload from './pages/Upload';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watch/:videoId" element={<VideoPlayer />} />
          <Route path="/results" element={<Search />} />
          <Route path="/channel/:channelId" element={<Channel />} />
          <Route path="/feed/trending" element={<Trending />} />
          <Route path="/feed/subscriptions" element={<Subscriptions />} />
          <Route path="/feed/library" element={<Library />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
