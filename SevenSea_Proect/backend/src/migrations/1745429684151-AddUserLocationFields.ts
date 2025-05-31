import { MigrationInterface, QueryRunner } from "typeorm"

export class AddUserLocationFields1745429684151 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "user"
            ADD COLUMN "latitude" float,
            ADD COLUMN "longitude" float,
            ADD COLUMN "lastLocationUpdate" timestamp,
            ADD COLUMN "isOnline" boolean NOT NULL DEFAULT false,
            ADD COLUMN "locationTrackingEnabled" boolean NOT NULL DEFAULT false
        `)
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "user"
            DROP COLUMN "latitude",
            DROP COLUMN "longitude",
            DROP COLUMN "lastLocationUpdate",
            DROP COLUMN "isOnline",
            DROP COLUMN "locationTrackingEnabled"
        `)
    }
} 