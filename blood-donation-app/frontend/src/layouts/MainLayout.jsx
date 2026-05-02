import { Outlet, NavLink, useLocation as useRouterLocation, useNavigate } from 'react-router-dom';
import { useLocation } from '../context/LocationContext';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { NAV_ITEMS, ROLE_NAV_ITEMS, PAGE_SUBTITLES } from '../utils/constants';
import LocationModal from '../modals/LocationModal/LocationModal';
import RequestModal from '../modals/RequestModal/RequestModal';

export default function MainLayout() {
  const { selState, selDistrict, hospitals, showLocModal, setShowLocModal, handleApplyLocation, useCurrentLocation, gpsError } = useLocation();
  const { pulse, reqTarget, reqType, closeRequest } = useApp();
  const { user, isAuthenticated, logout } = useAuth();
  const routerLocation = useRouterLocation();
  const navigate = useNavigate();

  const criticalHosp = hospitals.find((h) => h.urgency === 'critical');
  const allNavItems = NAV_ITEMS.find((n) => n.path === routerLocation.pathname);
  const roleNav = user ? ROLE_NAV_ITEMS[user.role] : null;
  const currentTitle = allNavItems?.label ||
    (roleNav?.path === routerLocation.pathname ? roleNav.label : 'Dashboard');
  const subtitle = PAGE_SUBTITLES[routerLocation.pathname] || '';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen relative" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-primary)' }}>
      {/* Background */}
      <div className="fixed inset-0 z-0" style={{ background: 'var(--color-bg-root)' }}>
        <div className="absolute -top-[20%] -left-[10%] w-1/2 h-1/2 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.08), transparent 70%)' }} />
        <div className="absolute -bottom-[20%] -right-[10%] w-1/2 h-3/5 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(67,97,238,0.07), transparent 70%)' }} />
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Sidebar */}
      <aside className="w-[240px] h-screen sticky top-0 z-10 flex-shrink-0 flex flex-col py-6 px-4 overflow-y-auto" style={{ background: 'var(--color-bg-sidebar)', backdropFilter: 'blur(20px)', borderRight: '1px solid var(--color-border-subtle)' }}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-5 px-1.5">
          <div className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(220,38,38,0.09)', border: '1px solid rgba(220,38,38,0.27)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" fill="#DC2626" /></svg>
          </div>
          <div>
            <div className="font-extrabold text-base tracking-tight">LifeFlow</div>
            <div className="text-[9px] tracking-wider" style={{ color: 'var(--color-text-ghost)' }}>BLOOD MANAGEMENT</div>
          </div>
        </div>

        {/* Location Selector */}
        <button onClick={() => setShowLocModal(true)} className="w-full text-left rounded-[10px] p-2.5 mb-3.5 flex flex-col gap-0.5 cursor-pointer transition-all duration-150" style={{ background: 'rgba(220,38,38,0.06)', border: '1px solid rgba(220,38,38,0.2)', fontFamily: 'inherit' }}>
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-bold tracking-wider" style={{ color: 'var(--color-text-dim)' }}>📍 LOCATION</span>
            <span className="text-[9px] font-bold" style={{ color: 'var(--color-primary)' }}>CHANGE ✏️</span>
          </div>
          <span className="text-xs font-extrabold" style={{ color: 'var(--color-primary)' }}>{selDistrict}</span>
          <span className="text-[10px]" style={{ color: 'var(--color-text-dim)' }}>{selState}</span>
        </button>

        {/* Navigation */}
        <nav className="flex flex-col gap-0.5 flex-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2.5 rounded-[9px] text-[13px] no-underline relative transition-all duration-150 ${
                  isActive ? 'font-semibold' : 'font-normal'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'rgba(220,38,38,0.12)' : 'transparent',
                color: isActive ? '#fff' : 'var(--color-text-muted)',
              })}
            >
              {({ isActive }) => (
                <>
                  <span className="text-sm w-[18px] text-center">{item.icon}</span>
                  {item.label}
                  {isActive && <div className="absolute right-2.5 w-[5px] h-[5px] rounded-full" style={{ background: 'var(--color-primary)' }} />}
                </>
              )}
            </NavLink>
          ))}

          {/* Role-specific dashboard nav */}
          {roleNav && (
            <>
              <div className="h-px my-2" style={{ background: 'var(--color-border-subtle)' }} />
              <NavLink
                to={roleNav.path}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2.5 rounded-[9px] text-[13px] no-underline relative transition-all duration-150 ${
                    isActive ? 'font-semibold' : 'font-normal'
                  }`
                }
                style={({ isActive }) => ({
                  background: isActive ? 'rgba(220,38,38,0.12)' : 'transparent',
                  color: isActive ? '#fff' : 'var(--color-text-muted)',
                })}
              >
                {({ isActive }) => (
                  <>
                    <span className="text-sm w-[18px] text-center">{roleNav.icon}</span>
                    {roleNav.label}
                    {isActive && <div className="absolute right-2.5 w-[5px] h-[5px] rounded-full" style={{ background: 'var(--color-primary)' }} />}
                  </>
                )}
              </NavLink>
            </>
          )}
        </nav>

        {/* Critical Alert */}
        {criticalHosp && (
          <div className="mt-auto pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex gap-2 items-center p-2.5 rounded-[9px]" style={{ background: 'rgba(255,45,85,0.06)', border: '1px solid rgba(255,45,85,0.19)' }}>
              <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: 'var(--color-accent-critical)', boxShadow: '0 0 0 4px rgba(255,45,85,0.2)' }} />
              <div>
                <div className="text-[10px] font-bold" style={{ color: 'var(--color-accent-critical)' }}>CRITICAL NEED</div>
                <div className="text-[11px] mt-px" style={{ color: 'rgba(255,255,255,0.55)' }}>O- at {criticalHosp.name.split(' ').slice(0, 2).join(' ')}</div>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 relative z-[1]">
        <header className="flex items-center justify-between px-7 py-4 sticky top-0 z-[9]" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'var(--color-bg-header)', backdropFilter: 'blur(10px)' }}>
          <div>
            <h1 className="text-[22px] font-extrabold mb-0.5 tracking-tight">{currentTitle}</h1>
            <p className="text-[13px] m-0" style={{ color: 'var(--color-text-dim)' }}>{subtitle}</p>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="live-badge">
              <div className="status-dot" style={{ background: pulse ? '#10B981' : '#059669', transition: 'background 0.5s' }} />
              <span>LIVE</span>
            </div>
            <button onClick={() => setShowLocModal(true)} className="btn btn-outline flex items-center gap-1.5 text-xs py-1.5 px-3.5">
              📍 {selDistrict}, {selState.length > 12 ? selState.slice(0, 12) + '…' : selState}
            </button>
            {isAuthenticated ? (
              <>
                <NavLink to={ROLE_NAV_ITEMS[user.role]?.path || '/'} className="btn btn-outline flex items-center gap-1.5 text-xs py-1.5 px-3.5 no-underline">
                  {user.name}
                </NavLink>
                <button onClick={handleLogout} className="btn btn-outline text-xs py-1.5 px-3.5">Logout</button>
              </>
            ) : (
              <NavLink to="/login" className="btn btn-red no-underline text-sm">Login</NavLink>
            )}
          </div>
        </header>

        <div className="flex-1 p-[26px] overflow-y-auto">
          <Outlet />
        </div>
      </main>

      {/* Modals */}
      {reqTarget && <RequestModal target={reqTarget} type={reqType} onClose={closeRequest} />}
      {showLocModal && (
        <LocationModal
          selState={selState}
          selDistrict={selDistrict}
          onApply={handleApplyLocation}
          onUseCurrentLocation={useCurrentLocation}
          gpsError={gpsError}
          onClose={() => setShowLocModal(false)}
        />
      )}
    </div>
  );
}
