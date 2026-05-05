// ===== Mock Data for Medical Equipment Management System =====

// Users Data
const mockUsers = [
  {
    id: '1',
    name: 'Nguyễn Văn An',
    email: 'admin@hospital.vn',
    password: '123456',
    role: 'admin',
    department: 'Quản Trị Hệ Thống',
    phone: '0901234567',
    avatar: null
  },
  {
    id: '2',
    name: 'Trần Thị Bình',
    email: 'manager@hospital.vn',
    password: '123456',
    role: 'manager',
    department: 'Phòng Quản Lý Thiết Bị',
    phone: '0902345678',
    avatar: null
  },
  {
    id: '3',
    name: 'Lê Văn Cường',
    email: 'tech@hospital.vn',
    password: '123456',
    role: 'technician',
    department: 'Phòng Kỹ Thuật',
    phone: '0903456789',
    avatar: null
  },
  {
    id: '4',
    name: 'Phạm Thị Dung',
    email: 'user@hospital.vn',
    password: '123456',
    role: 'user',
    department: 'Khoa Nội',
    phone: '0904567890',
    avatar: null
  }
];

// Equipment Data
const mockEquipment = [
  {
    id: 'EQ001',
    name: 'Máy X-Quang Kỹ Thuật Số',
    serialNumber: 'XR-2024-001',
    category: 'Chẩn Đoán',
    location: 'Phòng X-Quang',
    status: 'active',
    lastMaintenance: '2024-01-15',
    nextMaintenance: '2024-04-15',
    purchaseDate: '2022-06-01',
    warrantyExpiry: '2025-06-01',
    manufacturer: 'Siemens',
    model: 'AXIOM Luminos dRF'
  },
  {
    id: 'EQ002',
    name: 'Máy CT Scanner',
    serialNumber: 'CT-2024-002',
    category: 'Chẩn Đoán',
    location: 'Phòng CT',
    status: 'active',
    lastMaintenance: '2024-02-01',
    nextMaintenance: '2024-05-01',
    purchaseDate: '2021-03-15',
    warrantyExpiry: '2024-03-15',
    manufacturer: 'GE Healthcare',
    model: 'Revolution CT'
  },
  {
    id: 'EQ003',
    name: 'Máy Siêu Âm 4D',
    serialNumber: 'US-2024-003',
    category: 'Chẩn Đoán',
    location: 'Phòng Siêu Âm',
    status: 'maintenance',
    lastMaintenance: '2024-01-20',
    nextMaintenance: '2024-04-20',
    purchaseDate: '2023-01-10',
    warrantyExpiry: '2026-01-10',
    manufacturer: 'Philips',
    model: 'EPIQ Elite'
  },
  {
    id: 'EQ004',
    name: 'Máy Theo Dõi Bệnh Nhân',
    serialNumber: 'PM-2024-004',
    category: 'Giám Sát',
    location: 'Phòng ICU',
    status: 'active',
    lastMaintenance: '2024-02-10',
    nextMaintenance: '2024-05-10',
    purchaseDate: '2022-08-20',
    warrantyExpiry: '2025-08-20',
    manufacturer: 'Mindray',
    model: 'BeneVision N22'
  },
  {
    id: 'EQ005',
    name: 'Máy Thở',
    serialNumber: 'VT-2024-005',
    category: 'Hỗ Trợ Sống',
    location: 'Phòng ICU',
    status: 'active',
    lastMaintenance: '2024-01-25',
    nextMaintenance: '2024-04-25',
    purchaseDate: '2021-11-05',
    warrantyExpiry: '2024-11-05',
    manufacturer: 'Drager',
    model: 'Evita V500'
  },
  {
    id: 'EQ006',
    name: 'Máy Điện Tim',
    serialNumber: 'ECG-2024-006',
    category: 'Chẩn Đoán',
    location: 'Phòng Khám 101',
    status: 'damaged',
    lastMaintenance: '2024-01-05',
    nextMaintenance: '2024-04-05',
    purchaseDate: '2020-05-15',
    warrantyExpiry: '2023-05-15',
    manufacturer: 'Nihon Kohden',
    model: 'ECG-2550'
  },
  {
    id: 'EQ007',
    name: 'Máy Xét Nghiệm Sinh Hóa',
    serialNumber: 'BC-2024-007',
    category: 'Xét Nghiệm',
    location: 'Phòng Xét Nghiệm',
    status: 'active',
    lastMaintenance: '2024-02-15',
    nextMaintenance: '2024-05-15',
    purchaseDate: '2022-09-10',
    warrantyExpiry: '2025-09-10',
    manufacturer: 'Roche',
    model: 'Cobas 6000'
  },
  {
    id: 'EQ008',
    name: 'Máy MRI 3.0T',
    serialNumber: 'MRI-2024-008',
    category: 'Chẩn Đoán',
    location: 'Phòng MRI',
    status: 'active',
    lastMaintenance: '2024-01-30',
    nextMaintenance: '2024-04-30',
    purchaseDate: '2023-02-20',
    warrantyExpiry: '2028-02-20',
    manufacturer: 'Siemens',
    model: 'MAGNETOM Vida'
  }
];

