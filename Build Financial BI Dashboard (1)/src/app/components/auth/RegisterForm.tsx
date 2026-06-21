import { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { apiService } from '../../services/api';

interface RegisterFormProps {
  onSwitchToLogin: () => void;
  onRegisterSuccess: (email: string) => void;
  onBackToLanding: () => void;
}

export function RegisterForm({ onSwitchToLogin, onRegisterSuccess, onBackToLanding }: RegisterFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const validateForm = () => {
    const newErrors: any = {};

    if (!name) {
      newErrors.name = 'Անունը պարտադիր է';
    } else if (!/^[a-zA-Z0-9]{4,20}$/.test(name)) {
      newErrors.name = 'Անունը պետք է լինի 4-20 տառ կամ թիվ և առանց բացատների';
    }

    if (!email) {
      newErrors.email = 'Էլ. հասցեն պարտադիր է';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Էլ. հասցեն անվավեր է';
    }

    if (!password) {
      newErrors.password = 'Գաղտնաբառը պարտադիր է';
    } else if (password.length < 8) {
      newErrors.password = 'Գաղտնաբառը պետք է առնվազն 8 նիշ լինի';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/.test(password)) {
      newErrors.password = 'Գաղտնաբառը պետք է պարունակի մեծ և փոքր տառեր, թիվ և հատուկ նշան';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Գաղտնաբառերը չեն համընկնում';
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
        const response = await apiService.register(email, password, name);
        if (response.success) {
          onRegisterSuccess(email);
        } else {
          setApiError(response.message || 'Գրանցումը ձախողվեց');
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
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#2D3E50' }}>Ստեղծել հաշիվ</h1>
            <p className="text-gray-600"></p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#2D3E50' }}>Անուն</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg pl-11 pr-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
                  style={{ color: '#2D3E50' }}
                  placeholder="Մուտքագրեք ձեր ամբողջական անունը"
                />
              </div>
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>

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
                  placeholder="Ստեղծեք գաղտնաբառ"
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

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#2D3E50' }}>Հաստատեք գաղտնաբառը</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg pl-11 pr-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 transition-all"
                  style={{ color: '#2D3E50' }}
                  placeholder="Հաստատեք ձեր գաղտնաբառը"
                />
              </div>
              {errors.confirmPassword && <p className="text-red-600 text-sm mt-1">{errors.confirmPassword}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full text-white font-medium py-3 rounded-lg transition-all shadow-md hover:shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#2D3E50' }}
            >
              {isLoading ? 'Գրանցվում է...' : 'Գրանցվել'}
            </button>
          </form>

          {apiError && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{apiError}</p>
            </div>
          )}

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Գրանցված եք?{' '}
              <button
                onClick={onSwitchToLogin}
                className="font-medium transition-colors hover:opacity-80"
                style={{ color: '#baba88 ' }}
              >
                Մուտք
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
