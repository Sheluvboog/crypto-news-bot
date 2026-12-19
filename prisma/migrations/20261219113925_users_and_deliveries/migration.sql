/*
  Warnings:

  - You are about to drop the column `sentAt` on the `NewsItem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "NewsItem" DROP COLUMN "sentAt";

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "telegramChatId" BIGINT,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Delivery" (
    "userId" INTEGER NOT NULL,
    "source" TEXT NOT NULL,
    "guid" TEXT NOT NULL,
    "sentAt" TIMESTAMP(3),

    CONSTRAINT "Delivery_pkey" PRIMARY KEY ("userId","source","guid")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_telegramChatId_key" ON "User"("telegramChatId");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- AddForeignKey
ALTER TABLE "Delivery" ADD CONSTRAINT "Delivery_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Delivery" ADD CONSTRAINT "Delivery_source_guid_fkey" FOREIGN KEY ("source", "guid") REFERENCES "NewsItem"("source", "guid") ON DELETE RESTRICT ON UPDATE CASCADE;
