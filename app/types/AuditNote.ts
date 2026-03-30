export interface AuditNote {
  operationId?: number | undefined;
  operation: string;
  etudiant: string,
  etudiantId: number | undefined ,
  design: string;
  old_data: any;
  new_data: any;
}

