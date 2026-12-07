/*
  Warnings:

  - Made the column `categoryId` on table `FinancialTransaction` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "FinancialTransaction" DROP CONSTRAINT "FinancialTransaction_categoryId_fkey";

-- AlterTable
ALTER TABLE "FinancialTransaction" ALTER COLUMN "categoryId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "FinancialTransaction" ADD CONSTRAINT "FinancialTransaction_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "FinancialTransactionCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
