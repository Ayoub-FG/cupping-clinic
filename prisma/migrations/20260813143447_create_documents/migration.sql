-- CreateEnum
CREATE TYPE "DocumentType" AS ENUM ('TREATMENT_REPORT', 'RECEIPT', 'INVOICE', 'PRESCRIPTION', 'MEDICAL_CERTIFICATE', 'REFERRAL', 'TREATMENT_PLAN', 'OTHER');

-- CreateEnum
CREATE TYPE "DocumentStatus" AS ENUM ('DRAFT', 'FINAL', 'VOID');

-- CreateTable
CREATE TABLE "Document" (
    "id" UUID NOT NULL,
    "clinicId" UUID NOT NULL,
    "patientId" UUID,
    "practitionerId" UUID,
    "encounterId" UUID,
    "paymentId" UUID,
    "type" "DocumentType" NOT NULL,
    "status" "DocumentStatus" NOT NULL DEFAULT 'FINAL',
    "templateVersion" INTEGER NOT NULL DEFAULT 1,
    "documentNumber" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "issuedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "voidedAt" TIMESTAMP(3),
    "voidReason" TEXT,

    CONSTRAINT "Document_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Document_clinicId_type_idx" ON "Document"("clinicId", "type");

-- CreateIndex
CREATE INDEX "Document_clinicId_patientId_idx" ON "Document"("clinicId", "patientId");

-- CreateIndex
CREATE INDEX "Document_clinicId_practitionerId_idx" ON "Document"("clinicId", "practitionerId");

-- CreateIndex
CREATE INDEX "Document_clinicId_encounterId_idx" ON "Document"("clinicId", "encounterId");

-- CreateIndex
CREATE INDEX "Document_clinicId_paymentId_idx" ON "Document"("clinicId", "paymentId");

-- CreateIndex
CREATE INDEX "Document_clinicId_issuedAt_idx" ON "Document"("clinicId", "issuedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Document_clinicId_documentNumber_key" ON "Document"("clinicId", "documentNumber");

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_practitionerId_fkey" FOREIGN KEY ("practitionerId") REFERENCES "Doctor"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_encounterId_fkey" FOREIGN KEY ("encounterId") REFERENCES "TreatmentSession"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "Payment"("id") ON DELETE SET NULL ON UPDATE CASCADE;
