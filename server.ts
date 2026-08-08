import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  User, Flat, Tower, Complaint, MaintenanceBill, PaymentTransaction,
  Visitor, Notice, Facility, FacilitySlot, FacilityBooking, SocietyExpense,
  NotificationItem, FinancialSummary, SystemAuditLog
} from './src/types.js';

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = 3000;

  // --- SEED DATA ---
  let users: User[] = [
    {
      id: 'usr_admin',
      name: 'Rishabh Yadav (Society Owner & Admin)',
      email: 'admin@smartsociety.com',
      phone: '+91 70077 67076',
      role: 'ADMIN',
      avatarUrl: '/src/assets/images/rishabh_owner_avatar_1786162509285.jpg'
    },
    {
      id: 'usr_resident_1',
      name: 'Rishabh Yadav',
      email: 'owner@smartsociety.com',
      phone: '+91 70077 67076',
      role: 'RESIDENT',
      tower: 'Tower A',
      flatNo: 'A-101',
      avatarUrl: '/src/assets/images/rishabh_owner_avatar_1786162509285.jpg'
    },
    {
      id: 'usr_resident_2',
      name: 'Aman Verma',
      email: 'aman@smartsociety.com',
      phone: '+91 98222 33445',
      role: 'RESIDENT',
      tower: 'Tower A',
      flatNo: 'A-102',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'usr_resident_3',
      name: 'Priya Sharma',
      email: 'priya@smartsociety.com',
      phone: '+91 98333 44556',
      role: 'RESIDENT',
      tower: 'Tower A',
      flatNo: 'A-103',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'usr_security',
      name: 'Gate 1 Security Officer',
      email: 'security@smartsociety.com',
      phone: '+91 98999 00112',
      role: 'SECURITY',
      avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80'
    },
    {
      id: 'usr_staff_1',
      name: 'Vikram Sharma (Electrician & Plumber)',
      email: 'staff@smartsociety.com',
      phone: '+91 98777 66554',
      role: 'STAFF',
      avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80'
    }
  ];

  let towers: Tower[] = [
    { id: 'tow_a', name: 'Tower A', totalFlats: 20, floors: 5 },
    { id: 'tow_b', name: 'Tower B', totalFlats: 20, floors: 5 },
    { id: 'tow_c', name: 'Tower C', totalFlats: 16, floors: 4 }
  ];

  let flats: Flat[] = [
    { id: 'flt_101', tower: 'Tower A', flatNo: 'A-101', floor: 1, residentId: 'usr_resident_1', residentName: 'Rishabh Yadav', residentType: 'OWNER', residentPhone: '+91 70077 67076', familyMembersCount: 3, vehiclesCount: 2 },
    { id: 'flt_102', tower: 'Tower A', flatNo: 'A-102', floor: 1, residentId: 'usr_resident_2', residentName: 'Aman Verma', residentType: 'TENANT', residentPhone: '+91 98222 33445', familyMembersCount: 2, vehiclesCount: 1 },
    { id: 'flt_103', tower: 'Tower A', flatNo: 'A-103', floor: 1, residentId: 'usr_resident_3', residentName: 'Priya Sharma', residentType: 'OWNER', residentPhone: '+91 98333 44556', familyMembersCount: 4, vehiclesCount: 2 },
    { id: 'flt_201', tower: 'Tower B', flatNo: 'B-201', floor: 2, residentId: undefined, residentName: 'Sunil Mehta', residentType: 'OWNER', residentPhone: '+91 98444 55667', familyMembersCount: 3, vehiclesCount: 1 },
    { id: 'flt_202', tower: 'Tower B', flatNo: 'B-202', floor: 2, residentId: undefined, residentName: 'Kavita Roy', residentType: 'TENANT', residentPhone: '+91 98555 66778', familyMembersCount: 1, vehiclesCount: 1 }
  ];

  let complaints: Complaint[] = [
    {
      id: 'cmp_101',
      title: 'Kitchen Pipe Water Leakage',
      category: 'Plumbing',
      description: 'Major water leakage under the kitchen sink causing water build-up on floor.',
      photoUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=500&auto=format&fit=crop&q=80',
      residentId: 'usr_resident_1',
      residentName: 'Rishabh',
      tower: 'Tower A',
      flatNo: 'A-101',
      status: 'ASSIGNED',
      assignedStaffId: 'usr_staff_1',
      assignedStaffName: 'Vikram Sharma',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 86400000).toISOString(),
      history: [
        { status: 'OPEN', updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(), updatedBy: 'Rishabh' },
        { status: 'ASSIGNED', updatedAt: new Date(Date.now() - 86400000).toISOString(), updatedBy: 'Rishabh Yadav (Admin)', note: 'Assigned to Vikram Sharma' }
      ]
    },
    {
      id: 'cmp_102',
      title: 'Main Lobby Light Flickering',
      category: 'Electrical',
      description: 'The LED tube light near Tower A elevator foyer is flickering constantly.',
      residentId: 'usr_resident_2',
      residentName: 'Aman Verma',
      tower: 'Tower A',
      flatNo: 'A-102',
      status: 'IN_PROGRESS',
      assignedStaffId: 'usr_staff_1',
      assignedStaffName: 'Vikram Sharma',
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      history: [
        { status: 'OPEN', updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(), updatedBy: 'Aman Verma' },
        { status: 'ASSIGNED', updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(), updatedBy: 'Admin' },
        { status: 'IN_PROGRESS', updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(), updatedBy: 'Vikram Sharma', note: 'Replacing ballast and LED tube' }
      ]
    },
    {
      id: 'cmp_103',
      title: 'Common Area Garbage Clearance',
      category: 'Cleaning',
      description: 'Dry leaves and trash accumulated near the badminton court entrance.',
      residentId: 'usr_resident_3',
      residentName: 'Priya Sharma',
      tower: 'Tower A',
      flatNo: 'A-103',
      status: 'RESOLVED',
      assignedStaffId: 'usr_staff_1',
      assignedStaffName: 'Vikram Sharma',
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      history: [
        { status: 'OPEN', updatedAt: new Date(Date.now() - 86400000 * 5).toISOString(), updatedBy: 'Priya Sharma' },
        { status: 'RESOLVED', updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(), updatedBy: 'Vikram Sharma', note: 'Cleaned and sanitized area' }
      ]
    }
  ];

  let maintenanceBills: MaintenanceBill[] = [
    {
      id: 'bill_aug_101',
      residentId: 'usr_resident_1',
      residentName: 'Rishabh',
      tower: 'Tower A',
      flatNo: 'A-101',
      month: 'August 2026',
      dueDate: '15 Aug 2026',
      baseAmount: 2500,
      lateFee: 50,
      totalAmount: 2550,
      status: 'PENDING'
    },
    {
      id: 'bill_jul_101',
      residentId: 'usr_resident_1',
      residentName: 'Rishabh',
      tower: 'Tower A',
      flatNo: 'A-101',
      month: 'July 2026',
      dueDate: '15 Jul 2026',
      baseAmount: 2500,
      lateFee: 0,
      totalAmount: 2500,
      status: 'PAID',
      paidAt: '10 Jul 2026',
      transactionId: 'TXN_98712345',
      paymentMethod: 'UPI (Google Pay)'
    },
    {
      id: 'bill_aug_102',
      residentId: 'usr_resident_2',
      residentName: 'Aman Verma',
      tower: 'Tower A',
      flatNo: 'A-102',
      month: 'August 2026',
      dueDate: '15 Aug 2026',
      baseAmount: 2500,
      lateFee: 0,
      totalAmount: 2500,
      status: 'PENDING'
    },
    {
      id: 'bill_aug_103',
      residentId: 'usr_resident_3',
      residentName: 'Priya Sharma',
      tower: 'Tower A',
      flatNo: 'A-103',
      month: 'August 2026',
      dueDate: '15 Aug 2026',
      baseAmount: 2500,
      lateFee: 0,
      totalAmount: 2500,
      status: 'PAID',
      paidAt: '02 Aug 2026',
      transactionId: 'TXN_98712399',
      paymentMethod: 'Net Banking'
    }
  ];

  let paymentTransactions: PaymentTransaction[] = [
    {
      id: 'txn_1',
      billId: 'bill_jul_101',
      residentName: 'Rishabh',
      tower: 'Tower A',
      flatNo: 'A-101',
      amount: 2500,
      method: 'UPI (Google Pay)',
      paidAt: '10 Jul 2026, 02:30 PM',
      receiptNumber: 'REC-2026-07101'
    },
    {
      id: 'txn_2',
      billId: 'bill_aug_103',
      residentName: 'Priya Sharma',
      tower: 'Tower A',
      flatNo: 'A-103',
      amount: 2500,
      method: 'Net Banking (HDFC)',
      paidAt: '02 Aug 2026, 11:15 AM',
      receiptNumber: 'REC-2026-08103'
    }
  ];

  let visitors: Visitor[] = [
    {
      id: 'vis_1',
      name: 'Rahul Sharma',
      phone: '+91 98123 45678',
      visitorType: 'GUEST',
      residentId: 'usr_resident_1',
      residentName: 'Rishabh',
      tower: 'Tower A',
      flatNo: 'A-101',
      expectedDate: new Date().toISOString().split('T')[0],
      expectedTime: '06:30 PM',
      qrCodeToken: 'SMS_PASS_A101_RAHUL_98123',
      status: 'EXPECTED',
      vehicleNo: 'KA-01-MJ-4321',
      createdAt: new Date().toISOString()
    },
    {
      id: 'vis_2',
      name: 'Swiggy Delivery (Ramesh)',
      phone: '+91 97777 88888',
      visitorType: 'DELIVERY',
      residentId: 'usr_resident_1',
      residentName: 'Rishabh',
      tower: 'Tower A',
      flatNo: 'A-101',
      expectedDate: new Date().toISOString().split('T')[0],
      expectedTime: '01:15 PM',
      qrCodeToken: 'SMS_DEL_A101_SWIGGY',
      status: 'CHECKED_IN',
      entryTime: new Date(Date.now() - 1800000).toISOString(),
      approvalStatus: 'APPROVED',
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 'vis_3',
      name: 'Uber Driver (Suresh)',
      phone: '+91 96666 55555',
      visitorType: 'CAB',
      residentId: 'usr_resident_2',
      residentName: 'Aman Verma',
      tower: 'Tower A',
      flatNo: 'A-102',
      expectedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
      expectedTime: '09:00 AM',
      qrCodeToken: 'SMS_CAB_A102_UBER',
      status: 'CHECKED_OUT',
      entryTime: new Date(Date.now() - 86400000).toISOString(),
      exitTime: new Date(Date.now() - 86400000 + 1200000).toISOString(),
      vehicleNo: 'MH-12-AB-9988',
      approvalStatus: 'APPROVED',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ];

  let notices: Notice[] = [
    {
      id: 'not_1',
      title: '🚨 Emergency Water Tank Cleaning Schedule',
      content: 'Please note that main overhead water tanks of Tower A and Tower B will undergo deep pressure cleaning on Sunday, 12th August from 10:00 AM to 02:00 PM. Water supply will be paused during these hours. Kindly store sufficient water in advance.',
      category: 'EMERGENCY',
      isPinned: true,
      targetTower: 'ALL',
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      author: 'Rishabh Yadav (Admin)',
      readCount: 42
    },
    {
      id: 'not_2',
      title: '🎉 Annual Society Cultural Evening & Festival Meeting',
      content: 'All residents are cordially invited to the Society Cultural Committee meeting this Saturday at 06:00 PM in the Clubhouse. Discussion will cover festival illuminations, sports tournament dates, and catering arrangements.',
      category: 'FESTIVAL',
      isPinned: true,
      targetTower: 'ALL',
      attachmentUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&auto=format&fit=crop&q=80',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      author: 'Rishabh Yadav (Admin)',
      readCount: 88
    },
    {
      id: 'not_3',
      title: '🏸 New Badminton Court Flooring Installed',
      content: 'We are pleased to announce that professional wooden synthetic turf flooring has been successfully installed in Court 1. Bookings are now open via the Facility Booking portal!',
      category: 'ANNOUNCEMENT',
      isPinned: false,
      targetTower: 'ALL',
      createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
      author: 'Sports Committee',
      readCount: 110
    }
  ];

  let facilities: Facility[] = [
    {
      id: 'fac_gym',
      name: 'Fitness Gym & Cardio Center',
      description: 'Fully equipped air-conditioned gym with treadmills, free weights, and multi-gym stations.',
      capacity: 15,
      openTime: '06:00 AM',
      closeTime: '10:00 PM',
      imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80',
      slotDurationMinutes: 60,
      hourlyRate: 0
    },
    {
      id: 'fac_pool',
      name: 'Temperature-Controlled Swimming Pool',
      description: 'Olympic half-size swimming pool with kids splash pool and certified lifeguard on duty.',
      capacity: 20,
      openTime: '06:00 AM',
      closeTime: '09:00 PM',
      imageUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&auto=format&fit=crop&q=80',
      slotDurationMinutes: 60,
      hourlyRate: 0
    },
    {
      id: 'fac_badminton',
      name: 'Indoor Badminton Court',
      description: 'Synthetic wooden court with high-bay LED lighting and spectator seating.',
      capacity: 4,
      openTime: '06:00 AM',
      closeTime: '10:00 PM',
      imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600&auto=format&fit=crop&q=80',
      slotDurationMinutes: 60,
      hourlyRate: 0
    },
    {
      id: 'fac_hall',
      name: 'Grand Party Hall & Community Clubhouse',
      description: 'Spacious banquet hall with sound system, buffet setup area, and central air conditioning.',
      capacity: 120,
      openTime: '10:00 AM',
      closeTime: '11:00 PM',
      imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&auto=format&fit=crop&q=80',
      slotDurationMinutes: 180,
      hourlyRate: 1500
    }
  ];

  let facilityBookings: FacilityBooking[] = [
    {
      id: 'bok_101',
      facilityId: 'fac_badminton',
      facilityName: 'Indoor Badminton Court',
      residentId: 'usr_resident_1',
      residentName: 'Rishabh',
      tower: 'Tower A',
      flatNo: 'A-101',
      date: new Date().toISOString().split('T')[0],
      timeSlot: '07:00 AM - 08:00 AM',
      amount: 0,
      createdAt: new Date().toISOString()
    }
  ];

  let expenses: SocietyExpense[] = [
    {
      id: 'exp_1',
      title: 'Common Area Electricity Bill (State DISCOM)',
      category: 'Electricity',
      amount: 125000,
      date: '01 Aug 2026',
      vendorName: 'State Electricity Board',
      notes: 'Covers streetlights, elevator power, motor pumps, clubhouse HVAC'
    },
    {
      id: 'exp_2',
      title: 'Security Personnel Monthly Salaries (8 Guards)',
      category: 'Security',
      amount: 98000,
      date: '01 Aug 2026',
      vendorName: 'Apex Security Agency',
      notes: '24/7 Gate security & night patrol shifts'
    },
    {
      id: 'exp_3',
      title: 'Lift AMC & Emergency Motor Maintenance',
      category: 'Repair',
      amount: 42000,
      date: '03 Aug 2026',
      vendorName: 'Otis Elevator Corp',
      notes: 'Quarterly inspection & cable lubrication'
    },
    {
      id: 'exp_4',
      title: 'Housekeeping & Garbage Disposal Service',
      category: 'Cleaning',
      amount: 55000,
      date: '02 Aug 2026',
      vendorName: 'CleanHome Facility Mgmt',
      notes: 'Daily corridor sweeping, trash collection, garden trimming'
    }
  ];

  let notifications: NotificationItem[] = [
    {
      id: 'notif_1',
      title: 'Delivery Arrived at Gate 1',
      message: 'Swiggy Delivery (Ramesh) checked in at gate for Flat A-101.',
      createdAt: new Date(Date.now() - 1800000).toISOString(),
      read: false,
      type: 'VISITOR_REQUEST'
    },
    {
      id: 'notif_2',
      title: 'Complaint Update',
      message: 'Your complaint "Kitchen Pipe Water Leakage" has been assigned to staff Vikram Sharma.',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      read: true,
      type: 'COMPLAINT_UPDATE'
    }
  ];

  let auditLogs: SystemAuditLog[] = [
    {
      id: 'log_101',
      action: 'SYSTEM_BOOT',
      details: 'SmartSociety Central Server & Master Database Vault Active',
      timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
      user: 'SYSTEM'
    },
    {
      id: 'log_102',
      action: 'ADMIN_AUTHENTICATE',
      details: 'Rishabh Yadav (Society Owner & Admin) granted full database master rights',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
      user: 'Rishabh Yadav (Admin)'
    }
  ];

  // --- API ENDPOINTS ---

  // Auth & Profile
  app.post('/api/auth/login', (req, res) => {
    const { email, role } = req.body;
    let user = users.find(u => u.email === email);
    if (!user && role) {
      user = users.find(u => u.role === role);
    }
    if (!user) {
      user = users[1]; // default to Rishabh (Resident)
    }
    res.json({ success: true, token: `jwt_token_${user.id}_${Date.now()}`, user });
  });

  app.post('/api/auth/register', (req, res) => {
    const { name, email, phone, role, tower, flatNo } = req.body;
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      phone,
      role: role || 'RESIDENT',
      tower,
      flatNo,
      avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`
    };
    users.push(newUser);
    if (tower && flatNo) {
      const existingFlat = flats.find(f => f.tower === tower && f.flatNo === flatNo);
      if (existingFlat) {
        existingFlat.residentId = newUser.id;
        existingFlat.residentName = newUser.name;
        existingFlat.residentPhone = newUser.phone;
      } else {
        flats.push({
          id: `flt_${Date.now()}`,
          tower,
          flatNo,
          floor: parseInt(flatNo.replace(/\D/g, '').substring(0, 1)) || 1,
          residentId: newUser.id,
          residentName: newUser.name,
          residentType: 'OWNER',
          residentPhone: newUser.phone,
          familyMembersCount: 1,
          vehiclesCount: 0
        });
      }
    }
    res.json({ success: true, token: `jwt_token_${newUser.id}`, user: newUser });
  });

  app.post('/api/auth/forgot-password', (req, res) => {
    const { email } = req.body;
    res.json({ success: true, message: `Password reset link sent to ${email}` });
  });

  // Towers & Flats
  app.get('/api/towers', (req, res) => {
    res.json(towers);
  });

  app.get('/api/flats', (req, res) => {
    res.json(flats);
  });

  app.post('/api/flats', (req, res) => {
    const { tower, flatNo, floor, residentName, residentType, residentPhone } = req.body;
    const newFlat: Flat = {
      id: `flt_${Date.now()}`,
      tower,
      flatNo,
      floor: Number(floor) || 1,
      residentName,
      residentType: residentType || 'OWNER',
      residentPhone,
      familyMembersCount: 1,
      vehiclesCount: 0
    };
    flats.push(newFlat);
    res.json({ success: true, flat: newFlat });
  });

  app.get('/api/residents', (req, res) => {
    const residents = users.filter(u => u.role === 'RESIDENT');
    res.json(residents);
  });

  // Complaints
  app.get('/api/complaints', (req, res) => {
    const { residentId, staffId, status } = req.query;
    let filtered = complaints;
    if (residentId) filtered = filtered.filter(c => c.residentId === residentId);
    if (staffId) filtered = filtered.filter(c => c.assignedStaffId === staffId);
    if (status) filtered = filtered.filter(c => c.status === status);
    res.json(filtered);
  });

  app.post('/api/complaints', (req, res) => {
    const { title, category, description, photoUrl, residentId, residentName, tower, flatNo } = req.body;
    const now = new Date().toISOString();
    const newComplaint: Complaint = {
      id: `cmp_${Date.now().toString().slice(-4)}`,
      title,
      category,
      description,
      photoUrl,
      residentId: residentId || 'usr_resident_1',
      residentName: residentName || 'Rishabh',
      tower: tower || 'Tower A',
      flatNo: flatNo || 'A-101',
      status: 'OPEN',
      createdAt: now,
      updatedAt: now,
      history: [{ status: 'OPEN', updatedAt: now, updatedBy: residentName || 'Rishabh' }]
    };
    complaints.unshift(newComplaint);

    notifications.unshift({
      id: `notif_${Date.now()}`,
      title: 'New Maintenance Ticket',
      message: `Ticket #${newComplaint.id} logged for ${category} in ${flatNo}.`,
      createdAt: now,
      read: false,
      type: 'COMPLAINT_UPDATE'
    });

    res.json({ success: true, complaint: newComplaint });
  });

  app.patch('/api/complaints/:id/status', (req, res) => {
    const { id } = req.params;
    const { status, note, updatedBy } = req.body;
    const complaint = complaints.find(c => c.id === id);
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });

    complaint.status = status;
    complaint.updatedAt = new Date().toISOString();
    complaint.history.push({
      status,
      updatedAt: complaint.updatedAt,
      updatedBy: updatedBy || 'Staff/Admin',
      note
    });

    res.json({ success: true, complaint });
  });

  app.post('/api/complaints/:id/assign', (req, res) => {
    const { id } = req.params;
    const { staffId, staffName, adminName } = req.body;
    const complaint = complaints.find(c => c.id === id);
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });

    complaint.assignedStaffId = staffId;
    complaint.assignedStaffName = staffName;
    complaint.status = 'ASSIGNED';
    complaint.updatedAt = new Date().toISOString();
    complaint.history.push({
      status: 'ASSIGNED',
      updatedAt: complaint.updatedAt,
      updatedBy: adminName || 'Admin',
      note: `Assigned to ${staffName}`
    });

    res.json({ success: true, complaint });
  });

  // Payments & Maintenance Bills
  app.get('/api/bills', (req, res) => {
    const { residentId } = req.query;
    if (residentId) {
      return res.json(maintenanceBills.filter(b => b.residentId === residentId));
    }
    res.json(maintenanceBills);
  });

  app.post('/api/payments/create-order', (req, res) => {
    const { billId, amount } = req.body;
    const bill = maintenanceBills.find(b => b.id === billId);
    res.json({
      success: true,
      orderId: `order_rzp_${Date.now()}`,
      amount: amount || bill?.totalAmount || 2550,
      currency: 'INR',
      key: 'rzp_test_smartsociety'
    });
  });

  app.post('/api/payments/verify', (req, res) => {
    const { billId, paymentMethod, paymentId } = req.body;
    const bill = maintenanceBills.find(b => b.id === billId);
    if (bill) {
      bill.status = 'PAID';
      bill.paidAt = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      bill.transactionId = paymentId || `TXN_${Date.now().toString().slice(-8)}`;
      bill.paymentMethod = paymentMethod || 'Online Gateway';

      const txn: PaymentTransaction = {
        id: `txn_${Date.now()}`,
        billId: bill.id,
        residentName: bill.residentName,
        tower: bill.tower,
        flatNo: bill.flatNo,
        amount: bill.totalAmount,
        method: bill.paymentMethod,
        paidAt: `${bill.paidAt}, ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
        receiptNumber: `REC-${new Date().getFullYear()}-${bill.flatNo.replace('-', '')}-${Date.now().toString().slice(-4)}`
      };
      paymentTransactions.unshift(txn);
    }
    res.json({ success: true, bill });
  });

  app.get('/api/payments/history', (req, res) => {
    res.json(paymentTransactions);
  });

  // Visitors & Gate Security
  app.get('/api/visitors', (req, res) => {
    const { residentId, status } = req.query;
    let result = visitors;
    if (residentId) result = result.filter(v => v.residentId === residentId);
    if (status) result = result.filter(v => v.status === status);
    res.json(result);
  });

  app.post('/api/visitors', (req, res) => {
    const { name, phone, visitorType, residentId, residentName, tower, flatNo, expectedDate, expectedTime, vehicleNo } = req.body;
    const token = `PASS_${flatNo.replace('-', '')}_${name.split(' ')[0].toUpperCase()}_${Math.floor(1000 + Math.random() * 9000)}`;
    const newVisitor: Visitor = {
      id: `vis_${Date.now()}`,
      name,
      phone,
      visitorType: visitorType || 'GUEST',
      residentId: residentId || 'usr_resident_1',
      residentName: residentName || 'Rishabh',
      tower: tower || 'Tower A',
      flatNo: flatNo || 'A-101',
      expectedDate: expectedDate || new Date().toISOString().split('T')[0],
      expectedTime: expectedTime || '06:00 PM',
      qrCodeToken: token,
      status: 'EXPECTED',
      vehicleNo,
      approvalStatus: 'APPROVED',
      createdAt: new Date().toISOString()
    };
    visitors.unshift(newVisitor);

    notifications.unshift({
      id: `notif_${Date.now()}`,
      title: 'Visitor Pass Created',
      message: `QR Pass created for ${name} (${visitorType}). Token: ${token}`,
      createdAt: new Date().toISOString(),
      read: false,
      type: 'VISITOR_REQUEST'
    });

    res.json({ success: true, visitor: newVisitor });
  });

  app.post('/api/visitors/scan-qr', (req, res) => {
    const { token } = req.body;
    const visitor = visitors.find(v => v.qrCodeToken.toLowerCase() === token.trim().toLowerCase());
    if (!visitor) {
      return res.status(404).json({ success: false, message: 'Invalid or expired QR Pass token.' });
    }
    res.json({ success: true, visitor });
  });

  app.post('/api/visitors/:id/check-in', (req, res) => {
    const { id } = req.params;
    const { vehicleNo } = req.body;
    const visitor = visitors.find(v => v.id === id);
    if (!visitor) return res.status(404).json({ error: 'Visitor not found' });

    visitor.status = 'CHECKED_IN';
    visitor.entryTime = new Date().toISOString();
    if (vehicleNo) visitor.vehicleNo = vehicleNo;

    notifications.unshift({
      id: `notif_${Date.now()}`,
      title: '🔔 Visitor Entered Gate',
      message: `${visitor.name} (${visitor.visitorType}) has entered gate for Flat ${visitor.flatNo}.`,
      createdAt: new Date().toISOString(),
      read: false,
      type: 'VISITOR_REQUEST'
    });

    res.json({ success: true, visitor });
  });

  app.post('/api/visitors/:id/check-out', (req, res) => {
    const { id } = req.params;
    const visitor = visitors.find(v => v.id === id);
    if (!visitor) return res.status(404).json({ error: 'Visitor not found' });

    visitor.status = 'CHECKED_OUT';
    visitor.exitTime = new Date().toISOString();
    res.json({ success: true, visitor });
  });

  app.post('/api/visitors/:id/approve', (req, res) => {
    const { id } = req.params;
    const visitor = visitors.find(v => v.id === id);
    if (!visitor) return res.status(404).json({ error: 'Visitor not found' });

    visitor.approvalStatus = 'APPROVED';
    visitor.status = 'CHECKED_IN';
    visitor.entryTime = new Date().toISOString();
    res.json({ success: true, visitor });
  });

  app.post('/api/visitors/:id/reject', (req, res) => {
    const { id } = req.params;
    const visitor = visitors.find(v => v.id === id);
    if (!visitor) return res.status(404).json({ error: 'Visitor not found' });

    visitor.approvalStatus = 'REJECTED';
    visitor.status = 'REJECTED';
    res.json({ success: true, visitor });
  });

  // Society Notices
  app.get('/api/notices', (req, res) => {
    res.json(notices);
  });

  app.post('/api/notices', (req, res) => {
    const { title, content, category, isPinned, targetTower, attachmentUrl, author } = req.body;
    const newNotice: Notice = {
      id: `not_${Date.now()}`,
      title,
      content,
      category: category || 'ANNOUNCEMENT',
      isPinned: !!isPinned,
      targetTower: targetTower || 'ALL',
      attachmentUrl,
      createdAt: new Date().toISOString(),
      author: author || 'Rishabh Yadav (Admin)',
      readCount: 0
    };
    notices.unshift(newNotice);

    notifications.unshift({
      id: `notif_${Date.now()}`,
      title: '📢 New Society Notice',
      message: title,
      createdAt: new Date().toISOString(),
      read: false,
      type: 'NOTICE'
    });

    res.json({ success: true, notice: newNotice });
  });

  app.post('/api/notices/:id/read', (req, res) => {
    const { id } = req.params;
    const notice = notices.find(n => n.id === id);
    if (notice) {
      notice.readCount += 1;
      notice.isRead = true;
    }
    res.json({ success: true, notice });
  });

  // Facilities & Slot Booking
  app.get('/api/facilities', (req, res) => {
    res.json(facilities);
  });

  app.get('/api/facilities/:id/slots', (req, res) => {
    const { id } = req.params;
    const { date } = req.query;
    const facility = facilities.find(f => f.id === id);
    if (!facility) return res.status(404).json({ error: 'Facility not found' });

    const selectedDate = (date as string) || new Date().toISOString().split('T')[0];
    const bookingsForDay = facilityBookings.filter(b => b.facilityId === id && b.date === selectedDate);

    const standardTimeSlots = [
      '06:00 AM - 07:00 AM',
      '07:00 AM - 08:00 AM',
      '08:00 AM - 09:00 AM',
      '09:00 AM - 10:00 AM',
      '04:00 PM - 05:00 PM',
      '05:00 PM - 06:00 PM',
      '06:00 PM - 07:00 PM',
      '07:00 PM - 08:00 PM',
      '08:00 PM - 09:00 PM'
    ];

    const slots: FacilitySlot[] = standardTimeSlots.map((slotTime, idx) => {
      const existing = bookingsForDay.find(b => b.timeSlot === slotTime);
      return {
        id: `slot_${id}_${idx}`,
        facilityId: id,
        startTime: slotTime.split(' - ')[0],
        endTime: slotTime.split(' - ')[1],
        isBooked: !!existing,
        bookedByResidentName: existing ? existing.residentName : undefined
      };
    });

    res.json({ facility, date: selectedDate, slots, bookings: bookingsForDay });
  });

  app.post('/api/facility-bookings', (req, res) => {
    const { facilityId, date, timeSlot, residentId, residentName, tower, flatNo } = req.body;
    
    // Concurrency Check: Ensure no duplicate slot for same facility and date
    const duplicate = facilityBookings.find(
      b => b.facilityId === facilityId && b.date === date && b.timeSlot === timeSlot
    );
    if (duplicate) {
      return res.status(400).json({
        success: false,
        message: `Slot '${timeSlot}' is already booked by ${duplicate.residentName} (${duplicate.flatNo}). Please choose another slot.`
      });
    }

    const facility = facilities.find(f => f.id === facilityId);
    const newBooking: FacilityBooking = {
      id: `bok_${Date.now()}`,
      facilityId,
      facilityName: facility ? facility.name : 'Society Facility',
      residentId: residentId || 'usr_resident_1',
      residentName: residentName || 'Rishabh',
      tower: tower || 'Tower A',
      flatNo: flatNo || 'A-101',
      date,
      timeSlot,
      amount: facility?.hourlyRate || 0,
      createdAt: new Date().toISOString()
    };

    facilityBookings.push(newBooking);
    res.json({ success: true, booking: newBooking });
  });

  app.delete('/api/facility-bookings/:id', (req, res) => {
    const { id } = req.params;
    facilityBookings = facilityBookings.filter(b => b.id !== id);
    res.json({ success: true, message: 'Booking cancelled' });
  });

  // Society Expenses & Accounting
  app.get('/api/expenses', (req, res) => {
    res.json(expenses);
  });

  app.post('/api/expenses', (req, res) => {
    const { title, category, amount, date, vendorName, notes } = req.body;
    const newExp: SocietyExpense = {
      id: `exp_${Date.now()}`,
      title,
      category,
      amount: Number(amount) || 0,
      date: date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      vendorName,
      notes
    };
    expenses.unshift(newExp);
    res.json({ success: true, expense: newExp });
  });

  app.get('/api/expenses/summary', (req, res) => {
    const totalCollected = maintenanceBills
      .filter(b => b.status === 'PAID')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const totalPending = maintenanceBills
      .filter(b => b.status === 'PENDING' || b.status === 'OVERDUE')
      .reduce((sum, b) => sum + b.totalAmount, 0);

    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    const summary: FinancialSummary = {
      monthlyCollection: totalCollected || 480000,
      monthlyExpenses: totalExpenses || 320000,
      pendingMaintenance: totalPending || 75000,
      netReserve: (totalCollected || 480000) - (totalExpenses || 320000)
    };

    res.json(summary);
  });

  // Notifications
  app.get('/api/notifications', (req, res) => {
    res.json(notifications);
  });

  // --- ADMIN CONFIDENTIAL MASTER VAULT API ---
  app.get('/api/admin/master-vault', (req, res) => {
    const reqRole = (req.headers['x-user-role'] as string) || (req.query.role as string);
    if (reqRole !== 'ADMIN') {
      return res.status(403).json({
        success: false,
        error: 'Forbidden: Access Restricted to Society Owner & Admin Only',
        code: 'ADMIN_ONLY_ACCESS'
      });
    }

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      vaultSummary: {
        totalUsers: users.length,
        totalFlats: flats.length,
        totalComplaints: complaints.length,
        totalBills: maintenanceBills.length,
        totalVisitors: visitors.length,
        totalBookings: facilityBookings.length,
        totalExpenses: expenses.length,
        totalAuditLogs: auditLogs.length
      },
      data: {
        users,
        flats,
        complaints,
        maintenanceBills,
        paymentTransactions,
        visitors,
        facilityBookings,
        expenses,
        notices,
        auditLogs
      }
    });
  });

  app.post('/api/admin/master-vault/record', (req, res) => {
    const reqRole = (req.headers['x-user-role'] as string) || req.body.role;
    if (reqRole !== 'ADMIN') {
      return res.status(403).json({ success: false, error: 'Access Restricted to Admin' });
    }

    const { collection, record } = req.body;
    if (!collection || !record) {
      return res.status(400).json({ success: false, error: 'Missing collection or record data' });
    }

    if (collection === 'users') {
      const idx = users.findIndex(u => u.id === record.id);
      if (idx >= 0) users[idx] = { ...users[idx], ...record };
      else users.push({ ...record, id: record.id || `usr_${Date.now()}` });
    } else if (collection === 'flats') {
      const idx = flats.findIndex(f => f.id === record.id);
      if (idx >= 0) flats[idx] = { ...flats[idx], ...record };
      else flats.push({ ...record, id: record.id || `flt_${Date.now()}` });
    } else if (collection === 'expenses') {
      const idx = expenses.findIndex(e => e.id === record.id);
      if (idx >= 0) expenses[idx] = { ...expenses[idx], ...record };
      else expenses.push({ ...record, id: record.id || `exp_${Date.now()}` });
    }

    auditLogs.unshift({
      id: `log_${Date.now()}`,
      action: 'ADMIN_MASTER_MUTATION',
      details: `Modified ${collection} record (${record.name || record.flatNo || record.title || 'Entry'})`,
      timestamp: new Date().toISOString(),
      user: 'Rishabh Yadav (Admin)'
    });

    res.json({ success: true, message: 'Master record saved successfully' });
  });

  app.delete('/api/admin/master-vault/record', (req, res) => {
    const reqRole = (req.headers['x-user-role'] as string) || (req.query.role as string);
    if (reqRole !== 'ADMIN') {
      return res.status(403).json({ success: false, error: 'Access Restricted to Admin' });
    }

    const collection = req.query.collection as string;
    const id = req.query.id as string;

    if (collection === 'users') users = users.filter(u => u.id !== id);
    else if (collection === 'flats') flats = flats.filter(f => f.id !== id);
    else if (collection === 'complaints') complaints = complaints.filter(c => c.id !== id);
    else if (collection === 'visitors') visitors = visitors.filter(v => v.id !== id);
    else if (collection === 'expenses') expenses = expenses.filter(e => e.id !== id);
    else if (collection === 'bills') maintenanceBills = maintenanceBills.filter(b => b.id !== id);
    else if (collection === 'facilityBookings') facilityBookings = facilityBookings.filter(b => b.id !== id);

    auditLogs.unshift({
      id: `log_${Date.now()}`,
      action: 'ADMIN_RECORD_DELETE',
      details: `Deleted ${collection} record ID ${id}`,
      timestamp: new Date().toISOString(),
      user: 'Rishabh Yadav (Admin)'
    });

    res.json({ success: true, message: 'Record deleted from database' });
  });

  // Serve Vite in development or static dist in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SmartSociety server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
