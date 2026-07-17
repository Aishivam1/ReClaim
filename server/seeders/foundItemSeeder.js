const mongoose = require("mongoose");
const FoundItem = require("../models/FoundItem");

mongoose.connect("mongodb://127.0.0.1:27017/reclaim");

const foundItems = [
  {
    category: "Bag",
    title: "Blue College Bag",
    brand: "Skybags",
    color: "Blue",
    description: "Blue backpack with three compartments",
    image: "uploads/bag1.jpg",
    foundArea: "Computer Lab",
    foundDate: new Date("2026-07-01"),
    foundBy: "S230145",
    receivedDate: new Date("2026-07-01"),
    receivedBy: "E101",
    rackNumber: "A-01",
    status: "FOUND",
  },
  {
    category: "Wallet",
    title: "Black Leather Wallet",
    brand: "Gucci",
    color: "Black",
    description: "Leather wallet",
    image: "uploads/wallet.jpg",
    foundArea: "Library",
    foundDate: new Date("2026-07-02"),
    foundBy: "S230121",
    receivedDate: new Date("2026-07-02"),
    receivedBy: "E102",
    rackNumber: "A-02",
    status: "FOUND",
  },
  {
    category: "Phone",
    title: "Samsung Galaxy Phone",
    brand: "Samsung",
    color: "Black",
    description: "Android smartphone",
    image: "uploads/phone.jpg",
    foundArea: "Canteen",
    foundDate: new Date("2026-07-03"),
    foundBy: "S230111",
    receivedDate: new Date("2026-07-03"),
    receivedBy: "E103",
    rackNumber: "A-03",
    status: "CLAIMED",
    claimedBy: "S230201",
    claimedDate: new Date("2026-07-05"),
  },
  {
    category: "Laptop",
    title: "HP Laptop",
    brand: "HP",
    color: "Silver",
    description: "15-inch laptop",
    image: "uploads/laptop.jpg",
    foundArea: "Seminar Hall",
    foundDate: new Date("2026-07-04"),
    foundBy: "S230115",
    receivedDate: new Date("2026-07-04"),
    receivedBy: "E101",
    rackNumber: "A-04",
    status: "FOUND",
  },
  {
    category: "Bottle",
    title: "Steel Water Bottle",
    brand: "Milton",
    color: "Silver",
    description: "750ml bottle",
    image: "uploads/bottle.jpg",
    foundArea: "Ground",
    foundDate: new Date("2026-07-05"),
    foundBy: "S230130",
    receivedDate: new Date("2026-07-05"),
    receivedBy: "E104",
    rackNumber: "A-05",
    status: "FOUND",
  },
  {
    category: "ID Card",
    title: "Student ID Card",
    brand: "",
    color: "White",
    description: "University ID Card",
    image: "uploads/idcard.jpg",
    foundArea: "Admin Office",
    foundDate: new Date("2026-07-06"),
    foundBy: "S230150",
    receivedDate: new Date("2026-07-06"),
    receivedBy: "E102",
    rackNumber: "B-01",
    status: "RETURNED",
    claimedBy: "S230333",
    claimedDate: new Date("2026-07-07"),
  },
  {
    category: "Keys",
    title: "Car Keys",
    brand: "Hyundai",
    color: "Black",
    description: "Key with remote",
    image: "uploads/key.jpg",
    foundArea: "Parking",
    foundDate: new Date("2026-07-07"),
    foundBy: "S230122",
    receivedDate: new Date("2026-07-07"),
    receivedBy: "E103",
    rackNumber: "B-02",
    status: "FOUND",
  },
  {
    category: "Electronics",
    title: "Power Bank",
    brand: "Mi",
    color: "Black",
    description: "10000mAh",
    image: "uploads/powerbank.jpg",
    foundArea: "Hostel",
    foundDate: new Date("2026-07-08"),
    foundBy: "S230167",
    receivedDate: new Date("2026-07-08"),
    receivedBy: "E101",
    rackNumber: "B-03",
    status: "FOUND",
  },
  {
    category: "Electronics",
    title: "Wireless Earbuds",
    brand: "Boat",
    color: "White",
    description: "Bluetooth earbuds",
    image: "uploads/earbuds.jpg",
    foundArea: "Library",
    foundDate: new Date("2026-07-09"),
    foundBy: "S230140",
    receivedDate: new Date("2026-07-09"),
    receivedBy: "E102",
    rackNumber: "B-04",
    status: "VERIFICATION_PENDING",
  },
  {
    category: "Watch",
    title: "Digital Wrist Watch",
    brand: "Casio",
    color: "Black",
    description: "Sports watch",
    image: "uploads/watch.jpg",
    foundArea: "Sports Complex",
    foundDate: new Date("2026-07-10"),
    foundBy: "S230160",
    receivedDate: new Date("2026-07-10"),
    receivedBy: "E104",
    rackNumber: "B-05",
    status: "FOUND",
  }
];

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

seedDatabase();