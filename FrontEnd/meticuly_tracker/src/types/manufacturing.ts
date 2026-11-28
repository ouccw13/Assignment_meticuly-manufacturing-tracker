export const manufacturingSteps = [
  { number: 1, name: "3D Design & Modeling", shortName: "Design" },
  { number: 2, name: "3D Printing (Titanium)", shortName: "3D Printing" },
  { number: 3, name: "Post-Processing & QC", shortName: "Post-processing" },
  { number: 4, name: "Completed", shortName: "Completed" },
] as const;

export interface Resource {
  id: number;
  name: string;
  currentStock: number;
  maxStock: number;
  unit: string;
}

export interface ManufacturingOrder {
  id: number;
  orderCode: string;
  patientName: string;
  productName?: string;
  currentStep: number;
  createdAt: string;
}

export interface ResourceLog {
  id: number;
  timestamp: string;
  orderCode: string;
  stepName: string;
  resourceName: string;
  amountUsed: number;
}
