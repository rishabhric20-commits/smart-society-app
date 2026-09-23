export type Role = 'RESIDENT' | 'ADMIN' | 'SECURITY' | 'STAFF';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  tower?: string;
  flatNo?: string;
  avatarUrl?: string;
}

export type ResidentType = 'OWNER' | 'TENANT';

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  phone?: string;
}

export interface Vehicle {
  id: string;
  type: 'FOUR_WHEELER' | 'TWO_WHEELER';
  vehicleNumber: string;
  parkingSlot?: string;
}

export interface Flat {
  id: string;
  tower: string;
  flatNo: string;
  floor: number;
  residentId?: string;
  residentName?: string;
  residentType?: ResidentType;
  residentPhone?: string;
  familyMembersCount: number;
  vehiclesCount: number;
}

export interface Tower {
  id: string;
  name: string; // e.g. "Tower A"
  totalFlats: number;
  floors: number;
}

export type ComplaintCategory = 'Plumbing' | 'Electrical' | 'Lift' | 'Cleaning' | 'Security' | 'Water' | 'Other';
export type ComplaintStatus = 'OPEN' | 'ASSIGNED' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface ComplaintHistory {
  status: ComplaintStatus;
  updatedAt: string;
  updatedBy: string;
  note?: string;
}

export interface Complaint {
  id: string;
  title: string;
  category: ComplaintCategory;
  description: string;
  photoUrl?: string;
  residentId: string;
  residentName: string;
  tower: string;
  flatNo: string;
  status: ComplaintStatus;
  assignedStaffId?: string;
  assignedStaffName?: string;
  createdAt: string;
  updatedAt: string;
  history: ComplaintHistory[];
}

export type PaymentStatus = 'PENDING' | 'PAID' | 'OVERDUE';

export interface MaintenanceBill {
  id: string;
  residentId: string;
  residentName: string;
  tower: string;
  flatNo: string;
  month: string; // e.g. "August 2026"
  dueDate: string;
  baseAmount: number;
  lateFee: number;
  totalAmount: number;
  status: PaymentStatus;
  paidAt?: string;
  transactionId?: string;
  paymentMethod?: string;
}

export interface PaymentTransaction {
  id: string;
  billId: string;
  residentName: string;
  tower: string;
  flatNo: string;
  amount: number;
  method: string;
  paidAt: string;
  receiptNumber: string;
}

export type VisitorType = 'GUEST' | 'DELIVERY' | 'CAB' | 'SERVICE';
export type VisitorStatus = 'EXPECTED' | 'CHECKED_IN' | 'CHECKED_OUT' | 'PENDING_APPROVAL' | 'REJECTED';

export interface Visitor {
  id: string;
  name: string;
  phone: string;
  visitorType: VisitorType;
  residentId: string;
  residentName: string;
  tower: string;
  flatNo: string;
  expectedDate: string;
  expectedTime: string;
  qrCodeToken: string;
  status: VisitorStatus;
  vehicleNo?: string;
  entryTime?: string;
  exitTime?: string;
  approvalStatus?: 'APPROVED' | 'REJECTED' | 'PENDING';
  createdAt: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  category: 'ANNOUNCEMENT' | 'MAINTENANCE' | 'FESTIVAL' | 'MEETING' | 'EMERGENCY';
  isPinned: boolean;
  targetTower: string; // "ALL" or specific tower
  attachmentUrl?: string;
  createdAt: string;
  author: string;
  readCount: number;
  isRead?: boolean;
}

export interface Facility {
  id: string;
  name: string; // "Gym", "Swimming Pool", "Clubhouse", "Badminton Court", "Party Hall"
  description: string;
  capacity: number;
  openTime: string;
  closeTime: string;
  imageUrl: string;
  slotDurationMinutes: number;
  hourlyRate: number; // 0 for free facilities
}

export interface FacilitySlot {
  id: string;
  facilityId: string;
  startTime: string; // e.g. "06:00 AM"
  endTime: string;   // e.g. "07:00 AM"
  isBooked: boolean;
  bookedByResidentName?: string;
}

export interface FacilityBooking {
  id: string;
  facilityId: string;
  facilityName: string;
  residentId: string;
  residentName: string;
  tower: string;
  flatNo: string;
  date: string;
  timeSlot: string;
  amount: number;
  createdAt: string;
}

export type ExpenseCategory = 'Electricity' | 'Security' | 'Cleaning' | 'Repair' | 'Staff Salary' | 'Landscaping' | 'Other';

export interface SocietyExpense {
  id: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  vendorName?: string;
  receiptUrl?: string;
  notes?: string;
}

export interface FinancialSummary {
  monthlyCollection: number;
  monthlyExpenses: number;
  pendingMaintenance: number;
  netReserve: number;
}

export interface SystemAuditLog {
  id: string;
  action: string;
  details: string;
  timestamp: string;
  user: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  type: 'VISITOR_REQUEST' | 'COMPLAINT_UPDATE' | 'NOTICE' | 'BILL_ALERT';
  actionUrl?: string;
  relatedId?: string;
}
