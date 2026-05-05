export type UserRole = 'healthcare_staff' | 'warehouse_staff' | 'equipment_manager' | 'leadership' | 'admin'

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: UserRole
  department: string
  phone: string
  avatar?: string
}

export interface Equipment {
  id: string
  name: string
  code: string
  category: string
  model: string
  manufacturer: string
  serialNumber: string
  purchaseDate: string
  warrantyExpiry: string
  location: string
  status: 'active' | 'maintenance' | 'broken' | 'retired'
  condition: 'excellent' | 'good' | 'fair' | 'poor'
  lastMaintenance: string
  maintenanceHistory: MaintenanceRecord[]
  specifications: Record<string, string>
  cost: number
  owner: string
}

export interface MaintenanceRecord {
  id: string
  date: string
  type: 'preventive' | 'corrective'
  description: string
  technician: string
  cost: number
  status: 'completed' | 'pending'
}

export interface AllocationRequest {
  id: string
  requesterId: string
  requesterName: string
  department: string
  assetType: 'equipment' | 'supplies'
  assetName: string
  quantity: number
  priority: 'low' | 'normal' | 'high' | 'urgent'
  reason: string
  createdDate: string
  status: 'pending' | 'approved' | 'rejected' | 'completed'
  approvedBy?: string
  rejectionReason?: string
}

export interface RepairRequest {
  id: string
  equipmentId: string
  equipmentName: string
  requesterId: string
  requesterName: string
  department: string
  description: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  reportedDate: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  assignedTo?: string
  completedDate?: string
  notes?: string
}

export interface MaintenancePlan {
  id: string
  equipmentId: string
  equipmentName: string
  maintenanceType: 'preventive' | 'corrective'
  scheduledDate: string
  technician: string
  priority: 'low' | 'medium' | 'high'
  status: 'completed' | 'scheduled' | 'in-progress' | 'overdue'
  estimatedCost: number
  actualCost?: number
  completedDate?: string
  notes?: string
}

export interface Supply {
  id: string
  name: string
  sku: string
  quantity: number
  minQuantity: number
  category: string
  expiryDate: string
  status: 'normal' | 'warning' | 'expired'
  unitPrice: number
  unit: string
  location: string
}

// Mock Users - 5 demo accounts for different roles
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    email: 'staff@hospital.com',
    password: 'password123', // In production, this should be hashed
    role: 'healthcare_staff',
    department: 'Phòng Khám Tim Mạch',
    phone: '0901234567',
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    email: 'warehouse@hospital.com',
    password: 'password123',
    role: 'warehouse_staff',
    department: 'Kho Vật Tư',
    phone: '0912345678',
  },
  {
    id: '3',
    name: 'Phạm Văn Công',
    email: 'equipment@hospital.com',
    password: 'password123',
    role: 'equipment_manager',
    department: 'Quản Lý Thiết Bị',
    phone: '0923456789',
  },
  {
    id: '4',
    name: 'Lê Thị Dung',
    email: 'leadership@hospital.com',
    password: 'password123',
    role: 'leadership',
    department: 'Ban Lãnh Đạo',
    phone: '0934567890',
  },
  {
    id: '5',
    name: 'Hoàng Văn Enh',
    email: 'admin@hospital.com',
    password: 'password123',
    role: 'admin',
    department: 'Hệ Thống IT',
    phone: '0945678901',
  },
]

