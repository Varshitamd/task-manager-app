import { EntitySchema } from "typeorm";

export const Task = new EntitySchema({
  name: "Task",
  tableName: "tasks",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    title: {
      type: "varchar",
      nullable: false,
    },
    description: {
      type: "text",
      nullable: true,
    },
    startDate: {
      type: "date",
      nullable: false,
    },
    endDate: {
      type: "date",
      nullable: false,
    },
    assignedTo: {
      type: "varchar",
      nullable: false,
    },
    assignedTime: {
      type: "varchar",
      nullable: true,
    },
    assignedByTeam: {
      type: "varchar",
      nullable: true,
    },
    assignedByPerson: {
      type: "varchar",
      nullable: true,
    },
    remarks: {
      type: "text",
      nullable: true,
    },
    status: {
      type: "varchar",
      default: "todo",
    },
    statusHistory: {
      type: "jsonb",         // ✅ Use JSONB to store array of status history
      default: () => "'[]'", // ✅ Default empty array
    },
  },
});
