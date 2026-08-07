/*
  Warnings:

  - You are about to drop the column `capacity` on the `Classroom` table. All the data in the column will be lost.
  - Added the required column `order` to the `Classroom` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Classroom" DROP COLUMN "capacity",
ADD COLUMN     "order" INTEGER NOT NULL;
