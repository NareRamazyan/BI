class ApiService {
  private baseURL: string;

  constructor() {
    this.baseURL = (import.meta as any).env.VITE_BACKEND_URL || 'http://localhost:5000';
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    };

    const token = localStorage.getItem('token');
    if (token) {
      (config.headers as any).Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  async register(email: string, password: string, name: string) {
    try {
      const response = await this.request<{ success: boolean; message: string }>('/api/register', {
        method: 'POST',
        body: JSON.stringify({ login: name, email, pass: password }),
      });
      return { success: response.success, data: null, message: response.message };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async login(email: string, password: string) {
    try {
      const response = await this.request<{ auth: boolean; token: string; user: any }>('/api/login', {
        method: 'POST',
        body: JSON.stringify({ identifier: email, pass: password }),
      });
      return { 
        success: response.auth, 
        data: response.auth ? { token: response.token, user: response.user } : null, 
        message: response.auth ? 'Login successful' : 'Login failed' 
      };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async verifyOTP(email: string, otp: string) {
    try {
      const response = await this.request<{ success: boolean; message: string; token: string; user: any }>('/api/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ email, otp }),
      });
      return { 
        success: response.success, 
        data: response.success ? { token: response.token, user: response.user } : null, 
        message: response.message 
      };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async getData() {
    try {
      const data = await this.request<any>('/api/data');
      return { success: true, data };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async saveData(data: any) {
    try {
      const response = await this.request<any>('/api/save-data', {
        method: 'POST',
        body: JSON.stringify({ transactions: data }),
      });
      return { success: true, data: response, message: 'Data saved successfully' };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async getHistory() {
    try {
      const data = await this.request<any>('/api/history');
      return { success: true, data };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async uploadHistory(fileName: string, transactions: any[]) {
    try {
      const response = await this.request<any>('/api/history', {
        method: 'POST',
        body: JSON.stringify({ 
            fileName, 
            data: transactions 
        }),
      });
      return { success: true, data: response, message: 'History uploaded successfully' };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }
  async deleteHistory(id: string) {
    try {
      const response = await this.request<any>(`/api/history/${id}`, {
        method: 'DELETE',
      });
      return { success: true, data: response, message: 'History deleted successfully' };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async getProfile() {
    try {
      const data = await this.request<any>('/api/profile');
      return { success: true, data };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async updateProfile(updates: { name?: string; email?: string; phone?: string; login?: string }) {
    try {
      const response = await this.request<any>('/api/profile', {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
      return { success: true, data: response, message: 'Profile updated successfully' };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }

  async chat(message: string) {
    try {
      const response = await this.request<any>('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message }),
      });
      return { success: true, data: response, message: 'Chat response received' };
    } catch (error) {
      return { success: false, data: null, message: (error as Error).message };
    }
  }
}

export const apiService = new ApiService();