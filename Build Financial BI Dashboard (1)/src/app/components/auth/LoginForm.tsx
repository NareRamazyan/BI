import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowLeft, BarChart3 } from 'lucide-react';
import { apiService } from '../../services/api';

interface LoginFormProps {
  onSwitchToRegister: () => void;
  onLoginSuccess: () => void;
  onBackToLanding: () => void;
}

export function LoginForm({ onSwitchToRegister, onLoginSuccess, onBackToLanding }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Էլ. հասցեն պարտադիր է';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Էլ. հասցեն անվավեր է';
    }

    if (!password) {
      newErrors.password = 'Գաղտնաբառը պարտադիր է';
    } else if (password.length < 6) {
      newErrors.password = 'Գաղտնաբառը պետք է առնվազն 6 նիշ լինի';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setApiError('');
  if (validateForm()) {
    setIsLoading(true);
    try {
      const response = await apiService.login(email, password);
      
      // ՍՏՈՒԳԻՐ ՍԱ ՏԵՐՄԻՆԱԼՈՒՄ (F12 -> Console)
      console.log("Server Response:", response);

      if (response.success && response.data?.token) {
        localStorage.setItem('token', response.data.token);
        console.log("Token saved to localStorage!"); // Սա պետք է տպվի
        onLoginSuccess();
      } else {
        setApiError(response.message || 'Մուտքը ձախողվեց');
      }
    } catch (error) {
      setApiError('Ցանցային սխալ. Խնդրում ենք փորձել կրկին.');
    } finally {
      setIsLoading(false);
    }
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        <button
          onClick={onBackToLanding}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
<span>Վերադառնալ</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#2D3E50' }}>
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#2D3E50' }}>Բարի վերադարձ</h1>
            <p className="text-gray-600"></p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#2D3E50' }}>Էլ. հասցե</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg pl-11 pr-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
                  style={{ color: '#2D3E50' }}
                  placeholder="Մուտքագրեք ձեր էլ. հասցեն"
                />
              </div>
              {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#2D3E50' }}>Գաղտնաբառ</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg pl-11 pr-12 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
                  style={{ color: '#2D3E50' }}
                  placeholder="Մուտքագրեք ձեր գաղտնաբառը"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full text-white font-medium py-3 rounded-lg transition-all shadow-md hover:shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#2D3E50' }}
            >
              {isLoading ? 'Մուտք է կատարվում...' : 'Մուտք'}
            </button>
          </form>

          {apiError && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{apiError}</p>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Հաշիվ չունե՞ք:{' '}
              <button
                onClick={onSwitchToRegister}
                className="font-medium transition-colors hover:opacity-80"
                style={{ color: '#baba88 ' }}
              >
                Գրանցվել
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