// Mock Equipment Data
export const mockEquipment: Equipment[] = [
  {
    id: '1',
    name: 'Máy Siêu Âm',
    code: 'SU-001',
    category: 'Chẩn Đoán',
    model: 'GE Logiq E10',
    manufacturer: 'General Electric',
    serialNumber: 'SN-2023-001',
    purchaseDate: '2021-03-15',
    warrantyExpiry: '2026-03-15',
    location: 'Phòng Khám Tim Mạch',
    status: 'active',
    condition: 'excellent',
    lastMaintenance: '2024-11-10',
    maintenanceHistory: [
      {
        id: 'mh-1',
        date: '2024-11-10',
        type: 'preventive',
        description: 'Bảo trì định kỳ - Kiểm tra chất lượng hình ảnh',
        technician: 'Kỹ Sư Trần',
        cost: 2500000,
        status: 'completed',
      },
      {
        id: 'mh-2',
        date: '2024-08-20',
        type: 'preventive',
        description: 'Vệ sinh và bảo trì hệ thống',
        technician: 'Kỹ Sư Phạm',
        cost: 1500000,
        status: 'completed',
      },
    ],
    specifications: {
      'Công Suất': '60W',
      'Tần Số': '2-18 MHz',
      'Độ Sâu Quét': '40cm',
      'Kích Thước': '120 x 85 x 35cm',
      'Khối Lượng': '28kg',
    },
    cost: 250000000,
    owner: 'Bệnh Viện Đa Khoa',
  },
  {
    id: '2',
    name: 'Máy Theo Dõi Bệnh Nhân Đa Thông Số',
    code: 'MON-001',
    category: 'Giám Sát',
    model: 'Philips IntelliVue',
    manufacturer: 'Philips Healthcare',
    serialNumber: 'SN-2023-002',
    purchaseDate: '2022-06-20',
    warrantyExpiry: '2025-06-20',
    location: 'Phòng Hồi Sức',
    status: 'maintenance',
    condition: 'good',
    lastMaintenance: '2024-10-05',
    maintenanceHistory: [
      {
        id: 'mh-3',
        date: '2024-10-05',
        type: 'corrective',
        description: 'Sửa cảm biến SpO2',
        technician: 'Kỹ Sư Lê',
        cost: 3000000,
        status: 'completed',
      },
    ],
    specifications: {
      'Thông Số': 'ECG, SpO2, NIBP, Temp, CO2',
      'Màn Hình': '12.1\" LED',
      'Pin': '10 giờ',
      'Chuẩn': 'IEC 60601',
    },
    cost: 180000000,
    owner: 'Bệnh Viện Đa Khoa',
  },
  {
    id: '3',
    name: 'Máy Điện Tim 12 Kênh',
    code: 'ECG-001',
    category: 'Chẩn Đoán',
    model: 'Mindray BeneHeart R12',
    manufacturer: 'Mindray',
    serialNumber: 'SN-2023-003',
    purchaseDate: '2020-11-30',
    warrantyExpiry: '2024-11-30',
    location: 'Phòng Cấp Cứu',
    status: 'active',
    condition: 'fair',
    lastMaintenance: '2024-09-15',
    maintenanceHistory: [
      {
        id: 'mh-4',
        date: '2024-09-15',
        type: 'preventive',
        description: 'Kiểm tra và hiệu chuẩn',
        technician: 'Kỹ Sư Hoàng',
        cost: 1800000,
        status: 'completed',
      },
    ],
    specifications: {
      'Kênh': '12',
      'Tốc Độ Giấy': '25mm/s hoặc 50mm/s',
      'Độ Phân Giải': '0.5mm/mV',
      'Điện Trở Đầu Vào': '>100MΩ',
    },
    cost: 45000000,
    owner: 'Bệnh Viện Đa Khoa',
  },
  {
    id: '4',
    name: 'Máy Khí Dung Áp Lực Dương',
    code: 'CPAP-001',
    category: 'Hô Hấp',
    model: 'ResMed AirSense 10',
    manufacturer: 'ResMed',
    serialNumber: 'SN-2023-004',
    purchaseDate: '2023-02-10',
    warrantyExpiry: '2027-02-10',
    location: 'Phòng Ngủ Giám Sát',
    status: 'broken',
    condition: 'poor',
    lastMaintenance: '2024-01-12',
    maintenanceHistory: [
      {
        id: 'mh-5',
        date: '2024-01-12',
        type: 'corrective',
        description: 'Sửa chữa bộ nén không khí',
        technician: 'Kỹ Sư Ngô',
        cost: 5500000,
        status: 'completed',
      },
    ],
    specifications: {
      'Áp Suất': '4-20 cmH2O',
      'Tần Số': '30-60 lần thở/phút',
      'Độ Ồn': '<30dB',
      'Kích Thước Mặt Nạ': 'Small, Medium, Large',
    },
    cost: 95000000,
    owner: 'Bệnh Viện Đa Khoa',
  },
  {
    id: '5',
    name: 'Tủ Lạnh Bảo Quản Mẫu',
    code: 'FRIDGE-001',
    category: 'Lưu Trữ',
    model: 'Haier DW-40L728',
    manufacturer: 'Haier',
    serialNumber: 'SN-2023-005',
    purchaseDate: '2022-08-05',
    warrantyExpiry: '2025-08-05',
    location: 'Phòng Xét Nghiệm',
    status: 'active',
    condition: 'good',
    lastMaintenance: '2024-10-20',
    maintenanceHistory: [
      {
        id: 'mh-6',
        date: '2024-10-20',
        type: 'preventive',
        description: 'Làm sạch cuộn dây ngưn tụ',
        technician: 'Kỹ Sư Duy',
        cost: 500000,
        status: 'completed',
      },
    ],
    specifications: {
      'Dung Tích': '728L',
      'Nhiệt Độ': '-40°C đến -15°C',
      'Độ Ổn Định': '±2°C',
      'Tiêu Thụ Điện': '2100W/24h',
    },
    cost: 75000000,
    owner: 'Bệnh Viện Đa Khoa',
  },
]

