import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { AppProvider } from './context/AppContext';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <AppProvider>
          <AppRouter />
        </AppProvider>
      </LocationProvider>
    </AuthProvider>
  );
}