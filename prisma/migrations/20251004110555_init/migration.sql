/*
  Warnings:

  - You are about to drop the `Attempt` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Device` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `deviceId` on the `Vault` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Vault` table. All the data in the column will be lost.
  - Added the required column `label` to the `Vault` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Device_credentialId_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Attempt";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Device";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Vault" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "ownerId" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "encryptedBlob" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Vault_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Vault" ("createdAt", "encryptedBlob", "id", "ownerId") SELECT "createdAt", "encryptedBlob", "id", "ownerId" FROM "Vault";
DROP TABLE "Vault";
ALTER TABLE "new_Vault" RENAME TO "Vault";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
