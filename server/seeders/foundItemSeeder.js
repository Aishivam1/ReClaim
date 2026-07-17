const mongoose = require("mongoose");
const FoundItem = require("../models/FoundItem");

mongoose
  .connect("mongodb://127.0.0.1:27017/reclaim")
  .then(() => {
    console.log("MongoDB Connected");
    seedDatabase();
  })
  .catch((error) => {
    console.log(error);
  });

const categories = [
  {
    category: "Bag",
    titles: ["Blue College Bag", "Black Laptop Bag", "Travel Backpack"],
  },
  {
    category: "Phone",
    titles: ["Samsung Mobile Phone", "iPhone", "OnePlus Phone"],
  },
  {
    category: "Wallet",
    titles: ["Black Leather Wallet", "Brown Wallet"],
  },
  {
    category: "ID Card",
    titles: ["Student ID Card", "College ID Card"],
  },
  {
    category: "Laptop",
    titles: ["HP Laptop", "Dell Laptop"],
  },
  {
    category: "Keys",
    titles: ["Bike Keys", "Locker Keys"],
  },
  {
    category: "Electronics",
    titles: ["Boat Earbuds", "Power Bank", "Smart Watch"],
  },
];

const colors = ["Black", "Blue", "White", "Red", "Grey", "Silver"];

const areas = [
  "Computer Lab",
  "Library",
  "Canteen",
  "Parking",
  "Classroom",
  "Seminar Hall",
];

const statuses = ["FOUND", "VERIFICATION_PENDING", "CLAIMED", "RETURNED"];

const foundItems = [];

for (let i = 1; i <= 100; i++) {
  const randomCategory =
    categories[Math.floor(Math.random() * categories.length)];

  const randomTitle =
    randomCategory.titles[
      Math.floor(Math.random() * randomCategory.titles.length)
    ];
  function randomDate() {
    const start = new Date(2026, 0, 1);
    const end = new Date();

    return new Date(
      start.getTime() + Math.random() * (end.getTime() - start.getTime()),
    );
  }

  foundItems.push({
    category: randomCategory.category,

    title: randomTitle,

    brand: randomCategory.category === "Laptop" ? "HP" : "Unknown",

    color: colors[Math.floor(Math.random() * colors.length)],

    description: `${randomTitle} found in campus`,

    image: null,

    foundArea: areas[Math.floor(Math.random() * areas.length)],

    foundDate: randomDate(),

    foundBy: `S${230100 + i}`,

    claimedBy: null,

    claimedDate: null,

    receivedDate: randomDate(),
    
    receivedBy: "Admin",

    rackNumber: `A-${String(i).padStart(2, "0")}`,

    status: statuses[Math.floor(Math.random() * statuses.length)],
  });
}
async function seedDatabase() {
  try {
    await FoundItem.deleteMany({});
    console.log("Old Found Items Deleted");

    await FoundItem.insertMany(foundItems);
    console.log("Sample Found Items Inserted");

    mongoose.connection.close();
  } catch (error) {
    console.error(error);
    mongoose.connection.close();
  }
}
