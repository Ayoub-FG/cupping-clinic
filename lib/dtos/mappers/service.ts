import { Service } from "@prisma/client";
import { ServiceDto } from "../service";

export function toServiceDto(service: Service): ServiceDto {
    return {
        ...service,
        price: service.price.toNumber(),
    };
}
