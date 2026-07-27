import React, { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow, useMap } from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Compass, AlertCircle, ExternalLink, RefreshCw, CheckCircle2 } from 'lucide-react';
import { Language } from '../../types';

interface SchoolMapProps {
  currentLang: Language;
}

// Don Bosco Technical School Poipet Location
const SCHOOL_LOCATION = {
  lat: 13.6586,
  lng: 102.5642,
  address: 'Palilai 1 Village, Sangkat Poipet, Poipet City, Banteay Meanchey, Cambodia',
  name: 'Don Bosco Technical & Academic School Poipet'
};

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

// Helper component to center map on user location
const MapRecenter: React.FC<{ center: { lat: number; lng: number } }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (map) {
      map.panTo(center);
    }
  }, [map, center]);
  return null;
};

export const SchoolMap: React.FC<SchoolMapProps> = ({ currentLang }) => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'locating' | 'active' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [distanceKm, setDistanceKm] = useState<number | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<'school' | 'user' | null>('school');

  // Calculate distance between two coordinates in km (Haversine formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(2));
  };

  const handleGetLiveLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('error');
      setErrorMessage(currentLang === 'kh' ? 'កម្មវិធីរុករករបស់អ្នកមិនគាំទ្រ GPS ទេ' : 'Geolocation is not supported by your browser.');
      return;
    }

    setLocationStatus('locating');
    setErrorMessage('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userPos = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setUserLocation(userPos);
        setLocationStatus('active');
        setSelectedMarker('user');

        const dist = calculateDistance(userPos.lat, userPos.lng, SCHOOL_LOCATION.lat, SCHOOL_LOCATION.lng);
        setDistanceKm(dist);
      },
      (error) => {
        console.warn('Geolocation error:', error);
        setLocationStatus('error');
        if (error.code === error.PERMISSION_DENIED) {
          setErrorMessage(currentLang === 'kh' ? 'ការអនុញ្ញាតទីតាំងត្រូវ បានបដិសេធ' : 'Location access denied. Please enable location permissions.');
        } else {
          setErrorMessage(currentLang === 'kh' ? 'មិនអាចស្វែងរកទីតាំងបច្ចុប្បន្នបានទេ' : 'Unable to retrieve your current location.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const openGoogleMapsDirections = () => {
    let url = `https://www.google.com/maps/dir/?api=1&destination=${SCHOOL_LOCATION.lat},${SCHOOL_LOCATION.lng}`;
    if (userLocation) {
      url += `&origin=${userLocation.lat},${userLocation.lng}`;
    }
    window.open(url, '_blank');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden space-y-0">
      
      {/* Header bar */}
      <div className="p-4 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-blue-600 rounded-lg text-white">
              <Compass className="w-4 h-4 animate-spin-slow" />
            </span>
            <h3 className={`font-bold text-base sm:text-lg ${currentLang === 'kh' ? 'font-khmer' : ''}`}>
              {currentLang === 'kh' ? 'ទីតាំងផ្ទាល់ និងផែនទី Google Maps' : 'Interactive Map & Live Navigation'}
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            {SCHOOL_LOCATION.name} • {SCHOOL_LOCATION.address}
          </p>
        </div>

        {/* Live GPS Action controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleGetLiveLocation}
            disabled={locationStatus === 'locating'}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-md active:scale-95 ${
              locationStatus === 'active'
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {locationStatus === 'locating' ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>{currentLang === 'kh' ? 'កំពុងស្វែងរក GPS...' : 'Locating GPS...'}</span>
              </>
            ) : locationStatus === 'active' ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'ទីតាំងផ្ទាល់ (ផ្សាយផ្ទាល់)' : 'Live GPS Active'}</span>
              </>
            ) : (
              <>
                <Navigation className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'រកទីតាំងខ្ញុំបច្ចុប្បន្ន' : 'Locate My Position'}</span>
              </>
            )}
          </button>

          <button
            onClick={openGoogleMapsDirections}
            className="flex items-center gap-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition"
          >
            <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            <span>{currentLang === 'kh' ? 'ទិសដៅចរាចរណ៍' : 'Get Directions'}</span>
          </button>
        </div>
      </div>

      {/* Distance Banner if GPS is Active */}
      {locationStatus === 'active' && userLocation && distanceKm !== null && (
        <div className="bg-emerald-50 border-b border-emerald-100 p-3.5 px-6 text-emerald-900 flex items-center justify-between text-xs animate-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <p>
              <strong>{currentLang === 'kh' ? 'ចំងាយពីទីតាំងអ្នកមកសាលា:' : 'Distance to Don Bosco Poipet:'}</strong>{' '}
              <span className="text-sm font-black text-emerald-800">{distanceKm} km</span>
            </p>
          </div>
          <p className="text-[11px] text-emerald-700 hidden sm:block">
            {currentLang === 'kh' ? 'បង្ហាញទីតាំងអ្នក និងសាលារៀននៅលើផែនទី' : 'Showing live position and school location'}
          </p>
        </div>
      )}

      {/* Error Banner if location fails */}
      {locationStatus === 'error' && (
        <div className="bg-rose-50 border-b border-rose-100 p-3 px-6 text-rose-800 flex items-center gap-2 text-xs">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Map Rendering Container */}
      <div className="relative w-full h-[450px] bg-slate-100">
        {hasValidKey ? (
          <APIProvider apiKey={API_KEY} version="weekly">
            <Map
              defaultCenter={SCHOOL_LOCATION}
              defaultZoom={17}
              defaultMapTypeId="hybrid"
              mapId="DON_BOSCO_POIPET_MAP"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
              gestureHandling="greedy"
            >
              {/* Center Map on User when GPS activated */}
              {userLocation && <MapRecenter center={userLocation} />}

              {/* School Marker */}
              <AdvancedMarker
                position={SCHOOL_LOCATION}
                onClick={() => setSelectedMarker('school')}
              >
                <Pin background="#1e3a8a" glyphColor="#ffffff" borderColor="#1d4ed8" scale={1.2} />
              </AdvancedMarker>

              {selectedMarker === 'school' && (
                <InfoWindow
                  position={SCHOOL_LOCATION}
                  onCloseClick={() => setSelectedMarker(null)}
                >
                  <div className="p-1 space-y-1 max-w-xs text-xs">
                    <p className="font-extrabold text-blue-900">{SCHOOL_LOCATION.name}</p>
                    <p className="text-[11px] text-slate-600">{SCHOOL_LOCATION.address}</p>
                    <button
                      onClick={openGoogleMapsDirections}
                      className="mt-1 text-[11px] text-blue-600 font-bold underline flex items-center gap-1"
                    >
                      <Navigation className="w-3 h-3" /> Get Directions
                    </button>
                  </div>
                </InfoWindow>
              )}

              {/* User Live Location Marker */}
              {userLocation && (
                <>
                  <AdvancedMarker
                    position={userLocation}
                    onClick={() => setSelectedMarker('user')}
                  >
                    <Pin background="#059669" glyphColor="#ffffff" borderColor="#10b981" scale={1.1} />
                  </AdvancedMarker>

                  {selectedMarker === 'user' && (
                    <InfoWindow
                      position={userLocation}
                      onCloseClick={() => setSelectedMarker(null)}
                    >
                      <div className="p-1 space-y-1 text-xs">
                        <p className="font-bold text-emerald-900">Your Current Position</p>
                        {distanceKm !== null && (
                          <p className="text-[11px] text-emerald-700 font-semibold">
                            {distanceKm} km from Don Bosco Poipet
                          </p>
                        )}
                      </div>
                    </InfoWindow>
                  )}
                </>
              )}
            </Map>
          </APIProvider>
        ) : (
          /* Interactive Embedded Google Map + Real-time Live GPS Tracker */
          <div className="relative w-full h-full">
            <iframe
              title="Don Bosco Technical School Poipet Location"
              src="https://maps.google.com/maps?q=Don+Bosco+Technical+School+Poipet,Palilai+1+Village,Poipet,Cambodia&t=h&z=17&ie=UTF8&iwloc=B&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />

            {/* Floating Live GPS Status Card Overlay */}
            <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm bg-slate-900/95 text-white p-4 rounded-2xl border border-slate-700/80 backdrop-blur-md shadow-2xl space-y-2.5 z-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400">
                  <MapPin className="w-4 h-4 text-rose-500 animate-bounce" />
                  <span>Don Bosco Technical School Poipet</span>
                </div>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold rounded-full">
                  Verified Location
                </span>
              </div>

              {userLocation && distanceKm !== null ? (
                <div className="p-2.5 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-300 font-semibold">Your Live GPS:</span>
                    <span className="text-emerald-400 font-bold">{userLocation.lat.toFixed(4)}°, {userLocation.lng.toFixed(4)}°</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-200">
                    <span>Distance to Campus:</span>
                    <strong className="text-emerald-400 text-sm font-black">{distanceKm} km</strong>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-slate-300">
                  Click <strong>"Locate My Position"</strong> above to pinpoint your current location & distance to Don Bosco Poipet.
                </p>
              )}

              <button
                onClick={openGoogleMapsDirections}
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition active:scale-95"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{currentLang === 'kh' ? 'បើក Google Maps នាំផ្លូវទិសដៅ' : 'Open Google Maps Navigation'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
