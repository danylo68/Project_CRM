/*
  Warnings:

  - The primary key for the `Enrollment` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `enrolledAt` on the `Enrollment` table. All the data in the column will be lost.
  - You are about to drop the column `learnerId` on the `Enrollment` table. All the data in the column will be lost.
  - The `status` column on the `Enrollment` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Session` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `courseId` on the `Session` table. All the data in the column will be lost.
  - You are about to drop the column `locationId` on the `Session` table. All the data in the column will be lost.
  - You are about to drop the column `maxSeats` on the `Session` table. All the data in the column will be lost.
  - You are about to drop the column `trainerId` on the `Session` table. All the data in the column will be lost.
  - The primary key for the `User` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `firstName` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `lastName` on the `User` table. All the data in the column will be lost.
  - The `role` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `Certification` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Course` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Evaluation` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Location` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[sessionId,stagiaireId]` on the table `Enrollment` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `stagiaireId` to the `Enrollment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `agenceId` to the `Session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `title` to the `Session` table without a default value. This is not possible if the table is not empty.
  - Added the required column `passwordHash` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('ADMIN', 'STAFF', 'TRAINER');

-- CreateEnum
CREATE TYPE "public"."SessionStatus" AS ENUM ('draft', 'open', 'closed', 'done', 'canceled');

-- DropForeignKey
ALTER TABLE "public"."Certification" DROP CONSTRAINT "Certification_courseId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Certification" DROP CONSTRAINT "Certification_learnerId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Enrollment" DROP CONSTRAINT "Enrollment_learnerId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Enrollment" DROP CONSTRAINT "Enrollment_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Evaluation" DROP CONSTRAINT "Evaluation_learnerId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Evaluation" DROP CONSTRAINT "Evaluation_sessionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Session" DROP CONSTRAINT "Session_courseId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Session" DROP CONSTRAINT "Session_locationId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Session" DROP CONSTRAINT "Session_trainerId_fkey";

-- DropIndex
DROP INDEX "public"."Enrollment_sessionId_learnerId_key";

-- AlterTable
ALTER TABLE "public"."Enrollment" DROP CONSTRAINT "Enrollment_pkey",
DROP COLUMN "enrolledAt",
DROP COLUMN "learnerId",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "stagiaireId" TEXT NOT NULL,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "sessionId" SET DATA TYPE TEXT,
DROP COLUMN "status",
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'requested',
ADD CONSTRAINT "Enrollment_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."Session" DROP CONSTRAINT "Session_pkey",
DROP COLUMN "courseId",
DROP COLUMN "locationId",
DROP COLUMN "maxSeats",
DROP COLUMN "trainerId",
ADD COLUMN     "agenceId" TEXT NOT NULL,
ADD COLUMN     "capacity" INTEGER,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "modality" TEXT,
ADD COLUMN     "status" "public"."SessionStatus" NOT NULL DEFAULT 'draft',
ADD COLUMN     "title" TEXT NOT NULL,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "startDate" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "endDate" SET DATA TYPE TIMESTAMP(3),
ADD CONSTRAINT "Session_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "public"."User" DROP CONSTRAINT "User_pkey",
DROP COLUMN "firstName",
DROP COLUMN "lastName",
ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "agenceId" TEXT,
ADD COLUMN     "passwordHash" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "id" SET DATA TYPE TEXT,
DROP COLUMN "role",
ADD COLUMN     "role" "public"."Role" NOT NULL DEFAULT 'STAFF',
ALTER COLUMN "createdAt" SET DATA TYPE TIMESTAMP(3),
ADD CONSTRAINT "User_pkey" PRIMARY KEY ("id");

-- DropTable
DROP TABLE "public"."Certification";

-- DropTable
DROP TABLE "public"."Course";

-- DropTable
DROP TABLE "public"."Evaluation";

-- DropTable
DROP TABLE "public"."Location";

-- DropEnum
DROP TYPE "public"."EnrollmentStatus";

-- DropEnum
DROP TYPE "public"."UserRole";

-- CreateTable
CREATE TABLE "public"."Region" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Region_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Agence" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT,
    "address" TEXT,
    "city" TEXT,
    "postal" TEXT,
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "regionId" TEXT NOT NULL,

    CONSTRAINT "Agence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Entreprise" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "siret" TEXT,
    "address" TEXT,
    "city" TEXT,
    "postal" TEXT,
    "contact" TEXT,
    "phone" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Entreprise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Stagiaire" (
    "id" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "birthdate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "entrepriseId" TEXT,

    CONSTRAINT "Stagiaire_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Region_name_key" ON "public"."Region"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Region_code_key" ON "public"."Region"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Agence_code_key" ON "public"."Agence"("code");

-- CreateIndex
CREATE INDEX "Agence_regionId_idx" ON "public"."Agence"("regionId");

-- CreateIndex
CREATE UNIQUE INDEX "Entreprise_siret_key" ON "public"."Entreprise"("siret");

-- CreateIndex
CREATE UNIQUE INDEX "Stagiaire_email_key" ON "public"."Stagiaire"("email");

-- CreateIndex
CREATE INDEX "Stagiaire_entrepriseId_idx" ON "public"."Stagiaire"("entrepriseId");

-- CreateIndex
CREATE INDEX "Enrollment_stagiaireId_idx" ON "public"."Enrollment"("stagiaireId");

-- CreateIndex
CREATE INDEX "Enrollment_sessionId_idx" ON "public"."Enrollment"("sessionId");

-- CreateIndex
CREATE UNIQUE INDEX "Enrollment_sessionId_stagiaireId_key" ON "public"."Enrollment"("sessionId", "stagiaireId");

-- CreateIndex
CREATE INDEX "Session_agenceId_idx" ON "public"."Session"("agenceId");

-- CreateIndex
CREATE INDEX "Session_startDate_endDate_idx" ON "public"."Session"("startDate", "endDate");

-- CreateIndex
CREATE INDEX "User_agenceId_idx" ON "public"."User"("agenceId");

-- AddForeignKey
ALTER TABLE "public"."Agence" ADD CONSTRAINT "Agence_regionId_fkey" FOREIGN KEY ("regionId") REFERENCES "public"."Region"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."User" ADD CONSTRAINT "User_agenceId_fkey" FOREIGN KEY ("agenceId") REFERENCES "public"."Agence"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Stagiaire" ADD CONSTRAINT "Stagiaire_entrepriseId_fkey" FOREIGN KEY ("entrepriseId") REFERENCES "public"."Entreprise"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Session" ADD CONSTRAINT "Session_agenceId_fkey" FOREIGN KEY ("agenceId") REFERENCES "public"."Agence"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Enrollment" ADD CONSTRAINT "Enrollment_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "public"."Session"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Enrollment" ADD CONSTRAINT "Enrollment_stagiaireId_fkey" FOREIGN KEY ("stagiaireId") REFERENCES "public"."Stagiaire"("id") ON DELETE CASCADE ON UPDATE CASCADE;