// Supplies Data
const mockSupplies = [
  {
    id: 'SP001',
    name: 'Găng Tay Y Tế',
    sku: 'GT-001',
    category: 'Vật Tư Tiêu Hao',
    quantity: 5000,
    minQuantity: 1000,
    unit: 'Đôi',
    location: 'Kho A',
    expiryDate: '2025-12-31',
    status: 'normal',
    supplier: 'Medisun',
    unitPrice: 5000
  },
  {
    id: 'SP002',
    name: 'Khẩu Trang N95',
    sku: 'KT-002',
    category: 'Bảo Vệ',
    quantity: 800,
    minQuantity: 500,
    unit: 'Chiếc',
    location: 'Kho A',
    expiryDate: '2025-06-30',
    status: 'normal',
    supplier: '3M Vietnam',
    unitPrice: 25000
  },
  {
    id: 'SP003',
    name: 'Kim Tiêm 5ml',
    sku: 'KIM-003',
    category: 'Vật Tư Tiêu Hao',
    quantity: 300,
    minQuantity: 500,
    unit: 'Chiếc',
    location: 'Kho B',
    expiryDate: '2025-08-15',
    status: 'warning',
    supplier: 'BD Vietnam',
    unitPrice: 3000
  },
  {
    id: 'SP004',
    name: 'Bông Gạc Vô Trùng',
    sku: 'BG-004',
    category: 'Vật Tư Tiêu Hao',
    quantity: 2000,
    minQuantity: 800,
    unit: 'Gói',
    location: 'Kho A',
    expiryDate: '2024-03-01',
    status: 'expired',
    supplier: 'Mediplast',
    unitPrice: 8000
  },
  {
    id: 'SP005',
    name: 'Cồn Sát Khuẩn 70%',
    sku: 'CSK-005',
    category: 'Vệ Sinh',
    quantity: 150,
    minQuantity: 100,
    unit: 'Lít',
    location: 'Kho C',
    expiryDate: '2025-10-20',
    status: 'normal',
    supplier: 'Pharmedic',
    unitPrice: 45000
  },
  {
    id: 'SP006',
    name: 'Ống Nghiệm Máu',
    sku: 'ONM-006',
    category: 'Xét Nghiệm',
    quantity: 1500,
    minQuantity: 500,
    unit: 'Ống',
    location: 'Kho B',
    expiryDate: '2025-09-30',
    status: 'normal',
    supplier: 'BD Vietnam',
    unitPrice: 12000
  }
];

