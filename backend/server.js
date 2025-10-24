const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Whey-protein",
    price: 2590,
    image: "assets/whey.png"
  },
  {
    id: 2,
    name: "Creatine",
    price: 690,
    image: "assets/creatine.png"
  },
  {
    id: 3,
    name: "Gymshark Pumper Pants - Smokey Grey",
    price: 1990,
    image: "assets/gymshark p.png"
  },
  {
    id: 4,
    name: "Dumbbell 10 KG",
    price: 590,
    image: "assets/dunbbell 10.png"
  },
  {
    id: 5,
    name: "Barbell 20 KG",
    price: 1990,
    image: "assets/Barbell 20.png"
  },
  {
    id: 6,
    name: "Gym Gloves",
    price: 390,
    image: "assets/p6.png"
  },
  {
    id: 7,
    name: "Shaker Bottle 700ml",
    price: 290,
    image: "assets/shaker.png"
  },
  {
    id: 8,
    name: "Resistance Band Set",
    price: 590,
    image: "assets/p8.png"
  },
  {
    id: 9,
    name: "Weight Lifting Belt",
    price: 990,
    image: "assets/p9.png"
  },
  {
    id: 10,
    name: "Knee Sleeves",
    price: 850,
    image: "assets/p10.png"
  },
  {
    id: 11,
    name: "Wrist Wraps",
    price: 450,
    image: "assets/p11.png"
  },
  {
    id: 12,
    name: "Pull-up Bar",
    price: 1890,
    image: "assets/p12.png"
  },
  {
    id: 13,
    name: "Foam Roller",
    price: 650,
    image: "assets/p13.png"
  },
  {
    id: 14,
    name: "Yoga Mat",
    price: 590,
    image: "assets/p14.png"
  },
  {
    id: 15,
    name: "Protein Bar (Box)",
    price: 890,
    image: "assets/p15.png"
  },
  {
    id: 16,
    name: "Pre-Workout Powder",
    price: 1290,
    image: "assets/p16.png"
  },
  {
    id: 17,
    name: "Gym Backpack",
    price: 990,
    image: "assets/p17.png"
  },
  {
    id: 18,
    name: "Skipping Rope",
    price: 190,
    image: "assets/p18.png"
  },
  {
    id: 19,
    name: "Adjustable Dumbbell Set",
    price: 3290,
    image: "assets/p19.png"
  },
  {
    id: 20,
    name: "Massage Gun",
    price: 2590,
    image: "assets/p20.png"
  }

];

app.get('/api/products', (req, res) => {
  res.json(products);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

app.use('/assets', express.static('assets'));
