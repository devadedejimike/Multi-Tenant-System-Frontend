export type Role = 'super_admin' | 'executive' | 'student';

export interface Department {
  _id: string;
  name: string;
  code: string;
  faculty: string;
  description: string;
  logo: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface SafeUser {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  matricNumber: string;
  phone: string;
  role: Role;
  department: string | Department | null;
  profileImage: string;
  isActive: boolean;
  createdAt: string;
}

export interface Due {
  _id: string;
  title: string;
  description: string;
  amount: number;
  department: string | Department;
  session: string;
  deadline: string;
  createdBy: string | SafeUser;
  status: 'active' | 'inactive';
  createdAt: string;
}

export type PaymentStatus = 'pending' | 'verified' | 'rejected';
export type PaymentMethod = 'bank_transfer' | 'card' | 'cash' | 'pos';

export interface Payment {
  _id: string;
  student: string | SafeUser;
  due: string | Due;
  department: string | Department;
  amount: number;
  paymentReference: string;
  paymentMethod: PaymentMethod;
  receiptNumber: string;
  paymentDate: string;
  status: PaymentStatus;
  verifiedBy: string | SafeUser | null;
  verifiedAt: string | null;
  note: string;
  createdAt: string;
}

export interface Announcement {
  _id: string;
  title: string;
  message: string;
  department: string | Department;
  createdBy: string | SafeUser;
  createdAt: string;
}

export interface AcademicSession {
  _id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
}

export interface ApiResult<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface ReportSummary {
  totalDepartments: number;
  totalStudents: number;
  totalExecutives: number;
  totalDues: number;
  totalPayments: number;
  pendingPayments: number;
  verifiedPayments: number;
  rejectedPayments: number;
  totalRevenue: number;
  outstandingDues: number;
  recentPayments: Payment[];
}

export interface RevenuePoint {
  label: string;
  revenue: number;
  payments: number;
}

export interface DepartmentBreakdown {
  name: string;
  students: number;
  revenue: number;
  payments: number;
}

export interface OutstandingDue {
  student: SafeUser;
  due: Due;
  amount: number;
}
