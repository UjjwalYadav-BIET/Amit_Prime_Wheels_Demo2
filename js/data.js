// =====================================================
// AMIT PRIME WHEELS - Car Data
// =====================================================

const carData = [
  {
    id: 1,
    name: "Maruti Swift",
    brand: "Maruti",
    category: "Hatchback",
    city: "Delhi",
    pricePerDay: 1200,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ed532?w=600",
    images: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ed532?w=800",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
      "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800"
    ],
    description: "The Maruti Swift is a popular hatchback known for its stylish design, fuel efficiency, and comfortable ride. Perfect for city commutes and short trips.",
    specifications: {
      engine: "1.2L Petrol",
      mileage: "23.76 km/l",
      bootSpace: "260L",
      features: ["Airbags", "ABS", "Power Steering", "AC", "Music System"]
    },
    available: true
  },
  {
    id: 2,
    name: "Hyundai Creta",
    brand: "Hyundai",
    category: "SUV",
    city: "Mumbai",
    pricePerDay: 2500,
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    image: "https://images.unsplash.com/photo-1606416139969-1f18756aa5fc?w=600",
    images: [
      "https://images.unsplash.com/photo-1606416139969-1f18756aa5fc?w=800",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
    ],
    description: "The Hyundai Creta is a premium SUV with a bold design, spacious interior, and advanced features. Ideal for family trips and long journeys.",
    specifications: {
      engine: "1.5L Petrol",
      mileage: "16.76 km/l",
      bootSpace: "433L",
      features: ["6 Airbags", "ESC", "Panoramic Sunroof", "Wireless Charging", "ADAS"]
    },
    available: true
  },
  {
    id: 3,
    name: "Mahindra Thar",
    brand: "Mahindra",
    category: "SUV",
    city: "Bangalore",
    pricePerDay: 4500,
    fuelType: "Diesel",
    transmission: "Manual",
    seats: 4,
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600",
    images: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800",
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800",
      "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?w=800"
    ],
    description: "The Mahindra Thar is a rugged off-road SUV built for adventure. With its powerful engine and 4x4 capability, it's perfect for thrill-seekers.",
    specifications: {
      engine: "2.2L Diesel",
      mileage: "14.6 km/l",
      bootSpace: "600L",
      features: ["4x4", "Hard Top", "Adventure Pack", "Alloy Wheels", "Roll Cage"]
    },
    available: true
  },
  {
    id: 4,
    name: "Toyota Innova Crysta",
    brand: "Toyota",
    category: "MUV",
    city: "Hyderabad",
    pricePerDay: 3500,
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 7,
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800"
    ],
    description: "The Toyota Innova Crysta is a premium MUV known for its reliability, comfort, and spacious cabin. Perfect for large families and business travel.",
    specifications: {
      engine: "2.4L Diesel",
      mileage: "14.02 km/l",
      bootSpace: "300L",
      features: ["7 Seats", "Captain Seats", "Premium Audio", "Navigation", "Leather Seats"]
    },
    available: true
  },
  {
    id: 5,
    name: "Honda City",
    brand: "Honda",
    category: "Sedan",
    city: "Chennai",
    pricePerDay: 2000,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600",
    images: [
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
      "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800"
    ],
    description: "The Honda City is a premium sedan with a perfect blend of style, comfort, and performance. Great for professionals and family use.",
    specifications: {
      engine: "1.5L Petrol",
      mileage: "17.8 km/l",
      bootSpace: "506L",
      features: ["LED Headlights", "Sunroof", "Lane Watch Camera", "Wireless Charger"]
    },
    available: true
  },
  {
    id: 6,
    name: "Kia Seltos",
    brand: "Kia",
    category: "SUV",
    city: "Kolkata",
    pricePerDay: 2200,
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    image: "https://images.unsplash.com/photo-1606416139969-1f18756aa5fc?w=600",
    images: [
      "https://images.unsplash.com/photo-1606416139969-1f18756aa5fc?w=800",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800"
    ],
    description: "The Kia Seltos is a feature-rich SUV with stunning looks and powerful performance. Offers premium interior and latest technology.",
    specifications: {
      engine: "1.5L Petrol",
      mileage: "16.8 km/l",
      bootSpace: "433L",
      features: ["Bose Audio", "UVO Connect", "Panoramic Sunroof", "360 Camera"]
    },
    available: true
  },
  {
    id: 7,
    name: "Tata Nexon",
    brand: "Tata",
    category: "SUV",
    city: "Lucknow",
    pricePerDay: 1800,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600",
    images: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800",
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800",
      "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?w=800"
    ],
    description: "The Tata Nexon is a compact SUV with a 5-star safety rating, modern features, and aggressive styling. Great value for money.",
    specifications: {
      engine: "1.2L Petrol",
      mileage: "17.44 km/l",
      bootSpace: "350L",
      features: ["5-Star Safety", "Sunroof", "Connected Car Tech", "Air Purifier"]
    },
    available: true
  },
  {
    id: 8,
    name: "BMW 3 Series",
    brand: "BMW",
    category: "Luxury",
    city: "Delhi",
    pricePerDay: 8000,
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800",
      "https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?w=800"
    ],
    description: "The BMW 3 Series is the ultimate luxury sedan with powerful performance, premium interior, and cutting-edge technology.",
    specifications: {
      engine: "2.0L Turbo Petrol",
      mileage: "15.39 km/l",
      bootSpace: "480L",
      features: ["iDrive System", "Ambient Lighting", "Sport Seats", "Wireless Charging"]
    },
    available: true
  },
  {
    id: 9,
    name: "Mercedes-Benz C-Class",
    brand: "Mercedes",
    category: "Luxury",
    city: "Mumbai",
    pricePerDay: 9000,
    fuelType: "Petrol",
    transmission: "Automatic",
    seats: 5,
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600",
    images: [
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
      "https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?w=800"
    ],
    description: "The Mercedes-Benz C-Class represents the pinnacle of luxury and sophistication. Experience unmatched comfort and performance.",
    specifications: {
      engine: "1.5L Turbo Petrol",
      mileage: "14.53 km/l",
      bootSpace: "455L",
      features: ["MBUX System", "Burmester Audio", "Adaptive Suspension", "360 Camera"]
    },
    available: true
  },
  {
    id: 10,
    name: "Audi A4",
    brand: "Audi",
    category: "Luxury",
    city: "Bangalore",
    pricePerDay: 7500,
    fuelType: "Diesel",
    transmission: "Automatic",
    seats: 5,
    image: "https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?w=600",
    images: [
      "https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?w=800",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800"
    ],
    description: "The Audi A4 is a premium luxury sedan with iconic design, advanced technology, and superior driving dynamics.",
    specifications: {
      engine: "2.0L TDI",
      mileage: "17.09 km/l",
      bootSpace: "460L",
      features: ["Virtual Cockpit", "MMI Navigation", "Matrix LED", "Bang & Olufsen Sound"]
    },
    available: true
  },
  {
    id: 11,
    name: "Renault Kiger",
    brand: "Renault",
    category: "SUV",
    city: "Chennai",
    pricePerDay: 1500,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600",
    images: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800",
      "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?w=800"
    ],
    description: "The Renault Kiger is a compact SUV with bold styling, spacious cabin, and excellent value proposition.",
    specifications: {
      engine: "1.0L Turbo",
      mileage: "20.0 km/l",
      bootSpace: "405L",
      features: ["Wireless Charging", "Wireless Android Auto", "Multi-Sense Drive Modes"]
    },
    available: true
  },
  {
    id: 12,
    name: "Nissan Magnite",
    brand: "Nissan",
    category: "SUV",
    city: "Kolkata",
    pricePerDay: 1400,
    fuelType: "Petrol",
    transmission: "Manual",
    seats: 5,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?w=600",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?w=800",
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800"
    ],
    description: "The Nissan Magnite is a feature-packed SUV with premium design and competitive pricing.",
    specifications: {
      engine: "1.0L Turbo",
      mileage: "18.75 km/l",
      bootSpace: "336L",
      features: ["360 Camera", "Wireless Charger", "Arkamys Sound", "Air Purifier"]
    },
    available: true
  }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { carData };
}
