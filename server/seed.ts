import { database } from "./database";

export function seedDatabase(): void {
  const existingUsers = database.users.getAll();
  if (existingUsers.length > 0) {
    return;
  }

  database.users.create({
    name: "Admin User",
    email: "admin@timeoff.com",
    password: "admin123",
    role: "admin",
    isApproved: true,
  });

  database.users.create({
    name: "Manager User",
    email: "manager@timeoff.com",
    password: "manager123",
    role: "manager",
    isApproved: true,
  });

  database.users.create({
    name: "Employee User",
    email: "employee@timeoff.com",
    password: "employee123",
    role: "employee",
    isApproved: true,
  });

  database.users.create({
    name: "Pending User",
    email: "pending@timeoff.com",
    password: "pending123",
    role: "employee",
    isApproved: false,
  });
}
