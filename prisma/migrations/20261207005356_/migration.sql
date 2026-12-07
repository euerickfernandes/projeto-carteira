/*
  Warnings:

  - Added the required column `date` to the `FinancialTransaction` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "FinancialTransaction" DROP CONSTRAINT "FinancialTransaction_categoryId_fkey";

-- AlterTable
ALTER TABLE "FinancialTransaction" ADD COLUMN     "date" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "categoryId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "FinancialTransaction" ADD CONSTRAINT "FinancialTransaction_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "FinancialTransactionCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;
