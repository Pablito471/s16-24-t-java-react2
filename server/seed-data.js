const {
  sequelize,
  Address,
  ProfileImage,
  PersonalInfo,
  Employee,
  User,
  Customer,
  Complex,
  Membership,
  WorkoutSession,
} = require("./src/models");
const bcrypt = require("bcryptjs");

const seedData = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection established.");

    await sequelize.sync({ alter: true });

    // ============ ADDRESSES ============
    const addresses = await Address.bulkCreate([
      {
        country: "Argentina",
        city: "Buenos Aires",
        state: "CABA",
        postalCode: "1001",
        street: "Av. Corrientes",
        streetNumber: "1234",
      },
      {
        country: "Argentina",
        city: "Buenos Aires",
        state: "CABA",
        postalCode: "1002",
        street: "Av. Santa Fe",
        streetNumber: "2500",
      },
      {
        country: "Argentina",
        city: "Córdoba",
        state: "Córdoba",
        postalCode: "5000",
        street: "Av. Colón",
        streetNumber: "500",
      },
      {
        country: "Argentina",
        city: "Rosario",
        state: "Santa Fe",
        postalCode: "2000",
        street: "Bv. Oroño",
        streetNumber: "1000",
      },
      {
        country: "Argentina",
        city: "Mendoza",
        state: "Mendoza",
        postalCode: "5500",
        street: "Av. San Martín",
        streetNumber: "750",
      },
      {
        country: "Argentina",
        city: "Buenos Aires",
        state: "CABA",
        postalCode: "1003",
        street: "Av. Callao",
        streetNumber: "100",
      },
      {
        country: "Argentina",
        city: "Buenos Aires",
        state: "CABA",
        postalCode: "1004",
        street: "Av. Rivadavia",
        streetNumber: "3000",
      },
      {
        country: "Argentina",
        city: "La Plata",
        state: "Buenos Aires",
        postalCode: "1900",
        street: "Calle 7",
        streetNumber: "1500",
      },
      {
        country: "Argentina",
        city: "Mar del Plata",
        state: "Buenos Aires",
        postalCode: "7600",
        street: "Av. Colón",
        streetNumber: "2000",
      },
      {
        country: "Argentina",
        city: "Tucumán",
        state: "Tucumán",
        postalCode: "4000",
        street: "Av. Mate de Luna",
        streetNumber: "300",
      },
    ]);
    console.log("✅ Addresses created:", addresses.length);

    // ============ PROFILE IMAGES ============
    const profileImages = await ProfileImage.bulkCreate([
      {
        filename: "avatar1.jpg",
        url: "https://randomuser.me/api/portraits/men/1.jpg",
        mimeType: "image/jpeg",
      },
      {
        filename: "avatar2.jpg",
        url: "https://randomuser.me/api/portraits/women/1.jpg",
        mimeType: "image/jpeg",
      },
      {
        filename: "avatar3.jpg",
        url: "https://randomuser.me/api/portraits/men/2.jpg",
        mimeType: "image/jpeg",
      },
      {
        filename: "avatar4.jpg",
        url: "https://randomuser.me/api/portraits/women/2.jpg",
        mimeType: "image/jpeg",
      },
      {
        filename: "avatar5.jpg",
        url: "https://randomuser.me/api/portraits/men/3.jpg",
        mimeType: "image/jpeg",
      },
      {
        filename: "avatar6.jpg",
        url: "https://randomuser.me/api/portraits/women/3.jpg",
        mimeType: "image/jpeg",
      },
      {
        filename: "avatar7.jpg",
        url: "https://randomuser.me/api/portraits/men/4.jpg",
        mimeType: "image/jpeg",
      },
      {
        filename: "avatar8.jpg",
        url: "https://randomuser.me/api/portraits/women/4.jpg",
        mimeType: "image/jpeg",
      },
    ]);
    console.log("✅ Profile images created:", profileImages.length);

    // ============ PERSONAL INFO FOR EMPLOYEES ============
    const employeePersonalInfos = await PersonalInfo.bulkCreate([
      {
        firstName: "Carlos",
        lastName: "González",
        phoneNumber: "+54 11 5555-1001",
        email: "carlos.gonzalez@sportify.com",
        dni: "30123456",
        birthDate: "1985-03-15",
        startDate: "2020-01-15",
        addressId: addresses[0].id,
        imageId: profileImages[0].id,
      },
      {
        firstName: "María",
        lastName: "López",
        phoneNumber: "+54 11 5555-1002",
        email: "maria.lopez@sportify.com",
        dni: "32456789",
        birthDate: "1990-07-22",
        startDate: "2021-03-01",
        addressId: addresses[1].id,
        imageId: profileImages[1].id,
      },
      {
        firstName: "Juan",
        lastName: "Martínez",
        phoneNumber: "+54 11 5555-1003",
        email: "juan.martinez@sportify.com",
        dni: "28987654",
        birthDate: "1982-11-10",
        startDate: "2019-06-15",
        addressId: addresses[2].id,
        imageId: profileImages[2].id,
      },
      {
        firstName: "Laura",
        lastName: "Fernández",
        phoneNumber: "+54 11 5555-1004",
        email: "laura.fernandez@sportify.com",
        dni: "35678901",
        birthDate: "1995-01-28",
        startDate: "2022-02-01",
        addressId: addresses[3].id,
        imageId: profileImages[3].id,
      },
      {
        firstName: "Diego",
        lastName: "Rodríguez",
        phoneNumber: "+54 11 5555-1005",
        email: "diego.rodriguez@sportify.com",
        dni: "29345678",
        birthDate: "1988-09-05",
        startDate: "2020-08-01",
        addressId: addresses[4].id,
        imageId: profileImages[4].id,
      },
    ]);
    console.log(
      "✅ Employee personal infos created:",
      employeePersonalInfos.length,
    );

    // ============ EMPLOYEES ============
    const employees = await Employee.bulkCreate([
      {
        status: true,
        salary: 85000.0,
        staffType: "MANAGER",
        personalInfoId: employeePersonalInfos[0].id,
      },
      {
        status: true,
        salary: 65000.0,
        staffType: "TRAINER",
        personalInfoId: employeePersonalInfos[1].id,
      },
      {
        status: true,
        salary: 55000.0,
        staffType: "RECEPTIONIST",
        personalInfoId: employeePersonalInfos[2].id,
      },
      {
        status: true,
        salary: 70000.0,
        staffType: "TRAINER",
        personalInfoId: employeePersonalInfos[3].id,
      },
      {
        status: false,
        salary: 45000.0,
        staffType: "MAINTENANCE",
        personalInfoId: employeePersonalInfos[4].id,
      },
    ]);
    console.log("✅ Employees created:", employees.length);

    // ============ USERS FOR EMPLOYEES ============
    const hashedPassword = await bcrypt.hash("password123", 10);
    const users = await User.bulkCreate([
      {
        password: hashedPassword,
        role: "MANAGER",
        employeeId: employees[0].id,
      },
      {
        password: hashedPassword,
        role: "EMPLOYEE",
        employeeId: employees[1].id,
      },
      {
        password: hashedPassword,
        role: "EMPLOYEE",
        employeeId: employees[2].id,
      },
      {
        password: hashedPassword,
        role: "EMPLOYEE",
        employeeId: employees[3].id,
      },
    ]);
    console.log("✅ Users created:", users.length);

    // ============ PERSONAL INFO FOR CUSTOMERS ============
    const customerPersonalInfos = await PersonalInfo.bulkCreate([
      {
        firstName: "Alejandro",
        lastName: "Pérez",
        phoneNumber: "+54 11 5555-2001",
        email: "alejandro.perez@gmail.com",
        dni: "40123456",
        birthDate: "1998-04-12",
        startDate: "2023-01-10",
        addressId: addresses[5].id,
        imageId: profileImages[5].id,
      },
      {
        firstName: "Sofía",
        lastName: "García",
        phoneNumber: "+54 11 5555-2002",
        email: "sofia.garcia@gmail.com",
        dni: "41234567",
        birthDate: "2000-08-25",
        startDate: "2023-02-15",
        addressId: addresses[6].id,
        imageId: profileImages[6].id,
      },
      {
        firstName: "Martín",
        lastName: "Sánchez",
        phoneNumber: "+54 11 5555-2003",
        email: "martin.sanchez@gmail.com",
        dni: "38345678",
        birthDate: "1992-12-03",
        startDate: "2022-11-01",
        addressId: addresses[7].id,
        imageId: profileImages[7].id,
      },
      {
        firstName: "Valentina",
        lastName: "Romero",
        phoneNumber: "+54 11 5555-2004",
        email: "valentina.romero@gmail.com",
        dni: "42456789",
        birthDate: "2001-06-18",
        startDate: "2023-03-20",
        addressId: addresses[8].id,
      },
      {
        firstName: "Nicolás",
        lastName: "Torres",
        phoneNumber: "+54 11 5555-2005",
        email: "nicolas.torres@gmail.com",
        dni: "39567890",
        birthDate: "1995-02-28",
        startDate: "2022-09-05",
        addressId: addresses[9].id,
      },
      {
        firstName: "Camila",
        lastName: "Díaz",
        phoneNumber: "+54 11 5555-2006",
        email: "camila.diaz@gmail.com",
        dni: "43678901",
        birthDate: "2002-10-14",
        startDate: "2023-04-01",
        addressId: addresses[0].id,
      },
      {
        firstName: "Tomás",
        lastName: "Ruiz",
        phoneNumber: "+54 11 5555-2007",
        email: "tomas.ruiz@gmail.com",
        dni: "37789012",
        birthDate: "1990-05-22",
        startDate: "2022-07-15",
        addressId: addresses[1].id,
      },
      {
        firstName: "Lucía",
        lastName: "Morales",
        phoneNumber: "+54 11 5555-2008",
        email: "lucia.morales@gmail.com",
        dni: "44890123",
        birthDate: "2003-01-09",
        startDate: "2023-05-10",
        addressId: addresses[2].id,
      },
    ]);
    console.log(
      "✅ Customer personal infos created:",
      customerPersonalInfos.length,
    );

    // ============ CUSTOMERS ============
    const customers = await Customer.bulkCreate([
      {
        status: true,
        sports: "Gym, Crossfit",
        personalInfoId: customerPersonalInfos[0].id,
      },
      {
        status: true,
        sports: "Yoga, Pilates",
        personalInfoId: customerPersonalInfos[1].id,
      },
      {
        status: true,
        sports: "Gym, Boxing",
        personalInfoId: customerPersonalInfos[2].id,
      },
      {
        status: true,
        sports: "Swimming, Gym",
        personalInfoId: customerPersonalInfos[3].id,
      },
      {
        status: false,
        sports: "Crossfit",
        personalInfoId: customerPersonalInfos[4].id,
      },
      {
        status: true,
        sports: "Yoga, Meditation",
        personalInfoId: customerPersonalInfos[5].id,
      },
      {
        status: true,
        sports: "Gym, Running",
        personalInfoId: customerPersonalInfos[6].id,
      },
      {
        status: true,
        sports: "Pilates, Stretching",
        personalInfoId: customerPersonalInfos[7].id,
      },
    ]);
    console.log("✅ Customers created:", customers.length);

    // ============ COMPLEXES ============
    const complexAddresses = await Address.bulkCreate([
      {
        country: "Argentina",
        city: "Buenos Aires",
        state: "CABA",
        postalCode: "1010",
        street: "Av. Libertador",
        streetNumber: "5000",
      },
      {
        country: "Argentina",
        city: "Buenos Aires",
        state: "CABA",
        postalCode: "1020",
        street: "Av. del Libertador",
        streetNumber: "8000",
      },
      {
        country: "Argentina",
        city: "Córdoba",
        state: "Córdoba",
        postalCode: "5010",
        street: "Av. Vélez Sársfield",
        streetNumber: "1200",
      },
    ]);

    const complexes = await Complex.bulkCreate([
      {
        title: "Sportify Central",
        apertureDate: "2018-03-01",
        phoneNumber: "+54 11 4444-0001",
        cuit: "30-71234567-0",
        addressId: complexAddresses[0].id,
      },
      {
        title: "Sportify Norte",
        apertureDate: "2020-06-15",
        phoneNumber: "+54 11 4444-0002",
        cuit: "30-71234568-0",
        addressId: complexAddresses[1].id,
      },
      {
        title: "Sportify Córdoba",
        apertureDate: "2022-01-10",
        phoneNumber: "+54 351 4444-0003",
        cuit: "30-71234569-0",
        addressId: complexAddresses[2].id,
      },
    ]);
    console.log("✅ Complexes created:", complexes.length);

    // ============ MEMBERSHIPS ============
    const memberships = await Membership.bulkCreate([
      {
        startDate: "2023-01-10",
        endDate: "2024-01-10",
        membershipType: "PREMIUM",
        customerId: customers[0].id,
      },
      {
        startDate: "2023-02-15",
        endDate: "2024-02-15",
        membershipType: "STANDARD",
        customerId: customers[1].id,
      },
      {
        startDate: "2022-11-01",
        endDate: "2023-11-01",
        membershipType: "VIP",
        customerId: customers[2].id,
      },
      {
        startDate: "2023-03-20",
        endDate: "2024-03-20",
        membershipType: "BASIC",
        customerId: customers[3].id,
      },
      {
        startDate: "2022-09-05",
        endDate: "2023-09-05",
        membershipType: "STANDARD",
        customerId: customers[4].id,
      },
      {
        startDate: "2023-04-01",
        endDate: "2024-04-01",
        membershipType: "PREMIUM",
        customerId: customers[5].id,
      },
      {
        startDate: "2022-07-15",
        endDate: "2023-07-15",
        membershipType: "VIP",
        customerId: customers[6].id,
      },
      {
        startDate: "2023-05-10",
        endDate: "2024-05-10",
        membershipType: "BASIC",
        customerId: customers[7].id,
      },
    ]);
    console.log("✅ Memberships created:", memberships.length);

    // ============ WORKOUT SESSIONS ============
    const workoutSessions = await WorkoutSession.bulkCreate([
      // Complex 1 - Sportify Central
      {
        startTime: "07:00",
        endTime: "08:00",
        activityName: "Yoga Matutino",
        dayOfWeek: 1,
        color: "#4CAF50",
        complexId: complexes[0].id,
      },
      {
        startTime: "08:30",
        endTime: "09:30",
        activityName: "Crossfit",
        dayOfWeek: 1,
        color: "#F44336",
        complexId: complexes[0].id,
      },
      {
        startTime: "10:00",
        endTime: "11:00",
        activityName: "Pilates",
        dayOfWeek: 1,
        color: "#9C27B0",
        complexId: complexes[0].id,
      },
      {
        startTime: "17:00",
        endTime: "18:00",
        activityName: "Spinning",
        dayOfWeek: 1,
        color: "#FF9800",
        complexId: complexes[0].id,
      },
      {
        startTime: "18:30",
        endTime: "19:30",
        activityName: "Boxing",
        dayOfWeek: 1,
        color: "#E91E63",
        complexId: complexes[0].id,
      },

      {
        startTime: "07:00",
        endTime: "08:00",
        activityName: "Funcional",
        dayOfWeek: 2,
        color: "#2196F3",
        complexId: complexes[0].id,
      },
      {
        startTime: "09:00",
        endTime: "10:00",
        activityName: "Zumba",
        dayOfWeek: 2,
        color: "#FF5722",
        complexId: complexes[0].id,
      },
      {
        startTime: "18:00",
        endTime: "19:00",
        activityName: "Crossfit",
        dayOfWeek: 2,
        color: "#F44336",
        complexId: complexes[0].id,
      },

      {
        startTime: "07:00",
        endTime: "08:00",
        activityName: "Yoga",
        dayOfWeek: 3,
        color: "#4CAF50",
        complexId: complexes[0].id,
      },
      {
        startTime: "17:00",
        endTime: "18:00",
        activityName: "GAP",
        dayOfWeek: 3,
        color: "#673AB7",
        complexId: complexes[0].id,
      },
      {
        startTime: "19:00",
        endTime: "20:00",
        activityName: "Body Combat",
        dayOfWeek: 3,
        color: "#795548",
        complexId: complexes[0].id,
      },

      {
        startTime: "08:00",
        endTime: "09:00",
        activityName: "Pilates",
        dayOfWeek: 4,
        color: "#9C27B0",
        complexId: complexes[0].id,
      },
      {
        startTime: "18:00",
        endTime: "19:00",
        activityName: "Spinning",
        dayOfWeek: 4,
        color: "#FF9800",
        complexId: complexes[0].id,
      },

      {
        startTime: "07:00",
        endTime: "08:00",
        activityName: "Crossfit",
        dayOfWeek: 5,
        color: "#F44336",
        complexId: complexes[0].id,
      },
      {
        startTime: "10:00",
        endTime: "11:00",
        activityName: "Stretching",
        dayOfWeek: 5,
        color: "#00BCD4",
        complexId: complexes[0].id,
      },
      {
        startTime: "17:00",
        endTime: "18:00",
        activityName: "Boxing",
        dayOfWeek: 5,
        color: "#E91E63",
        complexId: complexes[0].id,
      },

      // Complex 2 - Sportify Norte
      {
        startTime: "08:00",
        endTime: "09:00",
        activityName: "Yoga",
        dayOfWeek: 1,
        color: "#4CAF50",
        complexId: complexes[1].id,
      },
      {
        startTime: "10:00",
        endTime: "11:00",
        activityName: "Funcional",
        dayOfWeek: 1,
        color: "#2196F3",
        complexId: complexes[1].id,
      },
      {
        startTime: "18:00",
        endTime: "19:00",
        activityName: "Spinning",
        dayOfWeek: 1,
        color: "#FF9800",
        complexId: complexes[1].id,
      },

      {
        startTime: "09:00",
        endTime: "10:00",
        activityName: "Pilates",
        dayOfWeek: 3,
        color: "#9C27B0",
        complexId: complexes[1].id,
      },
      {
        startTime: "17:00",
        endTime: "18:00",
        activityName: "Crossfit",
        dayOfWeek: 3,
        color: "#F44336",
        complexId: complexes[1].id,
      },

      {
        startTime: "08:00",
        endTime: "09:00",
        activityName: "Zumba",
        dayOfWeek: 5,
        color: "#FF5722",
        complexId: complexes[1].id,
      },
      {
        startTime: "18:00",
        endTime: "19:00",
        activityName: "Body Pump",
        dayOfWeek: 5,
        color: "#3F51B5",
        complexId: complexes[1].id,
      },

      // Complex 3 - Sportify Córdoba
      {
        startTime: "07:30",
        endTime: "08:30",
        activityName: "Yoga",
        dayOfWeek: 1,
        color: "#4CAF50",
        complexId: complexes[2].id,
      },
      {
        startTime: "18:30",
        endTime: "19:30",
        activityName: "Crossfit",
        dayOfWeek: 1,
        color: "#F44336",
        complexId: complexes[2].id,
      },

      {
        startTime: "09:00",
        endTime: "10:00",
        activityName: "Funcional",
        dayOfWeek: 2,
        color: "#2196F3",
        complexId: complexes[2].id,
      },
      {
        startTime: "19:00",
        endTime: "20:00",
        activityName: "Boxing",
        dayOfWeek: 2,
        color: "#E91E63",
        complexId: complexes[2].id,
      },

      {
        startTime: "08:00",
        endTime: "09:00",
        activityName: "Pilates",
        dayOfWeek: 4,
        color: "#9C27B0",
        complexId: complexes[2].id,
      },
      {
        startTime: "17:30",
        endTime: "18:30",
        activityName: "Spinning",
        dayOfWeek: 4,
        color: "#FF9800",
        complexId: complexes[2].id,
      },
    ]);
    console.log("✅ Workout sessions created:", workoutSessions.length);

    console.log("\n🎉 ========================================");
    console.log("   SEED DATA COMPLETED SUCCESSFULLY!");
    console.log("========================================\n");
    console.log("📊 Summary:");
    console.log(
      `   - Addresses: ${addresses.length + complexAddresses.length}`,
    );
    console.log(`   - Profile Images: ${profileImages.length}`);
    console.log(`   - Employees: ${employees.length}`);
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Customers: ${customers.length}`);
    console.log(`   - Complexes: ${complexes.length}`);
    console.log(`   - Memberships: ${memberships.length}`);
    console.log(`   - Workout Sessions: ${workoutSessions.length}`);
    console.log("\n🔐 User credentials (all use password: password123):");
    console.log("   - carlos.gonzalez@sportify.com (MANAGER)");
    console.log("   - maria.lopez@sportify.com (EMPLOYEE/TRAINER)");
    console.log("   - juan.martinez@sportify.com (EMPLOYEE/RECEPTIONIST)");
    console.log("   - laura.fernandez@sportify.com (EMPLOYEE/TRAINER)");
    console.log("\n   Admin user: admin@sportify.com / admin123\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
