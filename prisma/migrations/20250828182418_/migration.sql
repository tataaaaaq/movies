/*
  Warnings:

  - You are about to drop the `Gamers` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Games` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `Games` DROP FOREIGN KEY `Games_id_gamers_fkey`;

-- DropTable
DROP TABLE `Gamers`;

-- DropTable
DROP TABLE `Games`;

-- CreateTable
CREATE TABLE `Movies` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `title` VARCHAR(191) NOT NULL,
    `genre` VARCHAR(191) NOT NULL,
    `duration` INTEGER NOT NULL,

    PRIMARY KEY (`id`) 
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Sessions` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `room` VARCHAR(191) NOT NULL,
    `price` DECIMAL(65, 30) NOT NULL,
    `id_movies` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Sessions` ADD CONSTRAINT `Sessions_id_movies_fkey` FOREIGN KEY (`id_movies`) REFERENCES `Movies`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
