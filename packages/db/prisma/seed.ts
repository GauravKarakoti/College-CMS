
import { db } from "../prisma/db";

// Seed admin, student, one course, and one purchase
async function main() {
  const adminEmail = "admin@collegecms.com";
  const adminPhone = "8888888888";

  const email = "student@collegecms.com";
  const phone = "9999999999";
  const slug = "super-30";

  // Find or create admin
  let admin = await db.orm.public.User
    .where({ email: adminEmail })
    .first();

  if (!admin) {
    admin = await db.orm.public.User.create({
      email: adminEmail,
      phone: adminPhone,
      password: "hashed_admin_password",
      role: "ADMIN",
    });
  }

  // Find or create student
  let user = await db.orm.public.User
    .where({ email })
    .first();

  if (!user) {
    user = await db.orm.public.User.create({
      email,
      phone,
      password: "hashed_seed_password",
    });
  }

  // Find or create course
  let course = await db.orm.public.Course
    .where({ slug })
    .first();

  if (!course) {
    course = await db.orm.public.Course.create({
      title: "Super 30",
      slug,
      calendarNotionId: "seed-notion-calendar-id",
    });
  }

  // Find or create purchase
  const existingPurchase = await db.orm.public.Purchases
    .where({
      userId: user.id,
      courseId: course.id,
    })
    .first();

  if (!existingPurchase) {
    await db.orm.public.Purchases.create({
      userId: user.id,
      courseId: course.id,
    });
  }

  console.log("Seed completed!");
  console.log({ admin, user, course });
}

main().catch(console.error);
