-- AlterTable
ALTER TABLE "purchases" ADD COLUMN     "deleted_at" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "sales" ADD COLUMN     "deleted_at" TIMESTAMP(3);
