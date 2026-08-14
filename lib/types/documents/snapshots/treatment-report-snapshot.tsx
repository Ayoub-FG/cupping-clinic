export type TreatmentReportSnapshot = {
    clinic: {
        name: string;
        logoUrl: string | null;
        phone: string | null;
        email: string | null;
        address: string | null;
    };

    patient: {
        firstName: string;
        lastName: string;
        phone: string | null;
        dateOfBirth: string | null;
        gender: string | null;
    };

    practitioner: {
        name: string;
        specialty: string | null;
    };

    encounter: {
        date: string;
        notes: string | null;
        observations: string | null;
    };

    services: {
        name: string;
        quantity: number;
        unitPrice: string;
        notes: string | null;
        total: string;
    }[];

    billing: {
        subtotal: string;
        discount: string;
        total: string;
        paid: string;
        remaining: string;
    };
};
