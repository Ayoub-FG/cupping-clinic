export type ReceiptSnapshot = {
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
    };

    practitioner: {
        name: string;
        specialty: string | null;
    };

    payment: {
        date: string;
        amount: string;
        method: string;
        reference: string | null;
    };

    billing: {
        total: string;
        paidBefore: string;
        paidNow: string;
        remaining: string;
    };
};
