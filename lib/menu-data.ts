/**
 * Catering menu transcribed from the client's "Premium Catering Menu" brochure
 * (Client info/NewPDF12.pdf, supplied 27-11-2026). Only obvious spelling slips were corrected;
 * dish names and groupings are the client's own.
 */

export type MenuGroup = {
  name: string
  items: string[]
  note?: string
}

export type MenuSection = {
  id: string
  title: string
  intro: string
  groups: MenuGroup[]
}

/** Occasions the client lists under "Our Speciality in Catering for". */
export const cateringOccasions = [
  'Marriage party',
  'Reception party',
  'Farm house party',
  'Cocktail party',
  'Get-together',
  'Hi-tea snacks party',
  'Corporate lunch & dinner',
]

export const menuSections: MenuSection[] = [
  {
    id: 'beverages',
    title: 'Beverages & soups',
    intro: 'Welcome drinks, shakes, seasonal juices and a soup station to open the evening.',
    groups: [
      { name: 'Mocktails', items: ['Virgin Mary', 'Blue Lagoon', 'Purple Rain', 'Midnight Queen', 'Orange Blossom', 'Night Queen'] },
      { name: 'Milk shakes', items: ['Vanilla', 'Strawberry', 'Chocolate', 'Blackcurrant', 'Cold Coffee'] },
      { name: 'Fruit shakes', items: ['Apple', 'Banana', 'Mango', 'Fruit Punch', 'Chikoo'] },
      { name: 'Fresh juice (seasonal)', items: ['Pineapple Juice', 'Sweet Lime', 'Orange Juice', 'Mixed Fruit Juice'] },
      { name: 'Soup station', items: ['Tamatar Dhaniya Shorba', 'Veg Hot & Sour', 'Veg Sweet Corn'] },
      { name: 'Also served', items: ['Packaged water bottles (200 ml)', 'Cold drinks'] },
    ],
  },
  {
    id: 'snacks',
    title: 'Pass-around snacks',
    intro: 'Served to guests through the evening, with garlic and green sauce.',
    groups: [
      {
        name: 'Grill se',
        items: ['Paneer Tikka with Capsicum & Tomato', 'Paneer Makhmali Tikka', 'Tandoori Stuffed Aloo Nazakat', 'Assorted Tandoori Fruit Chaat', 'Tandoori Mushroom Tikka', 'Tandoori Malai Tikka', 'Veg Seekh Kebab', 'Tandoori Kathal Tikka'],
      },
      {
        name: 'Chinese & continental',
        items: ['Paneer Finger', 'Chilli Paneer', 'Veg Spring Roll', 'Stuffed Mushroom with Chilli Honey Sauce', 'Crispy Cauliflower in Chilli Honey Sauce', 'Crispy Chilli Honey Potato', 'Mushroom Duplex', 'French Fries', 'Cheese Ball', 'Veg Dry Manchurian', 'Golden Fried Baby Corn', 'Pineapple Cheese Stick'],
      },
      { name: 'Kadhai se', items: ['Veg Hariyali Kebab', 'Dal ke Kebab', 'Small Matar Potli', 'Small Veg Cheese Cutlet', 'Moong Dal Pakori Masaledar'] },
      { name: 'Tawa se', items: ['Kaju Tikki', 'Malai Tikki', 'Corn Tikki', 'Stuffed Paneer Tikki', 'Badam Tikki'] },
      { name: 'Dry sweets', items: ['Kaju Katli', 'Small Sandesh', 'Kesari Petha'] },
    ],
  },
  {
    id: 'chaat-and-counters',
    title: 'Chaat, South Indian & salads',
    intro: 'Purani Dilli ka chaat bazaar, South Indian favourites and a full salad station.',
    groups: [
      {
        name: 'Purani Dilli ka chaat bazaar',
        items: ['Gol Gappa (3 types of water)', 'Bhalla Papdi Chaat', 'Aloo Tikki, Laccha Tikki', 'Palak Patta Chaat', 'Stuffed Moong Dal Chilla', 'Pav Bhaji (Bombay special)', 'Matar Patila with Kulcha & Kachori', 'Ram Laddu (Old Delhi)', 'Raj Kachori', 'Dahi Makhana Chaat'],
      },
      { name: 'South Indian', items: ['Idli Sambhar', 'Vada Sambhar', 'Masala Dosa / Plain Dosa', 'Mysore Dosa / Paneer Dosa', 'Cheese Tomato Uttapam'] },
      { name: 'Salad station', items: ['Paneer & Pineapple Salad', 'Garden Green Salad', 'Russian Salad', 'Beansprouts Salad', 'Aloo Chana Chaat', 'Kachumber Salad', 'Mixed Beans Salad', 'Macaroni & Pineapple'] },
      { name: 'Achar counter (live display)', items: ['A typical variety of achars with different tastes'] },
      { name: 'Papad counter (live display)', items: ['All-time favourite papads'] },
      { name: 'Yoghurt', items: ['Dahi Bhalla with Saunth', 'Mixed Veg Raita', 'Pineapple Raita'] },
    ],
  },
  {
    id: 'main-course',
    title: 'Main course',
    intro: 'North Indian classics, a desi rasoi, Rajasthani and Punjabi counters, rice and Indian breads.',
    groups: [
      { name: 'Main course', items: ['Paneer Lababdar', 'Kadai Paneer', 'Palak Paneer', 'Malai Kofta', 'Matar Mushroom Masala', 'Veg Hyderabadi', 'Kaju Matar Korma', 'Dum Aloo Patiala', 'Baby Corn Palak', 'Chaap Korma', 'Dal Makhani'] },
      { name: 'Desi rasoi', items: ['Dal Tadka served with Tawa Phulka', 'Gajar Aloo Matar', 'Veg Shahi Tawa (assorted vegetables)', 'Aloo Methi'] },
      { name: 'Rajasthani food', items: ['Paneer Longlata', 'Dal Baati Churma', 'Gatte ki Sabzi', 'Bikaneri Paratha'] },
      {
        name: 'Punjabi counter',
        items: ['Sarson ka Saag (with Makki ki Roti, gur & white butter)', 'Amritsari Chhole with Stuffed Kulcha', 'Rajma Masala', 'Baingan ka Bharta', 'Live Paratha Counter (tawa paratha)', 'Paneer Bhurji'],
      },
      { name: 'Rice & biryani', items: ['Mewa Pulao', 'Veg Hyderabadi Biryani', 'Jeera Rice'] },
      { name: 'Indian breads', items: ['Plain Roti', 'Naan', 'Paratha', 'Missi Roti', 'Kandhari Naan', 'Biscuit Roti', 'Pudina Paratha', 'Rumali Roti'] },
    ],
  },
  {
    id: 'international',
    title: 'Live pasta, Chinese & Pan-Asian',
    intro: 'Live international counters, prepared to order by specialist chefs.',
    groups: [
      {
        name: 'Pasta counter (live)',
        items: ['Choice of pasta: penne, farfalle, fusilli', 'Choice of sauce: tomato basil, spicy pesto, saffron cheese', 'Garnishes: broccoli, celery, fresh herbs, peppers and garlic flakes'],
      },
      { name: 'Chinese', items: ['Veg Manchurian with Fried Rice', 'Veg Hot & Sour', 'Veg Hakka Noodles', 'Veg Hong Kong Style'] },
      {
        name: 'Crystal dim sum',
        items: ['Wild Fungi & Miso Butter Dim Sum', 'Water Chestnut & Peanut Dumpling', 'Spinach & Exotic Vegetable Dumpling', 'Paneer & Corn Dim Sum'],
        note: 'Served with smoked chilli dip, light soya sauce and home-made tomato chilli dip.',
      },
      {
        name: 'Bella Italian thin-crust pizza',
        items: ['Quattro Formaggi Pizza', 'Wood-fired Margherita', 'Olive, Capsicum & Tomato Pizza', 'Basil & Rosemary Pizza', 'Mexican Corn, Olive & Cheese', 'Herb & Garlic Breads'],
        note: 'With exotic vegetable toppings.',
      },
      {
        name: 'Lebanese shawarma',
        items: ['Marinated cottage cheese flavoured with Cajun spice paste', 'Falafel with tortilla'],
        note: 'Served with three kinds of sesame and tahini hummus, salad, fattoush and pickle.',
      },
      {
        name: 'Japanese sushi',
        items: ['Tri-Pepper Maki Sushi', 'Avocado California Uramaki Sushi', 'Tempura Asparagus Maki Sushi', 'Cucumber & Toyohashi Sushi', 'Fruit Naris Sushi'],
        note: 'Accompanied with Japanese wasabi, Kikkoman soya and pickle.',
      },
      {
        name: 'Teppanyaki',
        items: ['Silken Tofu & Pak Choy with Soba Noodles in Black Bean Sauce', 'White Fungi & Exotic Vegetable Stir Fry with Pan-fried Noodles and Mild Garlic Sauce', 'Teriyaki Beans & Shiitake Mushroom with Soba Noodles', 'Japanese Ithaki Fried Rice with Stir-fried Broccoli and Peppers'],
        note: 'Exotic vegetables, noodles and sauces cooked by a specialist chef to your palate.',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts & fruit',
    intro: 'Hot and cold Indian desserts, a kulfi station, a pastry parlour and a fresh fruit counter.',
    groups: [
      { name: 'Indian desserts (hot)', items: ['Garam Jalebi with Rabri', 'Imarti Rabri', 'Gulab Jamun', 'Malpua with Rabri', 'Shahi Tukda', 'Gajar ka Halwa (seasonal)', 'Ghiya ka Halwa (seasonal)', 'Moong Dal Halwa'] },
      { name: 'Indian desserts (cold)', items: ['Ice Cream (vanilla, strawberry, chocolate)', 'Rasgulla', 'Rasmalai Chenna Pias', 'Kesari Kheer', 'Raj Bhog', 'Fruit Custard'] },
      { name: 'Kulfi station', items: ['Tilla Kulfi', 'Falooda Kulfi', 'Paan Kulfi', 'Mango Kulfi', 'Apple Kulfi', 'Orange Kulfi', 'Strawberry Kulfi'] },
      { name: 'Pastry parlour', items: ['Pineapple Pastry', 'Black Forest Pastry', 'Strawberry Pastry', 'Butterscotch Pastry', 'Chocolate Pastry', 'Fruit Pudding', 'Chocolate Truffle Cake', 'Assorted Cakes (four varieties)'] },
      { name: 'Fresh fruit counter', items: ['Six Indian and six imported fruits'], note: 'Subject to seasonal availability.' },
    ],
  },
  {
    id: 'live-counters',
    title: 'Live counters & special services',
    intro: 'Stalls that guests visit through the evening, plus a dedicated family seating service.',
    groups: [
      { name: 'Live counters', items: ['Ice cream parlour', 'Complete coffee shop', 'American corn trolley', 'Shahi paan shop', 'Churan stall'] },
      { name: 'Sajjan Court service', items: ['Special seating with metal crockery for the bride, groom, their parents, relatives and close friends'] },
    ],
  },
]
