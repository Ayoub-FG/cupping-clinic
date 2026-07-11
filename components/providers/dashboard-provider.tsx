"use client";

import { createContext, useContext, type ReactNode } from "react";

interface DashboardContextValue {
    clinicName: string;
    hijriDate: string;
    gregorianDate: string;
}

const DashboardContext = createContext<DashboardContextValue | null>(null);

interface DashboardProviderProps extends DashboardContextValue {
    children: ReactNode;
}

export function DashboardProvider({
    clinicName,
    hijriDate,
    gregorianDate,
    children,
}: DashboardProviderProps) {
    return (
        <DashboardContext.Provider
            value={{ clinicName, hijriDate, gregorianDate }}
        >
            {children}
        </DashboardContext.Provider>
    );
}

export function useDashboard() {
    const context = useContext(DashboardContext);

    if (!context) {
        throw new Error("useDashboard must be used within a DashboardProvider");
    }

    return context;
}
