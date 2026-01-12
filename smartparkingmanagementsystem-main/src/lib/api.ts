export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return { error: data.detail || 'An error occurred' };
    }

    return { data };
  } catch (error) {
    console.error('API request failed:', error);
    return { error: 'Network error occurred' };
  }
}

// Example API functions
export const dashboardApi = {
  getStats: () => apiRequest<{
    total_parking_lots: number;
    total_violations: number;
    active_emergencies: number;
    total_ledger_entries: number;
    active_disputes: number;
  }>('/dashboard/stats'),
  
  getViolations: (skip = 0, limit = 10) => 
    apiRequest<any[]>(`/violations?skip=${skip}&limit=${limit}`),
    
  getContractorScore: (contractorId: number) =>
    apiRequest<{ score: number; total_violations: number; response_time: number }>(
      `/contractor/${contractorId}/score`
    ),
};