// Maintenance Plans
const mockMaintenancePlans = [
  {
    id: 'MT001',
    equipmentId: 'EQ001',
    equipmentName: 'Máy X-Quang Kỹ Thuật Số',
    maintenanceType: 'preventive',
    scheduledDate: '2024-04-15',
    status: 'scheduled',
    priority: 'medium',
    technician: 'Lê Văn Cường',
    description: 'Bảo trì định kỳ 3 tháng',
    estimatedCost: 5000000
  },
  {
    id: 'MT002',
    equipmentId: 'EQ003',
    equipmentName: 'Máy Siêu Âm 4D',
    maintenanceType: 'corrective',
    scheduledDate: '2024-03-20',
    status: 'in-progress',
    priority: 'high',
    technician: 'Lê Văn Cường',
    description: 'Sửa chữa lỗi hiển thị màn hình',
    estimatedCost: 15000000
  },
  {
    id: 'MT003',
    equipmentId: 'EQ002',
    equipmentName: 'Máy CT Scanner',
    maintenanceType: 'preventive',
    scheduledDate: '2024-05-01',
    status: 'scheduled',
    priority: 'medium',
    technician: 'Nguyễn Văn Đức',
    description: 'Kiểm tra và thay thế linh kiện định kỳ',
    estimatedCost: 20000000
  },
  {
    id: 'MT004',
    equipmentId: 'EQ006',
    equipmentName: 'Máy Điện Tim',
    maintenanceType: 'corrective',
    scheduledDate: '2024-03-15',
    status: 'overdue',
    priority: 'high',
    technician: 'Lê Văn Cường',
    description: 'Khắc phục lỗi đo không chính xác',
    estimatedCost: 8000000
  },
  {
    id: 'MT005',
    equipmentId: 'EQ005',
    equipmentName: 'Máy Thở',
    maintenanceType: 'preventive',
    scheduledDate: '2024-04-25',
    status: 'scheduled',
    priority: 'high',
    technician: 'Nguyễn Văn Đức',
    description: 'Kiểm tra an toàn định kỳ',
    estimatedCost: 10000000
  }
];

// Repair Requests
const mockRepairRequests = [
  {
    id: 'RR001',
    equipmentId: 'EQ006',
    equipmentName: 'Máy Điện Tim',
    requesterId: '4',
    requesterName: 'Phạm Thị Dung',
    department: 'Khoa Nội',
    reportedDate: '2024-03-10',
    description: 'Máy không khởi động được, đã thử restart nhiều lần',
    severity: 'high',
    status: 'pending',
    images: []
  },
  {
    id: 'RR002',
    equipmentId: 'EQ003',
    equipmentName: 'Máy Siêu Âm 4D',
    requesterId: '4',
    requesterName: 'Phạm Thị Dung',
    department: 'Khoa Sản',
    reportedDate: '2024-03-08',
    description: 'Màn hình bị nhòe, chất lượng hình ảnh kém',
    severity: 'medium',
    status: 'in_progress',
    images: []
  },
  {
    id: 'RR003',
    equipmentId: 'EQ004',
    equipmentName: 'Máy Theo Dõi Bệnh Nhân',
    requesterId: '4',
    requesterName: 'Trần Văn Hùng',
    department: 'Phòng ICU',
    reportedDate: '2024-03-12',
    description: 'Cảm biến SpO2 không hoạt động',
    severity: 'critical',
    status: 'pending',
    images: []
  }
];

// Allocation Requests
const mockAllocationRequests = [
  {
    id: 'AR001',
    assetType: 'equipment',
    assetId: 'EQ004',
    assetName: 'Máy Theo Dõi Bệnh Nhân',
    requesterId: '4',
    requesterName: 'Phạm Thị Dung',
    department: 'Khoa Nội',
    quantity: 2,
    reason: 'Tăng cường giám sát bệnh nhân nặng',
    priority: 'high',
    status: 'pending',
    createdDate: '2024-03-11',
    expectedDate: '2024-03-20'
  },
  {
    id: 'AR002',
    assetType: 'supplies',
    assetId: 'SP001',
    assetName: 'Găng Tay Y Tế',
    requesterId: '4',
    requesterName: 'Phạm Thị Dung',
    department: 'Khoa Nội',
    quantity: 500,
    reason: 'Bổ sung định kỳ hàng tuần',
    priority: 'normal',
    status: 'approved',
    createdDate: '2024-03-09',
    expectedDate: '2024-03-15'
  },
  {
    id: 'AR003',
    assetType: 'supplies',
    assetId: 'SP002',
    assetName: 'Khẩu Trang N95',
    requesterId: '4',
    requesterName: 'Nguyễn Thị Mai',
    department: 'Khoa Hô Hấp',
    quantity: 200,
    reason: 'Tăng ca điều trị bệnh nhân COVID',
    priority: 'urgent',
    status: 'pending',
    createdDate: '2024-03-12',
    expectedDate: '2024-03-13'
  }
];

