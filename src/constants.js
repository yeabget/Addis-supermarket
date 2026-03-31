import coffee from './Asset/coffee.jfif';
import teff from './Asset/teff.jfif';
import berber from './Asset/berber.jfif';
import shiro from './Asset/s.jfif';
import kocho from './Asset/kocho.jfif';
import fruits from './Asset/fruits.webp';
import veg from './Asset/veg.webp';
import dairy from './Asset/milk.webp';
import broccoli from './Asset/brocolli.avif';
import salad from './Asset/salad.avif';
import acer from './Asset/acer.avif';
import basmeti from './Asset/basmeti.avif';
import bekolo from './Asset/bekolo.avif';
import black from './Asset/black.avif';
import bread from './Asset/bread.avif';
import cabb from './Asset/cabb.avif';
import chili from './Asset/chili.avif';
import chocolate from './Asset/chocolate.avif';
import cinni from './Asset/cinni.avif';
import cuccumber from './Asset/cuccumer.avif';
import diaper from './Asset/diaper.avif';
import gin from './Asset/gin.avif';
import lotion from './Asset/lotion.avif';
import mekelesha from './Asset/mekelesha.avif';
import oil from './Asset/oil.avif';
import orange from './Asset/orange.avif';
import oreo from './Asset/oreao.avif';
export const PRODUCTS = [
  {
    id: 1,
    name: "Yirgacheffe Coffee Beans",
    category: "Coffee & Tea",
    price: 450,
    image:coffee,
    description: "Premium washed Arabica beans from the Yirgacheffe region. Floral and citrus notes.",
    rating: 4.9,
    reviews: [
      { id: 1, user: "Abebe K.", rating: 5, comment: "Best coffee I've ever had! The aroma is incredible." },
      { id: 2, user: "Sara T.", rating: 4, comment: "Very fresh and high quality." }
    ]
  },
  {
    id: 2,
    name: "Pure Teff Flour (White)",
    category: "Legumes",
    price: 1200,
    image: teff,
    description: "High-quality white teff flour, perfect for making traditional Injera.",
    rating: 4.8,
    reviews: [
      { id: 1, user: "Mulugeta S.", rating: 5, comment: "Makes the softest injera. Highly recommended." }
    ]
  },
  {
    id: 10,
    name:"selata",
    category: "fruits and vegetables",
    price: 220,
    image: salad,
    description: "High-quality white teff flour, perfect for making traditional Injera.",
    rating: 4.8,
    reviews: []
  },
  {
    id: 3,
    name: "Berbere Spice Blend",
    category: "Spices",
    price: 150,
    image: berber,
    description: "Authentic Ethiopian spice blend with chili, garlic, and ginger.",
    rating: 4.7,
    reviews: [
      { id: 1, user: "Helen G.", rating: 5, comment: "Perfectly balanced heat. Tastes just like home." }
    ]
  },
  {
    id: 4,
    name: "Broccoli",
    category: "Fruits and Vegetables",
    price: 25,
    image: broccoli,

    description: "Fresh, crisp broccoli florets.",
    Quantity: 1,
    rating: 4.6,
    reviews: []
  },
  {
    id: 5,
    name: "Organic Shiro Powder",
    category: "Legumes",
    price: 200,
    image: shiro,
    description: "Finely ground chickpeas mixed with traditional spices for the perfect Shiro Wot.",
    rating: 4.9,
    reviews: [
      { id: 1, user: "Dawit L.", rating: 5, comment: "Very easy to prepare and delicious." }
    ]
  },
  {
    id: 6,
    name: "Fresh Kocho",
    category: "Traditional",
    price: 80,
    image: kocho,
    description: "Fermented Enset bread, a staple from the southern regions of Ethiopia.",
    rating: 4.5,
    reviews: []
  }
  , {
    id: 7,
    name: "Fresh Fruits",
    category: "Fruits and Vegetables",
    price: 40,
    image: fruits,
    description: "A variety of fresh, seasonal fruits from local farms.",
    rating: 4.5,
    reviews: []
  }
   ,{
    id: 8,
    name: "Fresh Vegetables",
    category: "Fruits and Vegetables",
    price: 80,
    image: veg,
    description: "A variety of fresh, seasonal vegetables from local farms.",
    rating: 4.5,
    reviews: []
  },
   {
    id: 11,
    name: "bekolo",
    category: "Legumes",
    price: 170,
    image: bekolo,
    description: "",
    rating: 4.5,
    reviews: []
  }
  ,
   {
    id:12 ,
    name: "Acer detergent",
    category: "products",
    price: 150,
    image: acer,
    description: "A powerful detergent for all your cleaning needs.",
    rating: 4.5,
    reviews: []
  },
   {
    id: 13,
    name: "Basmati Rice",
    category: "products",
    price: 150,
    image: basmeti,
    description: "Aromatic long-grain rice, perfect for pilafs and biryanis.",
    rating: 4.5,
    reviews: []
  },
   {
    id: 14, name: "Black Tea Leaves",
    category: "products",
    price: 150,
    image: black,
    description: "Rich and robust black tea leaves for a perfect cup of tea.",
    rating: 4.5,
    reviews: []
  },
   {
    id:15,
    name: "bread",
    category: "products",
    price: 150,
    image: bread,
    description: "Freshly baked bread, perfect for sandwiches or as a side.",
    rating: 4.5,
    reviews: []
  },
   {
    id: 16,
    name: "cabbage",
    category: "fruits and vegetables",
    price: 150,
    image: cabb,
    description: "Fresh, crisp cabbage florets.",
    rating: 4.5,
    reviews: []
  },
   {
    id:17,
    name: "chili powder",
    category: "Spices",
    price: 150,
    image: chili,
    description: "Aromatic chili powder for adding heat to your dishes.",
    rating: 4.5,
    reviews: []
  },
   {
    id: 18,
    name: "chocolate",
    category: "products",
    price: 150,
    image: chocolate,
    description: "Rich, smooth chocolate for baking or snacking.",
    rating: 4.5,
    reviews: []
  },
   {
    id: 19,
    name: "cinni Buscuit",
    category: "products",
    price: 150,
    image: cinni,
    description: "Fresh, crisp cucumber slices.",
    rating: 4.5,
    reviews: []
  },
   {
    id: 20,
    name: "cuccumber",
    category: "Fruits and Vegetables",
    price: 150,
    image: cuccumber,
    description: "Fresh, crisp cucumber slices.",
    rating: 4.5,
    reviews: []
  },
 {
    id: 21,
    name: "Adult Diaper",
    category: "products",
    price: 150,
    image: diaper,
    description: "Soft and absorbent diapers for your baby's comfort.",
    rating: 4.5,
    reviews: []
  },
  {
    id: 22,
    name: "ginger",
    category: "fruits and vegetables",
    price: 150,
    image: gin,
    description: "Fresh ginger root, perfect for cooking and baking.",
    rating: 4.5,
    reviews: []
  },{
    id: 23,
    name: " Vasline Body Lotion",
    category: "products",
    price: 150,
    image: lotion,
    description: "Moisturizing lotion for daily use.",
    rating: 4.5,
    reviews: []
  },
  {
    id: 24,
    name: "Mekelesha",
    category: "spices",
    price: 150,
    image: mekelesha,
    description: "Aromatic spice blend for adding flavor to your dishes.",
    rating: 4.5,
    reviews: []
  }
,{
    id: 25,
    name: "sunflower oil",
    category: "products",
    price: 150,
    image: oil,
    description: "Healthy sunflower oil for cooking and frying.",
    rating: 4.5,
    reviews: []
  },
  {
    id:26,
    name: "orange",
    category: "fruits and vegetables",
    price: 150,
    image: orange,
    description: "Juicy and sweet oranges for a refreshing treat.",
    rating: 4.5,
    reviews: []
  },
  {
    id:27,
    name: "oreo Buscuit",
    category: "products",
    price: 150,
    image: oreo,
    description: "Delicious chocolate sandwich cookies with a creamy filling.",
    rating: 4.5,
    reviews: []
  }
];
   

export const CATEGORIES = ["All", "Coffee & Tea", "products", "Spices", "Fruits and Vegetables", "Legumes", "Traditional"];