// Mock Allocation Requests
export const mockAllocationRequests: AllocationRequest[] = [
  {
    id: 'alloc-1',
    requesterId: '1',
    requesterName: 'Nguyễn Văn An',
    department: 'Phòng Khám Tim Mạch',
    assetType: 'equipment',
    assetName: 'Máy Theo Dõi Bệnh Nhân',
    quantity: 2,
    priority: 'high',
    reason: 'Cần trang bị thêm cho phòng khám',
    createdDate: '2024-12-01',
    status: 'pending',
  },
  {
    id: 'alloc-2',
    requesterId: '1',
    requesterName: 'Nguyễn Văn An',
    department: 'Phòng Khám Tim Mạch',
    assetType: 'supplies',
    assetName: 'Dây cáp điện tim',
    quantity: 10,
    priority: 'normal',
    reason: 'Thay thế dây cáp cũ',
    createdDate: '2024-11-28',
    status: 'approved',
    approvedBy: 'Phạm Văn Công',
  },
]

// Mock Repair Requests
export const mockRepairRequests: RepairRequest[] = [
  {
    id: 'repair-1',
    equipmentId: '4',
    equipmentName: 'Máy Khí Dung Áp Lực Dương',
    requesterId: '1',
    requesterName: 'Nguyễn Văn An',
    department: 'Phòng Khám Tim Mạch',
    description: 'Máy không hoạt động, không phát áp lực khí nén',
    severity: 'critical',
    reportedDate: '2024-12-05',
    status: 'pending',
    notes: 'Máy này được sử dụng hàng ngày',
  },
  {
    id: 'repair-2',
    equipmentId: '3',
    equipmentName: 'Máy Điện Tim 12 Kênh',
    requesterId: '1',
    requesterName: 'Nguyễn Văn An',
    department: 'Phòng Khám Tim Mạch',
    description: 'Đầu đo bị lỏng, cần kiểm tra lại',
    severity: 'high',
    reportedDate: '2024-12-02',
    status: 'in_progress',
    assignedTo: 'Phạm Văn Công',
  },
  {
    id: 'repair-3',
    equipmentId: '1',
    equipmentName: 'Máy Siêu Âm',
    requesterId: '1',
    requesterName: 'Nguyễn Văn An',
    department: 'Phòng Khám Tim Mạch',
    description: 'Hiệu chỉnh lại khoảng cách cắt lát',
    severity: 'low',
    reportedDate: '2024-11-20',
    status: 'completed',
    completedDate: '2024-11-25',
    assignedTo: 'Kỹ Sư Trần',
    notes: 'Đã kiểm tra và hiệu chỉnh thành công',
  },
]

// Mock Maintenance Plans
export const mockMaintenancePlans: MaintenancePlan[] = [
  {
    id: 'mp-1',
    equipmentId: '1',
    equipmentName: 'Máy Siêu Âm',
    maintenanceType: 'preventive',
    scheduledDate: '2024-12-20',
    technician: 'Kỹ Sư Trần',
    priority: 'medium',
    status: 'scheduled',
    estimatedCost: 2500000,
  },
  {
    id: 'mp-2',
    equipmentId: '2',
    equipmentName: 'Máy X-Quang',
    maintenanceType: 'corrective',
    scheduledDate: '2024-12-05',
    technician: 'Lê Văn C',
    priority: 'high',
    status: 'overdue',
    estimatedCost: 5000000,
  },
  {
    id: 'mp-3',
    equipmentId: '3',
    equipmentName: 'Máy Điện Tim 12 Kênh',
    maintenanceType: 'preventive',
    scheduledDate: '2024-11-28',
    technician: 'Phạm Thị D',
    priority: 'low',
    status: 'in-progress',
    estimatedCost: 1500000,
  },
  {
    id: 'mp-4',
    equipmentId: '4',
    equipmentName: 'Máy Khí Dung Áp Lực Dương',
    maintenanceType: 'preventive',
    scheduledDate: '2024-12-15',
    technician: 'Đặng Văn E',
    priority: 'medium',
    status: 'scheduled',
    estimatedCost: 2000000,
  },
  {
    id: 'mp-5',
    equipmentId: '5',
    equipmentName: 'Máy Thở Cơ Học',
    maintenanceType: 'corrective',
    scheduledDate: '2024-12-01',
    technician: 'Kỹ Sư Trần',
    priority: 'high',
    status: 'completed',
    estimatedCost: 3500000,
    actualCost: 3800000,
    completedDate: '2024-12-03',
    notes: 'Phát hiện vấn đề van hút, đã thay thế',
  },
]

