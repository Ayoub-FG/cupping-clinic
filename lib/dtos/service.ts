import { Service } from "@prisma/client";

export type ServiceDto = Omit<Service, "price"> & {
    price: number;
};
