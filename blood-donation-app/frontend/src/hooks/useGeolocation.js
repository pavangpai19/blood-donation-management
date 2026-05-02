import { useState, useEffect } from 'react';

/**
 * Hook for browser geolocation.
 * Returns { latitude, longitude, error, loading }.
 */
export default function useGeolocation() {
  const [state, setState] = useState(() => ({
    latitude: null,
    longitude: null,
    error: navigator.geolocation ? null : 'Geolocation not supported',
    loading: Boolean(navigator.geolocation),
  }));

  useEffect(() => {
    if (!navigator.geolocation) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          error: null,
          loading: false,
        });
      },
      (err) => {
        setState((s) => ({ ...s, error: err.message, loading: false }));
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  return state;
}