// Mock Supplies
export const mockSupplies: Supply[] = [
  {
    id: 'sup-1',
    name: 'Băng Y Tế 5cm x 5m',
    sku: 'BND-001',
    quantity: 450,
    minQuantity: 200,
    category: 'Vật Tư Tiêu Hao',
    expiryDate: '2025-12-31',
    status: 'normal',
    unitPrice: 35000,
    unit: 'Cuộn',
    location: 'Kho A - Ngăn 5',
  },
  {
    id: 'sup-2',
    name: 'Khẩu Trang Y Tế',
    sku: 'MSK-001',
    quantity: 150,
    minQuantity: 300,
    category: 'Bảo Vệ',
    expiryDate: '2025-08-15',
    status: 'warning',
    unitPrice: 2500,
    unit: 'Cái',
    location: 'Kho B - Ngăn 3',
  },
  {
    id: 'sup-3',
    name: 'Xà Phòng Tay Y Tế 500ml',
    sku: 'SOP-001',
    quantity: 85,
    minQuantity: 50,
    category: 'Vệ Sinh',
    expiryDate: '2026-05-20',
    status: 'warning',
    unitPrice: 45000,
    unit: 'Chai',
    location: 'Kho C - Ngăn 2',
  },
  {
    id: 'sup-4',
    name: 'Dung Dịch Sát Khuẩn',
    sku: 'DISL-001',
    quantity: 200,
    minQuantity: 100,
    category: 'Vệ Sinh',
    expiryDate: '2024-12-10',
    status: 'expired',
    unitPrice: 65000,
    unit: 'Lít',
    location: 'Kho C - Ngăn 1',
  },
  {
    id: 'sup-5',
    name: 'Bông Gạc Vô Trùng 10cm x 10cm',
    sku: 'GAZ-001',
    quantity: 320,
    minQuantity: 250,
    category: 'Vật Tư Tiêu Hao',
    expiryDate: '2025-09-30',
    status: 'normal',
    unitPrice: 5000,
    unit: 'Cái',
    location: 'Kho A - Ngăn 8',
  },
  {
    id: 'sup-6',
    name: 'Bút Chích Y Tế 3ml',
    sku: 'INJ-001',
    quantity: 80,
    minQuantity: 120,
    category: 'Vật Tư Tiêu Hao',
    expiryDate: '2026-05-10',
    status: 'warning',
    unitPrice: 15000,
    unit: 'Cái',
    location: 'Kho B - Ngăn 1',
  },
  {
    id: 'sup-7',
    name: 'Thủy Tinh Đựng Mẫu 10ml',
    sku: 'VLS-001',
    quantity: 150,
    minQuantity: 200,
    category: 'Bảo Vệ',
    expiryDate: '2026-05-15',
    status: 'warning',
    unitPrice: 8000,
    unit: 'Cái',
    location: 'Kho C - Ngăn 3',
  },
]

// Role Permissions Mapping
export const rolePermissions: Record<UserRole, string[]> = {
  healthcare_staff: [
    'view_equipment',
    'request_equipment',
    'request_repair',
    'view_own_requests',
  ],
  warehouse_staff: [
    'view_supplies',
    'import_supplies',
    'export_supplies',
    'track_inventory',
    'view_expiry_dates',
  ],
  equipment_manager: [
    'view_equipment',
    'manage_equipment',
    'create_equipment',
    'edit_equipment',
    'delete_equipment',
    'request_repair',
    'handle_repair_requests',
    'plan_maintenance',
    'view_maintenance_history',
    'allocate_equipment',
    'handle_incidents',
    'view_reports',
  ],
  leadership: [
    'view_dashboard',
    'view_reports',
    'view_analytics',
  ],
  admin: [
    'view_all',
    'manage_users',
    'manage_roles',
    'system_settings',
    'audit_logs',
  ],
}
