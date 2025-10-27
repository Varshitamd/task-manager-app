export class AddTaskExtraFields1698450000000 {
  name = 'AddTaskExtraFields1698450000000'
  async up(queryRunner) {
    await queryRunner.query(`ALTER TABLE "tasks" ADD COLUMN IF NOT EXISTS "assignedTime" character varying`);
    await queryRunner.query(`ALTER TABLE "tasks" ADD COLUMN IF NOT EXISTS "assignedByTeam" character varying`);
    await queryRunner.query(`ALTER TABLE "tasks" ADD COLUMN IF NOT EXISTS "assignedByPerson" character varying`);
    await queryRunner.query(`ALTER TABLE "tasks" ADD COLUMN IF NOT EXISTS "remarks" text`);
  }
  async down(queryRunner) {
    await queryRunner.query(`ALTER TABLE "tasks" DROP COLUMN IF EXISTS "remarks"`);
    await queryRunner.query(`ALTER TABLE "tasks" DROP COLUMN IF EXISTS "assignedByPerson"`);
    await queryRunner.query(`ALTER TABLE "tasks" DROP COLUMN IF EXISTS "assignedByTeam"`);
    await queryRunner.query(`ALTER TABLE "tasks" DROP COLUMN IF EXISTS "assignedTime"`);
  }
}

export default AddTaskExtraFields1698450000000;
