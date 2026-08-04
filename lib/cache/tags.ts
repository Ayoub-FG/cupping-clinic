export const cacheTags = {
    patients: (clinicId: string) => `patients:${clinicId}`,
    services: (clinicId: string) => `services:${clinicId}`,
    treatmentSessions: (clinicId: string) => `treatmentSessions:${clinicId}`,
    payments: (clinicId: string) => `payments:${clinicId}`,
    dashboard: (clinicId: string) => `dashboard:${clinicId}`,
};
