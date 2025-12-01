// Comprehensive dummy dataset for Gas Station App
// All data structures match the database schema exactly

export const products = [
  // Beverages - Cold
  { product_id: 1, name: 'Coca-Cola 20oz', quantity: 150, price: 2.49, category: 'Beverages', shelf_location: 'Cooler A1' },
  { product_id: 2, name: 'Pepsi 20oz', quantity: 140, price: 2.49, category: 'Beverages', shelf_location: 'Cooler A2' },
  { product_id: 3, name: 'Sprite 20oz', quantity: 120, price: 2.49, category: 'Beverages', shelf_location: 'Cooler A3' },
  { product_id: 4, name: 'Red Bull 8.4oz', quantity: 85, price: 4.99, category: 'Beverages', shelf_location: 'Cooler B1' },
  { product_id: 5, name: 'Monster Energy 16oz', quantity: 95, price: 3.99, category: 'Beverages', shelf_location: 'Cooler B2' },
  { product_id: 6, name: 'Gatorade Orange 32oz', quantity: 110, price: 3.29, category: 'Beverages', shelf_location: 'Cooler B3' },
  { product_id: 7, name: 'Water Bottle 16oz', quantity: 200, price: 1.99, category: 'Beverages', shelf_location: 'Cooler C1' },
  { product_id: 8, name: 'Coffee Regular 16oz', quantity: 0, price: 2.99, category: 'Beverages', shelf_location: 'Coffee Station' },
  { product_id: 9, name: 'Coffee Premium 16oz', quantity: 0, price: 3.49, category: 'Beverages', shelf_location: 'Coffee Station' },
  { product_id: 10, name: 'Mountain Dew 20oz', quantity: 130, price: 2.49, category: 'Beverages', shelf_location: 'Cooler A4' },

  // Snacks
  { product_id: 11, name: 'Lay\'s Classic Chips', quantity: 75, price: 3.99, category: 'Snacks', shelf_location: 'Aisle 1-A' },
  { product_id: 12, name: 'Doritos Nacho Cheese', quantity: 65, price: 4.29, category: 'Snacks', shelf_location: 'Aisle 1-B' },
  { product_id: 13, name: 'M&M\'s Peanut', quantity: 90, price: 2.99, category: 'Snacks', shelf_location: 'Aisle 1-C' },
  { product_id: 14, name: 'Snickers Bar', quantity: 120, price: 1.99, category: 'Snacks', shelf_location: 'Aisle 1-D' },
  { product_id: 15, name: 'Twix Bar', quantity: 110, price: 1.99, category: 'Snacks', shelf_location: 'Aisle 1-D' },
  { product_id: 16, name: 'Beef Jerky 3oz', quantity: 55, price: 6.99, category: 'Snacks', shelf_location: 'Aisle 2-A' },
  { product_id: 17, name: 'Trail Mix 5oz', quantity: 45, price: 4.99, category: 'Snacks', shelf_location: 'Aisle 2-B' },
  { product_id: 18, name: 'Popcorn Butter 3.2oz', quantity: 80, price: 2.79, category: 'Snacks', shelf_location: 'Aisle 1-E' },
  { product_id: 19, name: 'Cheez-Its 7oz', quantity: 60, price: 3.49, category: 'Snacks', shelf_location: 'Aisle 1-F' },
  { product_id: 20, name: 'Granola Bar Variety', quantity: 100, price: 2.49, category: 'Snacks', shelf_location: 'Aisle 2-C' },

  // Automotive
  { product_id: 21, name: 'Motor Oil 5W-30 5Qt', quantity: 35, price: 24.99, category: 'Automotive', shelf_location: 'Auto A1' },
  { product_id: 22, name: 'Motor Oil 10W-30 5Qt', quantity: 28, price: 24.99, category: 'Automotive', shelf_location: 'Auto A2' },
  { product_id: 23, name: 'Windshield Washer Fluid', quantity: 42, price: 4.99, category: 'Automotive', shelf_location: 'Auto A3' },
  { product_id: 24, name: 'Antifreeze 1Gal', quantity: 25, price: 15.99, category: 'Automotive', shelf_location: 'Auto A4' },
  { product_id: 25, name: 'Car Air Freshener (Pine)', quantity: 50, price: 3.99, category: 'Automotive', shelf_location: 'Auto B1' },
  { product_id: 26, name: 'Car Air Freshener (Vanilla)', quantity: 48, price: 3.99, category: 'Automotive', shelf_location: 'Auto B1' },
  { product_id: 27, name: 'Windshield Wipers (Standard)', quantity: 18, price: 19.99, category: 'Automotive', shelf_location: 'Auto B2' },
  { product_id: 28, name: 'Funnel', quantity: 30, price: 5.99, category: 'Automotive', shelf_location: 'Auto B3' },
  { product_id: 29, name: 'Jumper Cables', quantity: 12, price: 34.99, category: 'Automotive', shelf_location: 'Auto B4' },
  { product_id: 30, name: 'Tire Pressure Gauge', quantity: 40, price: 7.99, category: 'Automotive', shelf_location: 'Auto C1' },

  // Tobacco Products
  { product_id: 31, name: 'Marlboro Red Pack', quantity: 95, price: 8.99, category: 'Tobacco', shelf_location: 'Behind Counter' },
  { product_id: 32, name: 'Marlboro Gold Pack', quantity: 88, price: 8.99, category: 'Tobacco', shelf_location: 'Behind Counter' },
  { product_id: 33, name: 'Camel Blue Pack', quantity: 72, price: 8.49, category: 'Tobacco', shelf_location: 'Behind Counter' },
  { product_id: 34, name: 'Newport Menthol Pack', quantity: 65, price: 9.49, category: 'Tobacco', shelf_location: 'Behind Counter' },
  { product_id: 35, name: 'Juul Pods (Variety)', quantity: 45, price: 15.99, category: 'Tobacco', shelf_location: 'Behind Counter' },

  // Lottery & Misc
  { product_id: 36, name: 'Powerball Ticket', quantity: 0, price: 2.00, category: 'Lottery', shelf_location: 'Counter' },
  { product_id: 37, name: 'Mega Millions Ticket', quantity: 0, price: 2.00, category: 'Lottery', shelf_location: 'Counter' },
  { product_id: 38, name: 'Scratch Off ($5)', quantity: 0, price: 5.00, category: 'Lottery', shelf_location: 'Counter' },
  { product_id: 39, name: 'Scratch Off ($10)', quantity: 0, price: 10.00, category: 'Lottery', shelf_location: 'Counter' },

  // Personal Care
  { product_id: 40, name: 'Advil 24ct', quantity: 25, price: 8.99, category: 'Health', shelf_location: 'Aisle 3-A' },
  { product_id: 41, name: 'Tylenol 24ct', quantity: 22, price: 8.99, category: 'Health', shelf_location: 'Aisle 3-A' },
  { product_id: 42, name: 'Band-Aids 30ct', quantity: 35, price: 4.99, category: 'Health', shelf_location: 'Aisle 3-B' },
  { product_id: 43, name: 'Hand Sanitizer 2oz', quantity: 60, price: 2.99, category: 'Health', shelf_location: 'Aisle 3-C' },
  { product_id: 44, name: 'Phone Charger USB-C', quantity: 15, price: 12.99, category: 'Electronics', shelf_location: 'Aisle 3-D' },
  { product_id: 45, name: 'Phone Charger Lightning', quantity: 18, price: 12.99, category: 'Electronics', shelf_location: 'Aisle 3-D' },
];

