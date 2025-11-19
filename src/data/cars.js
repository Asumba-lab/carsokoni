const cars = [
  {
    id: 'car_001',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2022,
    price: 2200000,
    category: 'Sedan',
    images: [
      'https://source.unsplash.com/800x600/?toyota,corolla&sig=1',
      'https://source.unsplash.com/800x600/?toyota,corolla,front&sig=2',
      'https://source.unsplash.com/800x600/?toyota,corolla,interior&sig=3',
      'https://source.unsplash.com/800x600/?toyota,corolla,back&sig=4'
    ],
    thumbnail: 'https://source.unsplash.com/400x300/?toyota,corolla&sig=0',
    specifications: { engine: '1.8L 4-Cylinder', transmission: 'CVT', fuelType: 'Petrol', mileage: '16 km/l', seatingCapacity: 5, color: 'White' },
    features: ['Air Conditioning', 'Power Steering', 'ABS', 'Airbags'],
    description: 'Reliable compact sedan popular in Kenya.',
    inStock: true,
    rating: 4.4
  },
  {
    id: 'car_002',
    brand: 'Nissan',
    model: 'X-Trail',
    year: 2021,
    price: 3500000,
    category: 'SUV',
    images: [
      'https://source.unsplash.com/800x600/?nissan,xtrail&sig=11',
      'https://source.unsplash.com/800x600/?nissan,xtrail,front&sig=12',
      'https://source.unsplash.com/800x600/?nissan,xtrail,interior&sig=13',
      'https://source.unsplash.com/800x600/?nissan,xtrail,back&sig=14'
    ],
    thumbnail: 'https://source.unsplash.com/400x300/?nissan,xtrail&sig=10',
    specifications: { engine: '2.0L', transmission: 'Automatic', fuelType: 'Petrol', mileage: '12 km/l', seatingCapacity: 5, color: 'Silver' },
    features: ['4WD', 'Sunroof', 'ABS', 'Airbags'],
    description: 'Comfortable family SUV.',
    inStock: true,
    rating: 4.2
  },
  // ... add 18 more entries programmatically for brevity
]

// generate additional cars to reach ~60 using Kenya-popular models
const kenyanModels = [
  { brand: 'Toyota', model: 'Probox', category: 'Wagon' },
  { brand: 'Toyota', model: 'Fielder', category: 'Wagon' },
  { brand: 'Toyota', model: 'Premio', category: 'Sedan' },
  { brand: 'Toyota', model: 'Axio', category: 'Sedan' },
  { brand: 'Toyota', model: 'RAV4', category: 'SUV' },
  { brand: 'Toyota', model: 'Harrier', category: 'SUV' },
  { brand: 'Toyota', model: 'Noah', category: 'Van' },
  { brand: 'Toyota', model: 'Voxy', category: 'Van' },
  { brand: 'Toyota', model: 'Hilux', category: 'Pickup' },
  { brand: 'Toyota', model: 'Land Cruiser Prado', category: 'SUV' },
  { brand: 'Nissan', model: 'Note', category: 'Hatchback' },
  { brand: 'Nissan', model: 'AD Van', category: 'Wagon' },
  { brand: 'Nissan', model: 'Juke', category: 'SUV' },
  { brand: 'Nissan', model: 'X-Trail', category: 'SUV' },
  { brand: 'Mazda', model: 'Demio', category: 'Hatchback' },
  { brand: 'Mazda', model: 'Axela', category: 'Sedan' },
  { brand: 'Mazda', model: 'CX-5', category: 'SUV' },
  { brand: 'Honda', model: 'Fit', category: 'Hatchback' },
  { brand: 'Honda', model: 'Vezel', category: 'SUV' },
  { brand: 'Honda', model: 'CR-V', category: 'SUV' },
  { brand: 'Subaru', model: 'Forester', category: 'SUV' },
  { brand: 'Subaru', model: 'Outback', category: 'Wagon' },
  { brand: 'Subaru', model: 'Impreza', category: 'Sedan' },
  { brand: 'Subaru', model: 'Legacy', category: 'Sedan' },
  { brand: 'Mitsubishi', model: 'Outlander', category: 'SUV' },
  { brand: 'Mitsubishi', model: 'Pajero', category: 'SUV' },
  { brand: 'Mitsubishi', model: 'Lancer', category: 'Sedan' },
  { brand: 'Suzuki', model: 'Swift', category: 'Hatchback' },
  { brand: 'Suzuki', model: 'Alto', category: 'Hatchback' },
  { brand: 'Isuzu', model: 'D-Max', category: 'Pickup' },
  { brand: 'Ford', model: 'Ranger', category: 'Pickup' },
  { brand: 'BMW', model: '3 Series', category: 'Luxury' },
  { brand: 'Mercedes', model: 'C-Class', category: 'Luxury' },
  { brand: 'Hyundai', model: 'Tucson', category: 'SUV' },
  { brand: 'Kia', model: 'Sportage', category: 'SUV' },
  { brand: 'Toyota', model: 'Auris', category: 'Hatchback' },
  { brand: 'Toyota', model: 'Wish', category: 'Wagon' }
]

const baseByCategory = {
  Hatchback: 900000,
  Sedan: 1500000,
  Wagon: 1300000,
  SUV: 2500000,
  Pickup: 2800000,
  Van: 1800000,
  Luxury: 4000000
}

for (let i = 3; i <= 60; i++) {
  const m = kenyanModels[(i - 3) % kenyanModels.length]
  const q = `${m.brand},${m.model.replace(/\s+/g, ',')}`
  const year = 2011 + (i % 14)
  const price = baseByCategory[m.category] + (i % 10) * 120000
  const engineLiters = (1.3 + (i % 8) * 0.2).toFixed(1)
  cars.push({
    id: `car_${String(i).padStart(3, '0')}`,
    brand: m.brand,
    model: m.model,
    year,
    price,
    category: m.category,
    images: [
      `https://source.unsplash.com/800x600/?${q}&sig=${i}`,
      `https://source.unsplash.com/800x600/?${q},front&sig=${i + 50}`,
      `https://source.unsplash.com/800x600/?${q},interior&sig=${i + 100}`,
      `https://source.unsplash.com/800x600/?${q},back&sig=${i + 150}`
    ],
    thumbnail: `https://source.unsplash.com/400x300/?${q}&sig=${i + 200}`,
    specifications: { engine: `${engineLiters}L`, transmission: 'Automatic', fuelType: 'Petrol', mileage: `${12 + (i % 5)} km/l`, seatingCapacity: 5, color: 'Black' },
    features: ['Air Conditioning', 'Power Steering'],
    description: `${m.brand} ${m.model} — popular in Kenya for reliability and value.`,
    inStock: i % 2 === 0,
    rating: 4.0 + (i % 5) * 0.1
  })
}

export default cars
