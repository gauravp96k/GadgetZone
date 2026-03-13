import connectDB from "./config/db.js";
import Product from "./models/Product.js";

const products = [
  // 📱 MOBILES
  {
    name: "iPhone 15",
    category: "mobile",
    price: 79999,
    image: "https://www.imagineonline.store/cdn/shop/files/iPhone_15_Pro_Max_Blue_Titanium_PDP_Image_Position-1__en-IN.jpg?v=1759734013&width=1445",
    specs: { ram: "6GB", rom: "128GB", battery: "4200mAh" }
  },
  {
    name: "Redmi Note 13 Pro",
    category: "mobile",
    price: 25999,
    image: "https://manikmobile.com/wp-content/uploads/2024/07/71MGSe0lcML._SL1500_.jpg",
    specs: { ram: "8GB", rom: "256GB", battery: "5100mAh" }
  },

  // 💻 LAPTOPS
  {
    name: "MacBook Air M2",
    category: "laptop",
    price: 114999,
    image: "https://icentralstore.in/wp-content/uploads/2024/07/mba13-m2-midnight-gallery1-202402-scaled.jpg",
    specs: { ram: "16GB", storage: "512GB SSD", speaker: "Stereo" }
  },
  {
    name: "HP Pavilion Gaming",
    category: "laptop",
    price: 72999,
    image: "https://images-cdn.ubuy.co.in/67df83851a8b4a2020098949-hp-pavilion-gaming-laptop-15-6-intel.jpg",
    specs: { ram: "8GB", storage: "512GB SSD", speaker: "B&O Audio" }
  },

  // 🎧 HEADPHONES
  {
    name: "Boat Rockerz 550",
    category: "headphone",
    price: 1999,
    image: "https://aetosdigital.com/wp-content/uploads/2024/05/0cfa4417-0213-4b49-b78e-0ae68aeb7057_992e05f4-0469-450f-9f82-6d69ee099700_600x.webp",
    specs: { type: "Over Ear", battery: "20h", bluetooth: "Yes" }
  },
  {
    name: "JBL Tune 760NC",
    category: "headphone",
    price: 6999,
    image: "https://www.designinfo.in/wp-content/uploads/2023/10/JBL-Tune-760NC-Blue-1.webp",
    specs: { noiseCancellation: "Yes", battery: "35h" }
  },

  // ⌚ SMARTWATCH
  {
    name: "Noise ColorFit Pro 4",
    category: "smartwatch",
    price: 3499,
    image: "https://www.gonoise.com/cdn/shop/products/5_313b194d-4296-4558-9d42-2359b090a4f0_grande.png?v=1669869577",
    specs: { display: "AMOLED", health: "SpO2, HR" }
  },
  {
    name: "Fire-Boltt Visionary",
    category: "smartwatch",
    price: 3999,
    image: "https://www.krishnawatch.com/cdn/shop/files/fire-boltt-visionary-blue_1_360x_c2a8312f-9cb4-4680-b7d0-a973168cf206.webp?v=1740402295",
    specs: { display: "AMOLED", calling: "Bluetooth Calling" }
  },

  // 📷 CAMERA
  {
    name: "Sony Alpha A6400",
    category: "camera",
    price: 88999,
    image: "https://m.media-amazon.com/images/I/61s8hZkonoL._AC_UF1000,1000_QL80_.jpg",
    specs: { megapixel: "24MP", video: "4K" }
  },
  {
    name: "Nikon Z30",
    category: "camera",
    price: 67999,
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Nikon_Z30.jpg",
    specs: { megapixel: "20MP", lens: "Z Mount" }
  }
];

const seedData = async () => {
  await connectDB();
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("Sample Data Inserted 🚀");
  process.exit();
};

seedData();