export const associates = [
  { associate_id: 1, name: 'Sarah Johnson', birthdate: '1995-03-15', ssn: '458-30-2174', hours_worked: 38.5 },
  { associate_id: 2, name: 'Michael Chen', birthdate: '1998-12-02', ssn: '541-72-9833', hours_worked: 42.0 },
  { associate_id: 3, name: 'Daniel Martinez', birthdate: '2000-06-22', ssn: '294-78-1933', hours_worked: 35.0 },
  { associate_id: 4, name: 'Emily Rodriguez', birthdate: '1997-08-10', ssn: '781-23-4221', hours_worked: 40.0 },
  { associate_id: 5, name: 'James Wilson', birthdate: '1999-11-30', ssn: '398-71-2903', hours_worked: 28.5 },
  { associate_id: 6, name: 'Jessica Thompson', birthdate: '2001-01-25', ssn: '625-44-1857', hours_worked: 32.0 },
  { associate_id: 7, name: 'Robert Brown', birthdate: '1996-07-18', ssn: '789-52-3461', hours_worked: 45.5 },
  { associate_id: 8, name: 'Amanda Davis', birthdate: '1994-04-09', ssn: '213-89-5674', hours_worked: 39.0 },
  { associate_id: 9, name: 'Christopher Lee', birthdate: '2002-09-14', ssn: '467-25-8932', hours_worked: 20.0 },
  { associate_id: 10, name: 'Lisa Anderson', birthdate: '1993-02-28', ssn: '852-16-7394', hours_worked: 36.5 },
];

// Refill stations - linking pump numbers to tank numbers
// Note: Schema has UNIQUE constraint on tank_number, so each tank can only link to one pump
export const refill_stations = [
  { pump_number: 1, tank_number: 1 },
  { pump_number: 2, tank_number: 2 },
  { pump_number: 3, tank_number: 3 },
  { pump_number: 4, tank_number: 4 },
  { pump_number: 5, tank_number: 5 },
];

// Fuel tanks with capacity and current amount in gallons
export const tanks = [
  { tank_number: 1, capacity: 10000, current_amount: 7850 }, // Regular Unleaded
  { tank_number: 2, capacity: 12000, current_amount: 9420 }, // Regular Unleaded
  { tank_number: 3, capacity: 8000, current_amount: 3200 },  // Premium
  { tank_number: 4, capacity: 8000, current_amount: 4850 },  // Premium
  { tank_number: 5, capacity: 6000, current_amount: 2100 },  // Diesel
];

// Helper function to get all stations with tank info (for display purposes)
export const getStationsWithTankInfo = () => {
  return refill_stations.map(station => {
    const tank = tanks.find(t => t.tank_number === station.tank_number);
    return {
      pump_number: station.pump_number,
      tank_number: station.tank_number,
      capacity: tank.capacity,
      current_amount: tank.current_amount,
    };
  });
};
