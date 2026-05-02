import { createContext, useContext, useMemo, useState } from 'react';
import { generateCityData } from '../utils/dataGenerators';
import { KARNATAKA_DISTRICT_COORDS } from '../utils/constants';
import { useAuth } from './AuthContext';

const LocationContext = createContext(null);

function distanceKm(lat1, lon1, lat2, lon2) {
  const radius = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function nearestSupportedDistrict(latitude, longitude) {
  return Object.entries(KARNATAKA_DISTRICT_COORDS)
    .map(([district, coords]) => ({
      district,
      distance: distanceKm(latitude, longitude, coords.latitude, coords.longitude),
    }))
    .sort((a, b) => a.distance - b.distance)[0]?.district || 'Bengaluru';
}

export function LocationProvider({ children }) {
  const { user } = useAuth();
  const [selectionOverride, setSelectionOverride] = useState(null);
  const [showLocModal, setShowLocModal] = useState(false);
  const [gpsError, setGpsError] = useState('');

  const storedSelection = useMemo(() => {
    if (!user?.id) {
      return { state: 'Karnataka', district: 'Bengaluru' };
    }

    const storageKey = `location_${user.id}`;
    const stored = localStorage.getItem(storageKey);

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          return {
            state: parsed.state || 'Karnataka',
            district: parsed.district || user?.district || 'Bengaluru',
          };
        }
        localStorage.removeItem(storageKey);
      } catch {
        localStorage.removeItem(storageKey);
      }
    }

    return {
      state: user?.state || 'Karnataka',
      district: user?.district || 'Bengaluru',
    };
  }, [user?.id, user?.district, user?.state]);

  const activeSelection =
    (selectionOverride && selectionOverride.userId === user?.id)
      ? selectionOverride
      : storedSelection || { state: 'Karnataka', district: 'Bengaluru' };
  const selState = activeSelection.state;
  const selDistrict = activeSelection.district;

  const cityData = useMemo(
    () => generateCityData(selState, selDistrict),
    [selState, selDistrict]
  );

  const persistLocation = (state, district) => {
    if (!user?.id) return;
    localStorage.setItem(`location_${user.id}`, JSON.stringify({ state, district }));
  };

  const handleApplyLocation = (state, district) => {
    setSelectionOverride({ userId: user?.id, state, district });
    persistLocation(state, district);
    setGpsError('');
  };

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Browser GPS is not available.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const district = nearestSupportedDistrict(
          position.coords.latitude,
          position.coords.longitude
        );
        handleApplyLocation('Karnataka', district);
      },
      () => {
        setGpsError('Could not read GPS. Keeping selected district.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const coords = KARNATAKA_DISTRICT_COORDS[selDistrict] || KARNATAKA_DISTRICT_COORDS.Bengaluru;
  const location = {
    state: selState,
    district: selDistrict,
    latitude: coords.latitude,
    longitude: coords.longitude,
  };

  const value = {
    selState,
    selDistrict,
    location,
    cityData,
    hospitals: cityData.hospitals,
    donors: cityData.donors,
    bloodBanks: cityData.bloodBanks,
    showLocModal,
    setShowLocModal,
    handleApplyLocation,
    useCurrentLocation,
    gpsError,
    supportedDistricts: Object.keys(KARNATAKA_DISTRICT_COORDS),
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used within LocationProvider');
  return ctx;
}
