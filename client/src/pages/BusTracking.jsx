import React, { useState, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Polyline } from '@react-google-maps/api';
import { useAuth } from '../context/AuthContext';
import { Bus, MapPin, Clock, Navigation, AlertTriangle, Phone, User as UserIcon } from 'lucide-react';
import axios from 'axios';
import io from 'socket.io-client';

const containerStyle = {
  width: '100%',
  height: '600px'
};

// Default center (Education City center)
const defaultCenter = {
  lat: 48.8584,
  lng: 2.2945
};

const BusTracking = () => {
  const { user } = useAuth();
  const [busData, setBusData] = useState(null);
  const [currentPos, setCurrentPos] = useState(defaultCenter);
  const [socket, setSocket] = useState(null);
  const [eta, setEta] = useState('15 mins');
  const [notifications, setNotifications] = useState([]);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.VITE_GOOGLE_MAPS_API_KEY || ""
  });

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    const fetchBus = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/bus/my-bus');
        setBusData(res.data);
        if (res.data.currentLocation) {
          setCurrentPos(res.data.currentLocation);
        }
        newSocket.emit('join-bus-tracking', res.data._id);
      } catch (err) {
        console.error('Error fetching bus data', err);
      }
    };

    fetchBus();

    newSocket.on('bus-location-update', (data) => {
      setCurrentPos(data);
    });

    return () => newSocket.close();
  }, []);

  // Simulation for demonstration purposes
  useEffect(() => {
    if (!busData) return;
    const interval = setInterval(() => {
      setCurrentPos(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, [busData]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar info */}
        <div className="w-full md:w-1/3 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Bus className="h-6 w-6 mr-2 text-primary" />
              Your Bus Tracking
            </h2>
            
            {busData ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-500">Bus Number</p>
                    <p className="text-xl font-bold text-primary">{busData.busNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Status</p>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Active
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Estimated Arrival</p>
                      <p className="text-2xl font-bold text-gray-900">{eta}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <UserIcon className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Driver</p>
                      <p className="text-gray-700 font-semibold">{busData.driverId?.name || 'Ahmed Driver'}</p>
                      <button className="text-primary text-sm flex items-center mt-1 hover:underline">
                        <Phone className="h-3 w-3 mr-1" /> Call Driver
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Navigation className="h-5 w-5 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Next Stop</p>
                      <p className="text-gray-700">Central Avenue (in 2.4 km)</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Route Progress</h3>
                  <div className="relative pl-6 space-y-6">
                    <div className="absolute left-1 top-2 bottom-2 w-0.5 bg-gray-200"></div>
                    <div className="relative">
                      <div className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></div>
                      <p className="text-sm font-medium text-gray-900">School Campus</p>
                      <p className="text-xs text-gray-500">Departed at 7:30 AM</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full bg-primary border-2 border-white"></div>
                      <p className="text-sm font-medium text-gray-900">Central Avenue</p>
                      <p className="text-xs text-gray-500 italic">Current Stage</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full bg-gray-300 border-2 border-white"></div>
                      <p className="text-sm font-medium text-gray-400">Green Park Stop</p>
                      <p className="text-xs text-gray-500">ETA 8:15 AM</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary mb-4" />
                <p className="text-gray-500">Loading tracking information...</p>
              </div>
            )}
          </div>

          <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-orange-800">Traffic Alert</p>
              <p className="text-xs text-orange-700">Moderate traffic detected on Main Street. Expect 5 mins delay.</p>
            </div>
          </div>
        </div>

        {/* Map area */}
        <div className="flex-grow bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-h-[600px]">
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={currentPos}
              zoom={14}
              options={{
                styles: mapStyles,
                disableDefaultUI: false,
                zoomControl: true,
              }}
            >
              <Marker 
                position={currentPos} 
                icon={{
                  url: 'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',
                  scaledSize: new window.google.maps.Size(40, 40)
                }}
              />
              <Marker 
                position={{ lat: currentPos.lat + 0.01, lng: currentPos.lng + 0.01 }}
                label="Your Stop"
              />
            </GoogleMap>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100">
              <div className="p-8 bg-white rounded-xl shadow-sm text-center max-w-sm">
                <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">Map Unavailable</h3>
                <p className="text-sm text-gray-500">Please provide a valid Google Maps API Key to view the live tracking.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const mapStyles = [
  { "featureType": "administrative", "elementType": "labels.text.fill", "stylers": [{ "color": "#444444" }] },
  { "featureType": "landscape", "elementType": "all", "stylers": [{ "color": "#f2f2f2" }] },
  { "featureType": "poi", "elementType": "all", "stylers": [{ "visibility": "off" }] },
  { "featureType": "road", "elementType": "all", "stylers": [{ "saturation": -100 }, { "lightness": 45 }] },
  { "featureType": "road.highway", "elementType": "all", "stylers": [{ "visibility": "simplified" }] },
  { "featureType": "road.arterial", "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
  { "featureType": "transit", "elementType": "all", "stylers": [{ "visibility": "off" }] },
  { "featureType": "water", "elementType": "all", "stylers": [{ "color": "#46bcec" }, { "visibility": "on" }] }
];

const Loader2 = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export default BusTracking;
