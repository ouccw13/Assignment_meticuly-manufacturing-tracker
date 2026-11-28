export type Language = "en" | "th";

export interface DashboardTranslations {
  languageLabel: string;
  siteTitle: string;
  manufacturing: string;
  breadcrumb: string;
  openMenu: string;
  closeMenu: string;
  dashboard: string;
  productionBoard: string;
  resources: string;
  auditTrail: string;
  productionOverview: string;
  sidebarDescription: string;
  dashboardTitle: string;
  team: string;
  workspace: string;
  liveOverview: string;
  overviewTitle: string;
  overviewDescription: string;
  refresh: string;
  refreshing: string;
  createOrder: string;
  requestError: string;
  dismissError: string;
  backendHint: (url: string) => string;
  productionMetrics: string;
  totalOrders: string;
  acrossAllSteps: string;
  inProduction: string;
  currentlyInWorkflow: string;
  completed: string;
  readyForDelivery: string;
  lowStockAlerts: string;
  lowStockThreshold: string;
  allResourcesHealthy: string;
  loadingDashboard: string;
  materialsCapacity: string;
  resourceInventory: string;
  tracked: (count: number) => string;
  lowStockBadge: (count: number) => string;
  noResources: string;
  availableStock: string;
  low: string;
  healthy: string;
  of: string;
  resourceStock: (name: string) => string;
  restocking: string;
  stockAtCapacity: string;
  restockToCapacity: string;
  productionPipeline: string;
  manufacturingBoard: string;
  activeOrders: (count: number) => string;
  summaryAllOrders: string;
  summaryInProduction: string;
  summaryCompleted: string;
  noOrdersInStep: string;
  step: (current: number) => string;
  created: (date: string) => string;
  customerLabel: string;
  noProductName: string;
  advanceOrderLabel: (currentStep: number) => string;
  advancing: string;
  advanceStep: string;
  deleteOrder: string;
  deletingOrder: string;
  confirmDeleteOrder: (productName: string) => string;
  messageConfirmDeleteOrder: string;
  confirmAction: string;
  alertConfirm: string;
  manufacturingComplete: string;
  traceability: string;
  consumptionLog: string;
  latest: (count: number) => string;
  timestamp: string;
  order: string;
  manufacturingStep: string;
  resource: string;
  used: string;
  emptyLogs: string;
  newProductionJob: string;
  customerReference: string;
  duplicateCaseError: (caseNumber: string) => string;
  duplicateCaseTitle: string;
  productName: string;
  productPlaceholder: string;
  modalDescription: string;
  casePlaceholder: string;
  closeDialog: string;
  cancel: string;
  creating: string;
  createOrderSubmit: string;
  steps: readonly { short: string; full: string }[];
  titleProductName: string;
  formatResource: (name: string) => string;
  formatUnit: (unit: string) => string;
  worksUnit: string;
  formatError: (message: string) => string;
}

