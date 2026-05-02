import { useState, useEffect } from 'react';
import { useLocation } from '../../context/LocationContext';
import { useApp } from '../../context/AppContext';
import { BLOOD_TYPES } from '../../utils/constants';
import { donorService, hospitalService, bloodBankService, requestService } from '../../services/api';
import { toDisplayBloodGroup } from '../../utils/bloodGroups';

function districtFromLocation(value) {
  return value?.split(',')[0]?.trim();
}

function distanceKm(lat1, lon1, lat2, lon2) {
  if ([lat1, lon1, lat2, lon2].some((value) => value === null || value === undefined)) return Infinity;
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

export default function Dashboard() {
  const { openRequest } = useApp();
  const { location } = useLocation();

  const [donors, setDonors] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [bloodBanks, setBloodBanks] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [donorsRes, hospitalsRes, bloodBanksRes, requestsRes] = await Promise.all([
          donorService.getAll(),
          hospitalService.getAll(),
          bloodBankService.getAll(),
          requestService.getAll()
        ]);
        
        const district = location.district;
        setDonors((donorsRes.data || []).filter((donor) =>
          distanceKm(location.latitude, location.longitude, donor.latitude, donor.longitude) <= 80
        ));
        setHospitals((hospitalsRes.data || []).filter((hospital) => districtFromLocation(hospital.location) === district));
        setBloodBanks((bloodBanksRes.data || []).filter((bank) => districtFromLocation(bank.location) === district));
        setRequests((requestsRes.data || []).filter((request) => districtFromLocation(request.hospital?.location) === district));
      } catch (err) {
        console.error("Dashboard fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [location.district, location.latitude, location.longitude]);

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading Dashboard Data...</div>;
  }

  // Calculate live stats
  const totalDonors = donors.length;
  // A quick stub for total blood units from bloodbanks
  const totalUnits = bloodBanks.reduce((sum, bank) => sum + (bank.inventory?.reduce((a, inv) => a + inv.units, 0) || 0), 0);
  
  return (
    <div className="flex flex-col gap-5">
      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-3.5">
        <div className="card text-center p-4" style={{ border: '1px solid rgba(220,38,38,0.2)' }}>
          <div className="text-2xl mb-1">🩸</div>
          <div className="text-xs text-gray-500">Registered Donors</div>
          <div className="text-xl font-bold text-red-600">{totalDonors.toLocaleString()}</div>
        </div>
        <div className="card text-center p-4" style={{ border: '1px solid rgba(67,97,238,0.2)' }}>
          <div className="text-2xl mb-1">🏥</div>
          <div className="text-xs text-gray-500">Partner Hospitals</div>
          <div className="text-xl font-bold text-blue-600">{hospitals.length.toLocaleString()}</div>
        </div>
        <div className="card text-center p-4" style={{ border: '1px solid rgba(245,158,11,0.2)' }}>
          <div className="text-2xl mb-1">🏦</div>
          <div className="text-xs text-gray-500">Blood Banks</div>
          <div className="text-xl font-bold text-amber-500">{bloodBanks.length.toLocaleString()}</div>
        </div>
        <div className="card text-center p-4" style={{ border: '1px solid rgba(16,185,129,0.2)' }}>
          <div className="text-2xl mb-1">🩸</div>
          <div className="text-xs text-gray-500">Blood Units Available</div>
          <div className="text-xl font-bold text-green-500">{totalUnits.toLocaleString()}</div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_290px] gap-4.5">
        <div className="card">
          <div className="font-bold text-sm mb-3">Live Network Status</div>
          <div className="h-[200px] flex items-center justify-center border border-dashed border-gray-200 rounded bg-gray-50/50">
             <div className="text-sm text-gray-400">Network Map visualization Placeholder</div>
          </div>
        </div>
        
        <div className="card max-h-[300px] overflow-y-auto">
          <div className="text-[13px] font-bold mb-3" style={{ color: 'var(--color-text-secondary)' }}>Live Requests</div>
          {requests.slice(0, 8).map((req, i) => (
             <div key={req.id || i} className="border-b border-gray-100 py-2 last:border-0 text-xs">
                <div className="flex justify-between items-center mb-1">
                   <div className="font-semibold text-gray-800">Hospital #{req.hospitalId?.substring(0,4)}</div>
                   <div className="bg-red-50 text-red-600 font-bold px-1.5 rounded">{toDisplayBloodGroup(req.bloodGroup)}</div>
                </div>
                <div className="text-gray-500">{req.unitsRequired} units - {req.status}</div>
             </div>
          ))}
          {requests.length === 0 && <div className="text-xs text-gray-400">No active requests</div>}
        </div>
      </div>

      <div className="card">
        <div className="font-bold text-sm mb-3.5">Recent Donors Joined</div>
        <div className="flex gap-3 flex-wrap">
          {donors.slice(0, 4).map((d) => (
            <div key={d.id} className="flex-1 min-w-[180px] rounded-xl p-3 px-3.5" style={{ background: 'var(--color-bg-surface)', border: '1px solid rgba(16,185,129,0.14)' }}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-bold text-[13px]">{d.user?.name || "Donor"}</span>
                <span className="font-black text-[15px]" style={{ color: 'var(--color-primary)' }}>{toDisplayBloodGroup(d.bloodGroup)}</span>
              </div>
              <div className="text-xs mb-2.5" style={{ color: 'var(--color-text-muted)' }}>📍 Last Donated: {d.lastDonated ? new Date(d.lastDonated).toLocaleDateString() : 'Never'}</div>
              <button 
                onClick={() => openRequest({ ...d, name: d.user?.name, blood: toDisplayBloodGroup(d.bloodGroup) }, 'donor')} 
                className="btn btn-red w-full py-1.5 text-xs text-white bg-red-600 rounded">
                Request
              </button>
            </div>
          ))}
          {donors.length === 0 && <div className="text-sm text-gray-400 p-2">No donors available.</div>}
        </div>
      </div>
    </div>
  );
}
