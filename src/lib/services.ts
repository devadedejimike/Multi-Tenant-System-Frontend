import api from './axios';
import type {
  AcademicSession, Announcement, Department, DepartmentBreakdown,
  Due, OutstandingDue, Payment, PaymentMethod, ReportSummary,
  RevenuePoint, Role, SafeUser,
} from './types';

interface ApiResponse<T> { success: boolean; data: T; error?: string; }

async function get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
  const res = await api.get<ApiResponse<T>>(url, { params });
  return res.data.data;
}

async function post<T>(url: string, body?: Record<string, unknown>): Promise<T> {
  const res = await api.post<ApiResponse<T>>(url, body);
  return res.data.data;
}

async function put<T>(url: string, body?: Record<string, unknown>): Promise<T> {
  const res = await api.put<ApiResponse<T>>(url, body);
  return res.data.data;
}

async function del<T>(url: string): Promise<T> {
  const res = await api.delete<ApiResponse<T>>(url);
  return res.data.data;
}

// Auth
export const authApi = {
  register: (input: { firstName: string; lastName: string; email: string; matricNumber: string; password: string; phone: string; departmentId: string }) =>
    post<{ user: SafeUser; token: string }>('/auth/register', input),
  login: (email: string, password: string) =>
    post<{ user: SafeUser; token: string }>('/auth/login', { email, password }),
  me: () => get<SafeUser>('/auth/me'),
  updateProfile: (input: Partial<Pick<SafeUser, 'firstName' | 'lastName' | 'phone' | 'profileImage'>>) =>
    put<SafeUser>('/auth/profile', input),
  changePassword: (oldPassword: string, newPassword: string) =>
    put<{ message: string }>('/auth/password', { oldPassword, newPassword }),
  forgotPassword: (email: string) =>
    post<{ message: string }>('/auth/forgot-password', { email }),
};

// Departments
export const departmentApi = {
  list: () => get<Department[]>('/departments'),
  getById: (id: string) => get<Department>(`/departments/${id}`),
  create: (input: Omit<Department, '_id' | 'createdAt'>) => post<Department>('/departments', input),
  update: (id: string, input: Partial<Department>) => put<Department>(`/departments/${id}`, input),
  remove: (id: string) => del<{ message: string }>(`/departments/${id}`),
};

// Users
export const userApi = {
  list: (params?: { role?: Role; departmentId?: string }) => get<SafeUser[]>('/users', params),
  getById: (id: string) => get<SafeUser>(`/users/${id}`),
  createExecutive: (input: { firstName: string; lastName: string; email: string; password: string; phone: string; departmentId: string }) =>
    post<SafeUser>('/users', input),
  update: (id: string, input: Partial<Pick<SafeUser, 'firstName' | 'lastName' | 'phone' | 'email' | 'isActive' | 'department' | 'role'>>) =>
    put<SafeUser>(`/users/${id}`, input),
  remove: (id: string) => del<{ message: string }>(`/users/${id}`),
};

// Dues
export const dueApi = {
  list: (params?: { departmentId?: string }) => get<Due[]>('/dues', params),
  getById: (id: string) => get<Due>(`/dues/${id}`),
  create: (input: { title: string; description: string; amount: number; departmentId: string; session: string; deadline: string }) =>
    post<Due>('/dues', input),
  update: (id: string, input: Partial<Due>) => put<Due>(`/dues/${id}`, input),
  remove: (id: string) => del<{ message: string }>(`/dues/${id}`),
};

// Payments
export const paymentApi = {
  list: (params?: { departmentId?: string; studentId?: string; status?: string }) => get<Payment[]>('/payments', params),
  getById: (id: string) => get<Payment>(`/payments/${id}`),
  create: (input: { dueId: string; paymentMethod: PaymentMethod; note?: string }) => post<Payment>('/payments', input),
  verify: (id: string) => put<Payment>(`/payments/${id}/verify`),
  reject: (id: string, note?: string) => put<Payment>(`/payments/${id}/reject`, { note }),
};

// Announcements
export const announcementApi = {
  list: (params?: { departmentId?: string }) => get<Announcement[]>('/announcements', params),
  getById: (id: string) => get<Announcement>(`/announcements/${id}`),
  create: (input: { title: string; message: string; departmentId: string }) => post<Announcement>('/announcements', input),
  update: (id: string, input: { title?: string; message?: string }) => put<Announcement>(`/announcements/${id}`, input),
  remove: (id: string) => del<{ message: string }>(`/announcements/${id}`),
};

// Sessions
export const sessionApi = {
  list: () => get<AcademicSession[]>('/sessions'),
  create: (name: string) => post<AcademicSession>('/sessions', { name }),
  activate: (id: string) => put<AcademicSession>(`/sessions/${id}/activate`),
  remove: (id: string) => del<{ message: string }>(`/sessions/${id}`),
};

// Reports
export const reportApi = {
  summary: () => get<ReportSummary>('/reports/summary'),
  revenue: () => get<RevenuePoint[]>('/reports/revenue'),
  departmentBreakdown: () => get<DepartmentBreakdown[]>('/reports/department-breakdown'),
  outstandingDues: () => get<OutstandingDue[]>('/reports/outstanding-dues'),
};
