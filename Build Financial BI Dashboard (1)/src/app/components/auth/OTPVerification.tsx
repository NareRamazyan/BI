import { useState, useRef, useEffect } from 'react';
import { Mail } from 'lucide-react';
import { apiService } from '../../services/api';

interface OTPVerificationProps {
  email: string;
  onVerifySuccess: () => void;
  onBack: () => void;
}

export function OTPVerification({ email, onVerifySuccess, onBack }: OTPVerificationProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split('').forEach((char, i) => {
      if (i < 6) newOtp[i] = char;
    });
    setOtp(newOtp);

    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join('');

    if (otpValue.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    setIsLoading(true);
    try {
      const response = await apiService.verifyOTP(email, otpValue);
      if (response.success && response.data?.token) {
        localStorage.setItem('token', response.data.token);
        onVerifySuccess();
      } else {
        setError(response.message || 'OTP կոդը անվավեր է');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
    // Mock resend - would call backend
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: '#2D3E50' }}>
              <Mail className="w-8 h-8 text-white" />
            </div>
              <h1 className="text-3xl font-bold mb-2" style={{ color: '#2D3E50' }}>Հաստատեք ձեր էլ. փոստը</h1>
              <p className="text-gray-600">
                Մենք ուղարկել ենք 6-թվանշանի կոդ այս հասցեին
              <br />
              <span className="font-semibold" style={{ color: '#2D3E50' }}>{email}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex gap-2 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-12 h-14 bg-white border border-gray-300 rounded-lg text-center text-2xl focus:outline-none focus:ring-2 transition-all"
                  style={{ color: '#2D3E50' }}
                />
              ))}
            </div>

            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full text-white font-medium py-3 rounded-lg transition-all shadow-md hover:shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#2D3E50' }}
            >
              {isLoading ? 'Փաստում է...' : 'Հաստատել'}
            </button>

            <div className="text-center space-y-3">
              <p className="text-gray-600 text-sm">
                Չեք ստացել կոդը?{' '}
                <button
                  type="button"
                  onClick={handleResend}
                  className="font-medium transition-colors hover:opacity-80"
                  style={{ color: '#2D3E50' }}
                >
                  Կրկին ուղարկել
                </button>
              </p>
              <button
                type="button"
                onClick={onBack}
                className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                ← Վերադառնալ գրանցմանը
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
