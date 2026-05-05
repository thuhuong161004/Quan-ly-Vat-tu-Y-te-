# WMS Hospital - Cấu Trúc Ứng Dụng

## Overview
Hệ thống quản lý thiết bị & vật tư y tế WMS với 5 chức năng chính.

## 5 Chức Năng Chính

### 1. Quản Lý Thiết Bị Y Tế (UC-01)
**Route:** `/equipment`

**Sub-features:**
- **UC-01.1 - Khai báo thiết bị** 
  - Dialog: `AddEquipmentDialog`
  - Nút bấm: "Thêm mới thiết bị"
  - Form: Mã, tên, nhóm, hãng, model, serial, ngày mua, khoa/phòng, tình trạng, giá trị, ghi chú

- **UC-01.2 - Cập nhật tình trạng**
  - Dialog: `EquipmentStatusDialog`
  - Nút bấm: Trong bảng hoặc chi tiết thiết bị
  - Form: Trạng thái mới, ghi chú

- **UC-01.3 - Điều chuyển thiết bị**
  - Dialog: `TransferEquipmentDialog`
  - Nút bấm: Trong chi tiết thiết bị
  - Form: Khoa đích, lý do

- **UC-01.4 - Tiếp nhận yêu cầu cấp phát** (xử lý từ UC-04.1)
  - Page: `/requests` - Danh sách yêu cầu cấp phát chờ xử lý
  - Nút bấm: Duyệt / Từ chối
  - Logic: Kiểm tra tồn kho, cập nhật nếu duyệt

### 2. Quản Lý Vật Tư & Kho (UC-02)
**Route:** `/supplies`

**Sub-features:**
- **UC-02.1 - Danh mục vật tư**
  - Dialog: Sẽ thêm vào (nhập danh mục vật tư)
  - Nút bấm: "Quản lý danh mục"
  
- **UC-02.2 - Nhập kho**
  - Dialog: `ImportSuppliesDialog`
  - Nút bấm: "Nhập kho"
  - Form: Nhà cung cấp, ngày nhập, danh sách vật tư (mã, số lượng, hạn sử dụng)

- **UC-02.3 - Xuất kho**
  - Dialog: `ExportSuppliesDialog`
  - Nút bấm: "Xuất kho"
  - Form: Khoa đích, ngày xuất, danh sách vật tư (mã, số lượng)

- **UC-02.4 - Theo dõi tồn kho & hạn sử dụng**
  - Page: Có thể là tab trong `/supplies` hoặc route riêng `/supplies/inventory`
  - Hiển thị: Tồn kho, hạn sử dụng, cảnh báo (sắp hết hạn, đã hết hạn, tồn thấp)

### 3. Quản Lý Bảo Trì - Sửa Chữa (UC-03)
**Route:** `/maintenance`

**Sub-features:**
- **UC-03.1 - Lập kế hoạch bảo trì**
  - Dialog: `MaintenancePlanDialog`
  - Nút bấm: "Lập kế hoạch"
  - Form: Thiết bị, chu kỳ (hàng tuần/tháng/quý/năm), ngày bắt đầu, nội dung, ghi chú

- **UC-03.2 - Xử lý yêu cầu sửa chữa** (tiếp nhận từ UC-04.2)
  - Page: Danh sách yêu cầu sửa chữa chờ xử lý
  - Nút bấm: "Tiếp nhận", "Hoàn thành", "Từ chối"
  - Logic: Cập nhật trạng thái thiết bị (Bảo trì → Đang sử dụng)

- **UC-03.3 - Lịch sử bảo trì - sửa chữa**
  - Tab hoặc page con: Hiển thị lịch sử (ngày, loại, nội dung, người thực hiện, chi phí)
  - Dữ liệu được tạo tự động khi hoàn thành UC-03.1 hoặc UC-03.2

### 4. Quản Lý Yêu Cầu (UC-04)
**Route:** `/requests`

**Sub-features:**
- **UC-04.1 - Yêu cầu cấp phát thiết bị/vật tư**
  - Dialog: `RequestAllocationDialog`
  - Nút bấm: "Tạo yêu cầu cấp phát"
  - Form: Loại tài sản (thiết bị/vật tư), tên, số lượng, mức độ ưu tiên, lý do
  - Trạng thái: Chờ xử lý → Được xử lý ở UC-01.4