const translations: Record<Language, DashboardTranslations> = {
  en: {
    languageLabel: "Language",
    siteTitle: "Manufacturing Process Tracker",
    manufacturing: "Manufacturing",
    breadcrumb: "Manufacturing / Overview",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    dashboard: "Dashboard",
    productionBoard: "Production board",
    resources: "Resources",
    auditTrail: "Audit trail",
    productionOverview: "Production overview",
    sidebarDescription:
      "Track patient-specific implant jobs, resources, and consumption in one place.",
    dashboardTitle: "Production dashboard",
    team: "Manufacturing team",
    workspace: "Operations workspace",
    liveOverview: "Live production overview",
    overviewTitle: "Manufacturing overview",
    overviewDescription:
      "Monitor production progress and material availability for patient-specific implants.",
    refresh: "Refresh",
    refreshing: "Refreshing...",
    createOrder: "Create order",
    requestError: "Unable to complete request",
    dismissError: "Dismiss error",
    backendHint: (url) => `Check that the backend is running at ${url}.`,
    productionMetrics: "Production metrics",
    totalOrders: "Total orders",
    acrossAllSteps: "Across all steps",
    inProduction: "In production",
    currentlyInWorkflow: "Currently in workflow",
    completed: "Completed",
    readyForDelivery: "Ready for delivery",
    lowStockAlerts: "Low stock alerts",
    lowStockThreshold: "Resources at or below 25%",
    allResourcesHealthy: "All resources healthy",
    loadingDashboard: "Loading manufacturing dashboard",
    materialsCapacity: "Materials & capacity",
    resourceInventory: "Resource inventory",
    tracked: (count) => `${count} tracked`,
    lowStockBadge: (count) => `${count} low-stock alerts`,
    noResources: "No resources are available yet.",
    availableStock: "Available stock",
    low: "Low",
    healthy: "Healthy",
    of: "of",
    resourceStock: (name) => `${name} stock`,
    restocking: "Restocking...",
    stockAtCapacity: "Stock at capacity",
    restockToCapacity: "Restock to capacity",
    productionPipeline: "Production pipeline",
    manufacturingBoard: "Manufacturing board",
    activeOrders: (count) => `${count} orders total`,
    summaryAllOrders: "All orders",
    summaryInProduction: "In production",
    summaryCompleted: "Completed",
    noOrdersInStep: "No orders in this step",
    step: (current) => `Step ${current}/4`,
    created: (date) => `Created ${date}`,
    titleProductName: "Product",
    customerLabel: "Customer / reference",
    noProductName: "Product not specified",
    advanceOrderLabel: (currentStep) => {
      const requirements = {
        1: "Uses: 150 g titanium powder + 4 h printer time",
        2: "Uses: 3 h engineering labour",
        3: "No resources required",
      }[currentStep] ?? "";
      return `Send to next step ➔ (${requirements})`;
    },
    advancing: "Advancing...",
    advanceStep: "Advance step",
    deleteOrder: "Delete order",
    deletingOrder: "Deleting...",
    confirmDeleteOrder: (productName) =>
      `Delete "${productName}"?`,
    messageConfirmDeleteOrder: "Resources used will be restored and this order's audit logs removed. Only orders before machine production can be deleted.",
    confirmAction: "Confirm",
    alertConfirm: "OK",
    manufacturingComplete: "Manufacturing complete",
    traceability: "Traceability",
    consumptionLog: "Resource consumption log",
    latest: (count) => `Latest ${count}`,
    timestamp: "Timestamp",
    order: "Order",
    manufacturingStep: "Manufacturing step",
    resource: "Resource",
    used: "Used",
    emptyLogs: "Resource consumption events will appear here.",
    newProductionJob: "New production job",
    customerReference: "1. Customer name / reference code",
    duplicateCaseError: (caseNumber) => `Case/reference "${caseNumber}" already exists.`,
    duplicateCaseTitle: "Duplicate case/reference",
    productName: "2. Product / item to manufacture",
    productPlaceholder: "Enter any product or custom part",
    modalDescription:
      "Creating an order starts Step 1 and reserves the required engineering labour.",
    casePlaceholder: "e.g. Case 1042",
    closeDialog: "Close dialog",
    cancel: "Cancel",
    creating: "Creating...",
    createOrderSubmit: "Create order",
    steps: [
      { short: "Design", full: "3D Design & Modeling" },
      { short: "3D Printing", full: "3D Printing (Titanium)" },
      { short: "Post-processing", full: "Post-Processing & QC" },
      { short: "Completed", full: "Completed" },
    ],
    formatResource: (name) => name,
    formatUnit: (unit) => unit,
    worksUnit: "tasks",
    formatError: (message) => message,
  },
  th: {
    languageLabel: "ภาษา",
    siteTitle: "ระบบติดตามกระบวนการผลิตและทรัพยากร (Manufacturing Process Tracker)",
    manufacturing: "การผลิต",
    breadcrumb: "การผลิต / ภาพรวม",
    openMenu: "เปิดเมนู",
    closeMenu: "ปิดเมนู",
    dashboard: "แดชบอร์ด",
    productionBoard: "บอร์ดการผลิต",
    resources: "ทรัพยากร",
    auditTrail: "ประวัติการใช้ทรัพยากร",
    productionOverview: "ภาพรวมการผลิต",
    sidebarDescription: "ติดตามงานผลิตเฉพาะบุคคล ทรัพยากร และการใช้วัสดุได้ในที่เดียว",
    dashboardTitle: "แดชบอร์ดการผลิต",
    team: "ทีมการผลิต",
    workspace: "พื้นที่ปฏิบัติงาน",
    liveOverview: "ภาพรวมการผลิตปัจจุบัน",
    overviewTitle: "ภาพรวมการผลิต",
    overviewDescription: "ติดตามความคืบหน้าการผลิตและวัสดุสำหรับเฉพาะบุคคล",
    refresh: "โหลดข้อมูลใหม่",
    refreshing: "กำลังโหลด...",
    createOrder: "สร้างคำสั่งผลิต",
    requestError: "ไม่สามารถดำเนินการได้",
    dismissError: "ปิดข้อความข้อผิดพลาด",
    backendHint: (url) => `ตรวจสอบว่า backend ทำงานอยู่ที่ ${url}`,
    productionMetrics: "ตัวชี้วัดการผลิต",
    totalOrders: "คำสั่งผลิตทั้งหมด",
    acrossAllSteps: "ทุกขั้นตอน",
    inProduction: "อยู่ระหว่างผลิต",
    currentlyInWorkflow: "กำลังดำเนินการ",
    completed: "เสร็จสมบูรณ์",
    readyForDelivery: "พร้อมส่งมอบ",
    lowStockAlerts: "รายการทรัพยากรต่ำ",
    lowStockThreshold: "ทรัพยากรคงเหลือไม่เกิน 25%",
    allResourcesHealthy: "ทรัพยากรอยู่ในระดับปกติ",
    loadingDashboard: "กำลังโหลดแดชบอร์ดการผลิต",
    materialsCapacity: "วัสดุและกำลังการผลิต",
    resourceInventory: "คลังทรัพยากร",
    tracked: (count) => `ติดตาม ${count} รายการ`,
    lowStockBadge: (count) => `ทรัพยากรต่ำ ${count} รายการ`,
    noResources: "ยังไม่มีข้อมูลทรัพยากร",
    availableStock: "ปริมาณคงเหลือ",
    low: "ต่ำ",
    healthy: "ปกติ",
    of: "จาก",
    resourceStock: (name) => `ปริมาณ ${name}`,
    restocking: "กำลังเติมสต๊อก...",
    stockAtCapacity: "สต๊อกเต็มแล้ว",
    restockToCapacity: "เติมสต๊อกให้เต็ม",
    productionPipeline: "ลำดับการผลิต",
    manufacturingBoard: "บอร์ดติดตามการผลิต",
    activeOrders: (count) => `${count} งานทั้งหมด`,
    summaryAllOrders: "งานทั้งหมด",
    summaryInProduction: "กำลังผลิต",
    summaryCompleted: "เสร็จสมบูรณ์",
    noOrdersInStep: "ไม่มีคำสั่งผลิตในขั้นตอนนี้",
    step: (current) => `ขั้นตอน ${current}/4`,
    created: (date) => `สร้างเมื่อ ${date}`,
    titleProductName: "ชื่อสินค้า",
    customerLabel: "ลูกค้า / รหัสอ้างอิง",
    noProductName: "ไม่ระบุชื่อสินค้า",
    advanceOrderLabel: (currentStep) => {
      const requirements = {
        1: "ใช้: Titanium Powder 200 กรัม, Biocompatible Resin 150 มล., Argon Gas 10 ลิตร, 3D Printer Time 4 ชม.",
        2: "ใช้: ชั่วโมงแรงงานวิศวกร 3 ชม.",
        3: "ไม่ใช้ทรัพยากรเพิ่ม",
      }[currentStep] ?? "";
      return `ส่งต่อขั้นถัดไป ➔ (${requirements})`;
    },
    advancing: "กำลังเลื่อนขั้นตอน...",
    advanceStep: "เลื่อนไปขั้นตอนถัดไป",
    deleteOrder: "ลบออเดอร์",
    deletingOrder: "กำลังลบ...",
    confirmDeleteOrder: (productName) =>
      `ยืนยันลบออเดอร์ "${productName}" หรือไม่?`,
    messageConfirmDeleteOrder: "ระบบจะคืนทรัพยากรที่ใช้ไปและลบประวัติการใช้ของออเดอร์นี้ โดยลบได้เฉพาะก่อนเริ่มผลิตผ่านเครื่องจักร",
    confirmAction: "ยืนยัน",
    alertConfirm: "ตกลง",
    manufacturingComplete: "ผลิตเสร็จสมบูรณ์",
    traceability: "การตรวจสอบย้อนกลับ",
    consumptionLog: "ประวัติการใช้ทรัพยากร",
    latest: (count) => `${count} รายการล่าสุด`,
    timestamp: "วันและเวลา",
    order: "คำสั่งผลิต",
    manufacturingStep: "ขั้นตอนการผลิต",
    resource: "ทรัพยากร",
    used: "ปริมาณที่ใช้",
    emptyLogs: "ประวัติการใช้ทรัพยากรจะแสดงที่นี่",
    newProductionJob: "เริ่มงานผลิตใหม่",
    customerReference: "1. ชื่อลูกค้า / รหัสอ้างอิง",
    duplicateCaseError: (caseNumber) => `เลขที่เคสหรือรหัสอ้างอิง "${caseNumber}" มีในระบบแล้ว กรุณาระบุเลขใหม่`,
    duplicateCaseTitle: "เลขที่เคสหรือรหัสอ้างอิงซ้ำ",
    productName: "2. ชื่อสินค้า / ชิ้นงานที่สั่งผลิต",
    productPlaceholder: "พิมพ์ชื่อสินค้า หรือชิ้นงานได้ตามต้องการ",
    modalDescription:
      "การเปิดคำสั่งผลิตใหม่ จะใช้ชั่วโมงแรงงานวิศวกร 2 ชม. สำหรับขั้นตอนออกแบบ",
    casePlaceholder: "เช่น บริษัท ตัวอย่าง / CASE-1042",
    closeDialog: "ปิดหน้าต่าง",
    cancel: "ยกเลิก",
    creating: "กำลังสร้าง...",
    createOrderSubmit: "ยืนยันสร้างคำสั่งผลิต",
    steps: [
      { short: "ออกแบบ 3D", full: "1. ออกแบบ 3D (3D Design)" },
      { short: "ขึ้นรูปการผลิต", full: "2. ขึ้นรูปการผลิต (3D Printing)" },
      {
        short: "เก็บงานและตรวจสอบ QC",
        full: "3. เก็บงานและตรวจสอบ QC (Post-Processing & QC)",
      },
      { short: "เสร็จสมบูรณ์", full: "4. เสร็จสมบูรณ์ (Completed)" },
    ],
    formatResource: (name) =>
      ({
        "Man-Hours": "ชั่วโมงการทำงานของพนักงาน",
        "Ingradient": "วัตถุดิบหลักในการผลิต",
        "Machine Time": "เวลาทำงานของเครื่องจักร (ชั่วโมง)",
      })[name] ?? name,
    formatUnit: (unit) =>
      ({
        hours: "ชั่วโมง",
        grams: "กรัม",
      })[unit] ?? unit,
    worksUnit: "งาน",
    formatError: (message) => {
      const knownErrors: Record<string, string> = {
        "Could not load manufacturing data.": "ไม่สามารถโหลดข้อมูลการผลิตได้",
        "Could not advance this order.": "ไม่สามารถเลื่อนขั้นตอนของคำสั่งผลิตนี้ได้",
        "Could not restock this resource.": "ไม่สามารถเติมทรัพยากรนี้ได้",
        "Could not create this order.": "ไม่สามารถสร้างคำสั่งผลิตนี้ได้",
        "Could not delete this order.": "ไม่สามารถลบออเดอร์นี้ได้",
        "Only orders before machine production can be deleted.":
          "ลบได้เฉพาะออเดอร์ที่ยังไม่เริ่มผลิตผ่านเครื่องจักร",
      };
      if (knownErrors[message]) return knownErrors[message];
      const duplicateCase = message.match(/^Case\/reference "(.+)" already exists\.$/i);
      if (duplicateCase) return `เลขที่เคสหรือรหัสอ้างอิง "${duplicateCase[1]}" มีในระบบแล้ว กรุณาระบุเลขใหม่`;
      const insufficient = message.match(
        /^Insufficient (.+?):\s*([\d.,]+)\s+(.+?) available;\s*([\d.,]+) required\.$/i,
      );
      if (!insufficient) return message;
      const [, resource, available, unit, required] = insufficient;
      return `ทรัพยากร${({
       "Man-Hours": "ชั่วโมงการทำงานของพนักงาน",
        "Ingradient": "วัตถุดิบหลักในการผลิต",
        "Machine Time": "เวลาทำงานของเครื่องจักร (ชั่วโมง)",
      })[resource] ?? resource} ไม่เพียงพอ: คงเหลือ ${available} ${({
        hours: "ชั่วโมง",
        grams: "กรัม",
      })[unit] ?? unit} แต่ต้องใช้ ${required}`;
    },
  },
};

export function getTranslations(language: Language): DashboardTranslations {
  return translations[language];
}
