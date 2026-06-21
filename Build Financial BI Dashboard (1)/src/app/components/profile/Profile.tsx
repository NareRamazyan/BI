import { User, Mail, Shield, Bell, Palette, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { apiService } from '../../services/api';

export function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    login: '',
    phone: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await apiService.getProfile();
      if (response.success && response.data?.user) {
        setProfile({
          name: response.data.user.name || response.data.user.login,
          email: response.data.user.email,
          login: response.data.user.login,
          phone: response.data.user.phone || ''
        });
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    setMessage('');
    try {
      const response = await apiService.updateProfile({
        name: profile.name,
        email: profile.email,
        phone: profile.phone 
      });
      if (response.success) {
        setMessage('Պրոֆիլը հաջողությամբ պահպանվեց!');
        await loadProfile(); 
      } else {
        setMessage(response.message || 'Պրոֆիլի պահպանումը ձախողվեց');
      }
    } catch (error) {
      setMessage('Ցանցային սխալ. Խնդրում ենք փորձել կրկին.');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="space-y-6">
      {/* Profile Info */}
      <div className="bg-white border border-gray-200 shadow-md rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-6" style={{ color: '#2D3E50' }}>Պրոֆիլի տվյալներ</h3>

        <div className="flex items-center gap-6 mb-8">
          <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2D3E50' }}>
            <User className="w-12 h-12 text-white font-semibold" />
          </div>
          <div className="flex-1">
            <h4 className="text-2xl font-semibold mb-1" style={{ color: '#2D3E50' }}>{profile.name}</h4>
            <p className="text-gray-600">{profile.email}</p>
            <button className="mt-3 text-sm transition-colors hover:opacity-80" style={{ color: '#baba88' }}>
              Փոփոխել պրոֆիլի լուսանկար
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Ամբողջական անուն</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 transition-all"
              style={{ color: '#2D3E50' }}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-2">Էլ. հասցե</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 transition-all"
              style={{ color: '#2D3E50' }}
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-2">Հեռախոս</label>
            <input
              type="tel"
              value={profile.phone || ''} 
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 transition-all"
              style={{ color: '#2D3E50' }}
              placeholder="+1 (555) 123-4567"
            />
          </div>
          {message && (
            <p className={`text-sm ${message.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
              {message}
            </p>
          )}

          <button 
            onClick={handleSave}
            disabled={isLoading}
            className="text-white font-semibold px-6 py-3 rounded-lg transition-colors hover:opacity-90 disabled:opacity-50"
            style={{ backgroundColor: '#2D3E50' }}
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      

      {/* Danger Zone */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        
        <button className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          Ջնջել հաշիվը
        </button>
      </div>
    </div>
  );
}