// Activity Logs
const mockActivityLogs = [
  {
    id: 'AL001',
    userId: '2',
    userName: 'Trần Thị Bình',
    action: 'Thêm thiết bị mới',
    target: 'Máy MRI 3.0T',
    timestamp: '2024-03-12 14:30:00'
  },
  {
    id: 'AL002',
    userId: '3',
    userName: 'Lê Văn Cường',
    action: 'Hoàn thành bảo trì',
    target: 'Máy X-Quang Kỹ Thuật Số',
    timestamp: '2024-03-12 11:15:00'
  },
  {
    id: 'AL003',
    userId: '2',
    userName: 'Trần Thị Bình',
    action: 'Phê duyệt yêu cầu cấp phát',
    target: 'AR002 - Găng Tay Y Tế',
    timestamp: '2024-03-11 16:45:00'
  },
  {
    id: 'AL004',
    userId: '4',
    userName: 'Phạm Thị Dung',
    action: 'Tạo yêu cầu sửa chữa',
    target: 'RR001 - Máy Điện Tim',
    timestamp: '2024-03-10 09:20:00'
  }
];

// Role Configurations
const roleConfig = {
  admin: { label: 'Quản Trị Viên', color: 'badge-danger' },
  manager: { label: 'Quản Lý', color: 'badge-info' },
  technician: { label: 'Kỹ Thuật Viên', color: 'badge-warning' },
  user: { label: 'Nhân Viên', color: 'badge-secondary' }
};

// Status Configurations
const equipmentStatusConfig = {
  active: { label: 'Hoạt Động', color: 'badge-success' },
  maintenance: { label: 'Đang Bảo Trì', color: 'badge-warning' },
  damaged: { label: 'Hư Hỏng', color: 'badge-danger' }
};

const supplyStatusConfig = {
  normal: { label: 'Bình Thường', color: 'badge-success' },
  warning: { label: 'Cảnh Báo', color: 'badge-warning' },
  expired: { label: 'Hết Hạn', color: 'badge-danger' }
};

const maintenanceStatusConfig = {
  scheduled: { label: 'Đã Lên Lịch', color: 'badge-info' },
  'in-progress': { label: 'Đang Thực Hiện', color: 'badge-warning' },
  completed: { label: 'Hoàn Thành', color: 'badge-success' },
  overdue: { label: 'Quá Hạn', color: 'badge-danger' }
};

const requestStatusConfig = {
  pending: { label: 'Chờ Xử Lý', color: 'badge-warning' },
  approved: { label: 'Được Phê Duyệt', color: 'badge-success' },
  rejected: { label: 'Từ Chối', color: 'badge-danger' },
  completed: { label: 'Hoàn Thành', color: 'badge-info' },
  in_progress: { label: 'Đang Xử Lý', color: 'badge-info' },
  cancelled: { label: 'Đã Hủy', color: 'badge-secondary' }
};

const priorityConfig = {
  low: { label: 'Thấp', color: 'badge-secondary' },
  normal: { label: 'Bình Thường', color: 'badge-info' },
  medium: { label: 'Trung Bình', color: 'badge-warning' },
  high: { label: 'Cao', color: 'badge-danger' },
  urgent: { label: 'Khẩn Cấp', color: 'badge-danger' },
  critical: { label: 'Cấp Bách', color: 'badge-danger' }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    mockUsers,
    mockEquipment,
    mockSupplies,
    mockMaintenancePlans,
    mockRepairRequests,
    mockAllocationRequests,
    mockActivityLogs,
    roleConfig,
    equipmentStatusConfig,
    supplyStatusConfig,
    maintenanceStatusConfig,
    requestStatusConfig,
    priorityConfig
  };
}
