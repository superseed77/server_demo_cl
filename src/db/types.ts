export interface JobEntity {
  id: string;
  companyId: string;
  title: string;
  description?: string;
  createdAt: string;
}

export interface CompanyEntity {
  id: string;
  name: string;
  description?: string;
}