import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ViewState, Location } from './types';

// Views
import { HomeView } from './views/HomeView';
import { SOSView } from './views/SOSView';
import { MapView } from './views/MapView';
import { ShelterListView } from './views/ShelterListView';
import { RegisterView } from './views/RegisterView';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [isOnline, setIsOnline] = useState(true);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  
  // Simulate getting location on mount
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude
          });
        },
        (err) => {
          console.warn("Location access denied or failed, using default.", err);
          // Fallback to default location (Karachi) so app doesn't break
          setUserLocation({
            lat: 24.8607,
            lng: 67.0011
          });
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
       // Fallback if geolocation not supported
       setUserLocation({
          lat: 24.8607,
          lng: 67.0011
       });
    }
  }, []);

  const renderView = () => {
    switch (view) {
      case ViewState.HOME:
        return <HomeView onNavigate={setView} />;
      case ViewState.SOS:
        return <SOSView onBack={() => setView(ViewState.HOME)} isOnline={isOnline} setOnline={setIsOnline} location={userLocation} onNavigate={setView} />;
      case ViewState.MAP:
        return <MapView onBack={() => setView(ViewState.SOS)} location={userLocation} />;
      case ViewState.SHELTERS:
        return <ShelterListView onBack={() => setView(ViewState.SOS)} location={userLocation} />;
      case ViewState.REGISTER:
        return <RegisterView onBack={() => setView(ViewState.HOME)} />;
      default:
        return <HomeView onNavigate={setView} />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
};

export default App;