- **UC-04.2 - Yêu cầu sửa chữa thiết bị**
  - Dialog: Sẽ thêm (repair request dialog)
  - Nút bấm: "Yêu cầu sửa chữa" (trên chi tiết thiết bị hoặc danh sách)
  - Form: Thiết bị, mô tả lỗi, mức độ nghiêm trọng, thời gian phát hiện
  - Trạng thái: Chờ xử lý → Được xử lý ở UC-03.2

### 5. Báo Cáo & Thống Kê (UC-05)
**Route:** `/` (Dashboard)

**Hiển thị:**
- Thống kê tổng số thiết bị (Đang sử dụng, Bảo trì, Hỏng)
- Tổng tồn kho vật tư
- Kế hoạch bảo trì sắp tới
- Yêu cầu chờ xử lý (cấp phát, sửa chữa)
- Biểu đồ, báo cáo

## File Structure
```
components/
├── dialogs/
│   ├── add-equipment-dialog.tsx
│   ├── equipment-status-dialog.tsx
│   ├── transfer-equipment-dialog.tsx
│   ├── import-supplies-dialog.tsx
│   ├── export-supplies-dialog.tsx
│   ├── maintenance-plan-dialog.tsx
│   └── request-allocation-dialog.tsx
├── top-navigation.tsx
├── new-app-layout.tsx
└── breadcrumb-nav.tsx

app/
├── page.tsx (Dashboard - UC-05)
├── equipment/
│   ├── page.tsx (Danh sách thiết bị - UC-01)
│   └── [id]/
│       └── page.tsx (Chi tiết thiết bị - UC-01)
├── supplies/
│   ├── page.tsx (Danh sách vật tư & tồn kho - UC-02)
│   └── inventory/
│       └── page.tsx (Theo dõi tồn kho - UC-02.4)
├── maintenance/
│   ├── page.tsx (Danh sách bảo trì & sửa chữa - UC-03)
│   └── history/
│       └── page.tsx (Lịch sử bảo trì - UC-03.3)
└── requests/
    └── page.tsx (Danh sách yêu cầu - UC-04)
```

## Logic Flow

### Thêm Thiết Bị (UC-01.1)
1. Bấm "Thêm thiết bị" → AddEquipmentDialog mở
2. Nhập form → Validate
3. Bấm "Lưu" → API call → Danh sách cập nhật

### Cập Nhật Tình Trạng (UC-01.2)
1. Chọn thiết bị → Bấm "Cập nhật tình trạng" → EquipmentStatusDialog mở
2. Chọn trạng thái mới → Ghi chú
3. Bấm "Lưu" → Cập nhật DB → Log ghi chép

### Điều Chuyển (UC-01.3)
1. Chọn thiết bị → Bấm "Điều chuyển" → TransferEquipmentDialog mở
2. Chọn khoa đích → Lý do
3. Bấm "Lưu" → Cập nhật vị trí → Log lịch sử

### Nhập/Xuất Kho (UC-02.2, UC-02.3)
1. Bấm "Nhập kho" / "Xuất kho" → Dialog mở
2. Nhập thông tin + danh sách vật tư (có thể thêm/xóa dòng)
3. Bấm "Lưu" → Tạo phiếu → Cập nhật tồn kho

### Xử Lý Yêu Cầu Cấp Phát (UC-01.4)
1. Đi tới `/requests` → Danh sách yêu cầu "Chờ xử lý"
2. Chọn yêu cầu → Xem chi tiết
3. Bấm "Duyệt" → Kiểm tra tồn kho → Cập nhật nếu OK
4. Bấm "Từ chối" → Nhập lý do

### Lập Kế Hoạch Bảo Trì (UC-03.1)
1. `/maintenance` → Bấm "Lập kế hoạch" → MaintenancePlanDialog
2. Chọn thiết bị, chu kỳ, nội dung
3. Bấm "Lưu" → Kế hoạch được lưu → Tự động tạo lịch sử

## Next Steps
- Integrate dialogs với tất cả pages
- Thêm API endpoints cho mỗi dialog
- Tạo database schema
- Implement validation & error handling
- Tạo thêm dialog cho UC-02.1 (Danh mục vật tư) & UC-04.2 (Yêu cầu sửa chữa)
