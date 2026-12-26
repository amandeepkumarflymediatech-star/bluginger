export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  tags?: string[];
  variants?: { label: string; price: string }[];
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  group?: string;
  items: MenuItem[];
}

export const OUR_MENU_CARDS: {
  title: string;
  subtitle: string;
  href: string;
  image: string;
  pdfHref?: string;
}[] = [
  {
    title: "Dinner À La Carte",
    subtitle: "Street Food, Tandoori Grills, Curries, Biryani & Breads",
    href: "/dinner-a-la-carte",
    image: "/media/2026/12/IMG_9379-scaled.webp",
  },
  {
    title: "Lunch Specials",
    subtitle: "Rice Bowls, Value Meals, Express Lunch & Great Indian Thali",
    href: "/lunch-specials",
    image: "/media/2026/12/noodles-scaled.webp",
  },
  {
    title: "Wine, Cocktails & Drinks",
    subtitle: "Cellar Wines, Maharaja Red List, Beers, Desi Cocktails & Mocktails",
    href: "/wine-cocktails-drinks",
    image: "/media/2026/12/IMG_9387-scaled.webp",
  },
  {
    title: "Banquet Menu",
    subtitle: "Sharing Feasts ($55 – $69 pp) & 5-Course Great Indian Banquet",
    href: "/banquet-menu",
    image: "/media/2026/12/IMG_9371-scaled.webp",
  },
  {
    title: "Desserts & Coffee",
    subtitle: "Gulab Jamun, Rasmalai, Kulfi, Gajjar Halwa & Masala Chai",
    href: "/desserts-coffee",
    image: "/media/2026/12/Blu-Ginger-33-1-scaled.webp",
  },
];

export const DINNER_MENU_SECTIONS: MenuCategory[] = [
  {
    id: "chaat",
    title: "CHAAT SE SHURUAAT | STREET FOOD",
    items: [
      {
        name: "Kale Patta Chaat",
        tags: ["GF", "V"],
        price: "$17.90",
        description:
          "Crispy kale leaves with dried mango and jaggery chutney, mint chutney and sweet yoghurt",
      },
      {
        name: "Ragda Pattice",
        tags: ["GF", "V"],
        price: "$18.90",
        description:
          "Spiced potato patties with white pea curry and crispy chickpea noodles.",
      },
      {
        name: "Makhana & Avocado Bhel",
        tags: ["GF", "V"],
        price: "$19.90",
        description: "Crispy fox nuts, creamy avocado and tangy chutneys.",
      },
      {
        name: "Pani Puri Shots",
        tags: ["V"],
        price: "$14.90",
        description: "Crisp hollow shells served with spicy, tangy water.",
      },
      {
        name: "Dahi Puri",
        tags: ["V"],
        price: "$14.90",
        description:
          "Crisp hollow shells filled with sweet yoghurt and chutneys.",
      },
      {
        name: "Shakarkand & Ananas Chaat",
        tags: ["GF"],
        price: "$19.90",
        description:
          "Flame-grilled sweet potato and pineapple tossed in our signature spice blend.",
      },
    ],
  },
  {
    id: "small-plates",
    title: "SMALL PLATES",
    items: [
      {
        name: "Kurkuri Bhindi",
        tags: ["GF", "V"],
        price: "$19.90",
        description: "Crispy okra served with curry leaf mayonnaise.",
      },
      {
        name: "Kaju Matar Aloo Samosa (2 pcs)",
        tags: ["V"],
        price: "$13.90",
        description: "Spiced potato pastries served with mint chutney.",
      },
      {
        name: "Lamb Keema Soft-Shell Tacos",
        price: "$18.90",
        description: "Indian-spiced minced lamb served in soft taco shells.",
      },
      {
        name: "Dahi Ke Kebab",
        tags: ["GF", "V"],
        price: "$17.90",
        description: "Hung-yoghurt kebabs served with mint chutney.",
      },
      {
        name: "Papad Platter",
        tags: ["GF", "V"],
        price: "$12.90",
        description: "A selection of assorted papadums served with chutneys",
      },
      {
        name: "Chicken 65 / Paneer 65",
        price: "$19.90",
        description:
          "Crisp-fried chicken or paneer tossed in our signature house sauce.",
      },
      {
        name: "Crispy Chicken Wings",
        price: "$17.90",
        description: "Crispy chicken wings tossed in a tangy Schezwan sauce.",
      },
      {
        name: "Gunpowder Fish",
        tags: ["GF"],
        price: "$21.90",
        description: "Carom seed-spiced fish served with a garlic yoghurt dip.",
      },
      {
        name: "Malai Chaap",
        tags: ["V"],
        price: "$19.90",
        description:
          "Rich North Indian soya pieces tossed with capsicum, onion and fresh cream.",
      },
    ],
  },
  {
    id: "flame-grilled",
    title: "FLAME GRILLED",
    items: [
      {
        name: "Thecha Paneer Tikka",
        tags: ["GF", "V"],
        price: "$21.90",
        description:
          "Indian cottage cheese marinated with garlic and peanuts.",
      },
      {
        name: "Kasoori Malai Tikka",
        tags: ["GF"],
        price: "$20.90",
        description:
          "Creamy chicken with kasoori methi and a smoky tandoor char.",
      },
      {
        name: "Angara Chicken Tikka",
        tags: ["GF"],
        price: "$20.90",
        description: "Red chilli-spiced chicken with a smoky tandoor finish",
      },
      {
        name: "Singh’s Chicken Tikka",
        tags: ["GF"],
        price: "$19.90",
        description:
          "Tender chicken with house spices and a smoky tandoor char.",
      },
      {
        name: "Peshawari Seekh Kebab",
        tags: ["GF"],
        price: "$18.90",
        description:
          "Grilled minced lamb skewers served with our green chilli cream.",
      },
      {
        name: "Mango Prawns",
        price: "$22.90",
        description:
          "Prawns grilled with mustard, pickle spices, and charred peppers.",
      },
      {
        name: "Tandoori Chicken",
        price: "Entrée $18.90 · Main $31.90",
        description:
          "Bone-in chicken marinated in yoghurt and traditional spices, then roasted in the tandoor.",
      },
    ],
  },
  {
    id: "desi-chinese",
    title: "DESI CHINESE",
    items: [
      {
        name: "Kung Pao Chicken/paneer",
        tags: ["V option"],
        price: "$20.90",
        description: "Chicken or paneer prepared in Kung Pao style.",
      },
      {
        name: "Chilli & Garlic Paneer / Chicken",
        price: "$19.90",
        description: "Your choice of paneer or chicken in a spicy chilli sauce.",
      },
      {
        name: "Kolkata Spicy Chow Mein",
        price: "$22.90",
        description: "Spicy Kolkata style stir-fried noodles.",
      },
      {
        name: "Crispy Chilli Fried Rice",
        price: "$21.90",
        description: "Fried rice with chilli and a crispy finish.",
      },
    ],
  },
  {
    id: "platters",
    title: "PLATTERS",
    items: [
      {
        name: "Vegetarian platter (minimum order: 2)",
        price: "$16.90 per person",
        description:
          "Kale Patta Chaat, Dahi Puri, Thecha Paneer Tikka, Dahi Ke Kebab",
      },
      {
        name: "Non-Vegetarian platter (minimum order: 2)",
        price: "$19.90 per person",
        description:
          "Dahi Puri, Singh’s Chicken Tikka, Amritsari Fish and Lamb Seekh Kebab",
      },
    ],
  },
  {
    id: "chefs-specials",
    title: "CHEF’S SPECIAL MAINS — NEW TO THE MENU",
    items: [
      {
        name: "Awadhi Korma Lamb/Chicken",
        tags: ["Mild", "GF"],
        price: "$28.90",
        description:
          "Lamb or chicken gently simmered in a delicately spiced korma with fox nuts and pine nuts, inspired by the flavours of Awadh.",
      },
      {
        name: "Lagan Ka Jheenga",
        tags: ["GF"],
        price: "$29.90",
        description: "Succulent prawns in a traditional lagan-style curry.",
      },
      {
        name: "Ghee Roast — Mutton / Prawns / Jackfruit",
        tags: ["GF"],
        price: "$28.90",
        description:
          "Your choice of mutton, prawns or jackfruit in a rich, aromatic ghee roast masala.",
      },
      {
        name: "Pineapple Coconut Curry",
        tags: ["Mild", "V option"],
        price: "Prawns $29.90 / Kingfish (+$9.00)",
        description:
          "A rustic coconut curry with pineapple, finished with your choice of prawns or kingfish",
      },
      {
        name: "Railway Goat Curry",
        tags: ["Medium", "GF"],
        price: "$27.90",
        description:
          "Bone-in goat curry, inspired by the railway dining tradition.",
      },
      {
        name: "Boneless Smoked Butter Chicken",
        tags: ["Mild", "GF"],
        price: "$26.90",
        description:
          "Tender boneless chicken in a luscious butter chicken sauce, finished with a subtle smoky note.",
      },
      {
        name: "Chicken Tikka Masala",
        tags: ["Medium", "GF"],
        price: "$26.90",
        description:
          "Tandoor-grilled chicken tossed with tomatoes, capsicum, onion and fresh coriander in a fragrant masala sauce.",
      },
      {
        name: "Homestyle Chicken Curry",
        tags: ["Medium", "GF"],
        price: "$26.90",
        description:
          "A comforting chicken curry made with warm, traditional homestyle flavours.",
      },
    ],
  },
  {
    id: "traditional-classics",
    title: "TRADITIONAL CLASSICS",
    items: [
      {
        name: "Lamb Rogan Josh",
        tags: ["Mild–Medium", "GF"],
        price: "$27.90",
        description:
          "A popular preparation of lamb curry from North India with rich gravy, fresh tomatoes and finished with coriander.",
      },
      {
        name: "Vindaloo — Lamb / Beef / Chicken",
        tags: ["Spicy", "GF"],
        price: "$27.90",
        description: "Your choice of meat in a tangy, spicy vindaloo curry.",
      },
      {
        name: "Madras — Lamb / Beef / Chicken",
        tags: ["Medium–Hot", "GF"],
        price: "$27.90",
        description:
          "Your choice of lamb, beef or chicken slow-cooked in a richly spiced South Indian Madras curry with curry leaves, mustard seeds, coconut and tamarind.",
      },
      {
        name: "Saagwala — Lamb / Beef / Chicken",
        tags: ["Mild–Medium", "GF"],
        price: "$27.90",
        description:
          "Punjabi-style curry with puréed spinach, spices and garam masala.",
      },
      {
        name: "Chettinad — Prawns / Fish",
        tags: ["Medium–Hot", "GF"],
        price: "$27.90",
        description:
          "Your choice of prawns or fish cooked in the chef’s special Chettinad masala.",
      },
      {
        name: "Konkan Curry — Fish / Prawns",
        tags: ["Mild–Medium", "GF"],
        price: "$28.90",
        description:
          "Ling fillet or prawns in a coastal curry with coriander, cumin, turmeric, coconut and kokum.",
      },
    ],
  },
  {
    id: "veg-paneer-dal",
    title: "VEGETABLES, PANEER & DAL",
    items: [
      {
        name: "Paneer Lababdar",
        tags: ["Mild–Medium", "GF", "V"],
        price: "$26.90",
        description:
          "Chunks of cottage cheese simmered in a sweet and spicy tomato curry.",
      },
      {
        name: "Chettinad Vegetables",
        tags: ["Medium–Hot", "GF", "V"],
        price: "$25.90",
        description: "Vegetables cooked with aromatic Chettinad spices",
      },
      {
        name: "Posh Vegetable Korma",
        tags: ["Mild", "GF", "V"],
        price: "$25.90",
        description: "Seasonal vegetables in a delicately spiced, creamy sauce.",
      },
      {
        name: "Baingan Bharta",
        tags: ["GF", "V"],
        price: "$25.90",
        description:
          "Fire-roasted eggplant cooked with onion, tomato and aromatic spices.",
      },
      {
        name: "Aloo Gobhi Tamatar Masala",
        tags: ["GF", "V"],
        price: "$25.90",
        description: "Potato and cauliflower cooked in a tomato masala.",
      },
      {
        name: "Lehsooni Palak — Paneer / Corn / Potato / Mushroom",
        tags: ["Mild", "GF", "V"],
        price: "$26.90",
        description:
          "Garlic-flavoured spinach with your choice of paneer, corn, potato or mushroom.",
      },
      {
        name: "Bombay Masala Aloo",
        tags: ["GF", "V"],
        price: "$24.90",
        description: "Potatoes tossed in aromatic spices.",
      },
      {
        name: "Soya Chaap Masala",
        tags: ["Medium", "GF", "V"],
        price: "$25.90",
        description:
          "Soya-based chaap finished with a fragrant house spice blend.",
      },
      {
        name: "Paneer Butter Masala",
        tags: ["Medium", "GF", "V"],
        price: "$26.90",
        description: "Indian cottage cheese in a masala sauce.",
      },
      {
        name: "Paneer Kadhai",
        tags: ["Medium", "GF", "V"],
        price: "$26.90",
        description:
          "Cottage cheese tossed in a kadhai with bell peppers and onions.",
      },
      {
        name: "Amritsari Paneer Methi Chaman",
        tags: ["GF", "V"],
        price: "$27.90",
        description:
          "Crumbled Indian cottage cheese prepared bhurji-style with fenugreek.",
      },
      {
        name: "Zaffrani Malai Kofta",
        tags: ["Mild", "V"],
        price: "$26.90",
        description:
          "Indian cottage cheese dumplings in a rich, saffron-infused creamy cashew sauce.",
      },
      {
        name: "Dal Tadka",
        tags: ["Medium", "GF", "V"],
        price: "$24.90",
        description: "Yellow lentils tempered with cumin, garlic and spices.",
      },
      {
        name: "Dal Makhani",
        tags: ["Mild", "GF", "V"],
        price: "$24.90",
        description: "Slow-cooked lentils in a rich, creamy sauce.",
      },
    ],
  },
  {
    id: "rice-biryani",
    title: "RICE & BIRYANI",
    items: [
      {
        name: "Basmati Saffron Rice",
        price: "Small $4.90 · Large $7.90",
        description: "Fragrant saffron-infused basmati rice.",
      },
      {
        name: "Green Peas & Jeera Pulao",
        tags: ["V", "VG option"],
        price: "$9.90",
        description:
          "Fluffy basmati rice with green peas, cumin and whole spices.",
      },
      {
        name: "Lamb Kofta Berry Pulao",
        price: "$27.00",
        description: "Fragrant rice with lamb meatballs and cranberries.",
      },
      {
        name: "Seafood Pulao",
        price: "$28.00",
        description:
          "Prawns and fish slow-cooked with basmati rice using the dum method.",
      },
      {
        name: "65 Biryani — Chicken / Paneer",
        tags: ["Spicy"],
        price: "$26.90",
        description: "Fragrant biryani with spicy 65-style chicken or paneer.",
      },
      {
        name: "Biryani — Lamb / Chicken / Jackfruit / Vegetable / Paneer",
        tags: ["V option"],
        price: "$27.90",
        description:
          "Fragrant basmati rice layered with your choice of filling and aromatic spices, slow-cooked in a sealed pot.",
      },
      {
        name: "Hyderabadi Dum Ka Biryani",
        tags: ["Medium", "GF"],
        price: "$26.90",
        description:
          "Hyderabad-style aromatic rice sealed with quarter chicken on the bone.",
      },
    ],
  },
  {
    id: "breads",
    title: "BREADS",
    items: [
      {
        name: "Tandoori Roti",
        tags: ["V", "VG option"],
        price: "$5.20",
        description: "Tandoor-baked flatbread, available plain or with butter.",
      },
      {
        name: "Naan",
        price: "From $5.20",
        description: "Soft tandoor-baked bread",
        variants: [
          { label: "Plain", price: "$5.20" },
          { label: "Butter", price: "$6.50" },
          { label: "Garlic", price: "$5.80" },
          { label: "Chilli", price: "$5.80" },
        ],
      },
      {
        name: "Laccha Paratha",
        price: "From $6.80",
        description: "Layered flatbread",
        variants: [
          { label: "Plain", price: "$6.80" },
          { label: "Garlic", price: "$7.50" },
          { label: "Chilli", price: "$7.50" },
        ],
      },
      {
        name: "Stuffed Naan",
        price: "From $8.00",
        variants: [
          { label: "Peshawari", price: "$8.00" },
          { label: "Chicken Tikka", price: "$9.00" },
          { label: "Aloo Pyaz", price: "$8.90" },
        ],
      },
      {
        name: "Cheese Naan Varieties",
        price: "From $7.90",
        variants: [
          { label: "Cheese", price: "$7.90" },
          { label: "Cheese & Garlic", price: "$8.20" },
          { label: "Cheese & Mushroom", price: "$8.50" },
        ],
      },
    ],
  },
  {
    id: "sides",
    title: "SIDES",
    items: [
      {
        name: "Garden Salad",
        tags: ["V"],
        price: "$11.00",
        description:
          "Fresh garden leaves, carrot, cucumber and red onion with a light dressing.",
      },
      {
        name: "Onion & Chilli Salad",
        tags: ["V", "VG option"],
        price: "$5.00",
        description: "Fresh onion and chilli salad.",
      },
      {
        name: "Boondi Raita",
        price: "$5.00",
        description: "Yoghurt with crisp chickpea flour pearls.",
      },
      {
        name: "Papadums",
        tags: ["V"],
        price: "$6.00",
        description: "Crisp lentil wafers.",
      },
      { name: "Mango Chutney", tags: ["V"], price: "$4.00" },
      { name: "Mint sauce", price: "$4.00" },
      { name: "Mixed Pickle", tags: ["V"], price: "$4.00" },
    ],
  },
  {
    id: "desserts",
    title: "DESSERTS",
    items: [
      {
        name: "Dessert Platter",
        price: "$21.00",
        description: "A selection of house-made kulfi, halwa and gulab jamun.",
      },
      {
        name: "Gulab Jamun",
        price: "$9.00",
        description: "Soft milk dumplings soaked in aromatic sugar syrup.",
      },
      {
        name: "Mango Rasmalai",
        price: "$9.00",
        description:
          "Soft cottage cheese dumplings in saffron and cardamom-infused milk.",
      },
      {
        name: "Moong Dal Halwa",
        price: "$11.00",
        description:
          "Traditional yellow lentil pudding slow-cooked with ghee and cardamom.",
      },
      {
        name: "Mango Kesar Kulfi",
        price: "$10.00",
        description: "Traditional Indian frozen dessert with rich mango flavour.",
      },
      {
        name: "Pistachio Kulfi",
        price: "$10.00",
        description: "Creamy Indian frozen dessert flavoured with pistachios.",
      },
    ],
  },
];

export const LUNCH_SPECIALS = {
  sections: [
    {
      id: "rice-bowls",
      title: "SIGNATURE RICE BOWLS",
      items: [
        {
          name: "Rajma Chawal",
          price: "$19.90",
          description:
            "Homestyle red kidney bean curry served over fragrant saffron rice, with crisp garden salad and mint sauce.",
        },
        {
          name: "Punjabi Chole Chawal",
          price: "$19.90",
          description:
            "Chickpeas simmered in aromatic Punjabi spices, served with saffron rice, fresh salad and mint sauce",
        },
        {
          name: "Grilled Chicken Tikka Bowl",
          price: "$19.90",
          description:
            "Tender tandoor-grilled chicken tikka over saffron rice, finished with our signature curry sauce, crisp salad and mint sauce.",
        },
        {
          name: "Indo-Chinese Chilli Bowl",
          price: "$19.90",
          description:
            "Wok-tossed chicken or paneer with capsicum, onions and tangy chilli-garlic sauce, served with saffron rice and crisp salad",
        },
      ],
    },
    {
      id: "value-meals",
      title: "VALUE MEALS",
      items: [
        {
          name: "Naan Meal",
          price: "$21.90",
          description:
            "Choose one curry, served with two naans: Butter Chicken, Lamb Rogan Josh, Beef Vindaloo, Vegetable Korma or Dal Makhani.",
        },
        {
          name: "Amritsari Aloo Kulcha",
          price: "$21.90",
          description:
            "Tandoor-baked kulcha filled with spiced potato, served with Punjabi chole, raita and pickle.",
        },
        {
          name: "Tandoori Platter Meal",
          price: "$21.90",
          description:
            "Chicken tikka, Amritsari fish and lamb seekh kebab with raita and garlic naan.",
        },
        {
          name: "Chicken Tikka Meal",
          price: "$21.90",
          description:
            "Three pieces of chicken tikka with mint yoghurt sauce and garlic naan.",
        },
      ],
    },
  ] as MenuCategory[],
  expressLunch: {
    title: "EXPRESS LUNCH",
    price: "$21.90",
    choiceTitle: "CHOICE OF ONE MAIN",
    choices:
      "Butter Chicken, Lamb Rogan Josh, Dal Makhani, Veg Korma, Aloo Matar Paneer or Seafood Curry (+$5 per person)",
    accompanimentsTitle: "ACCOMPANIMENTS",
    accompaniments:
      "Saffron basmati rice, plain or garlic naan, and papadum.",
  },
  greatIndianThali: {
    title: "THE GREAT INDIAN THALI",
    price: "$29.90",
    included: [
      { label: "Salad", value: "Garden salad" },
      { label: "Starter", value: "Chef's choice of 2 entrées" },
      { label: "Dal", value: "Dal tadka" },
      { label: "Bread", value: "Tandoori roti or butter naan" },
      { label: "Rice", value: "Green peas pulao" },
      { label: "Dessert", value: "Gulab jamun" },
      { label: "Condiments", value: "Boondi raita, mixed pickle and papadums" },
    ],
    mainsChoice: [
      "Paneer Butter Masala",
      "Palak Paneer",
      "Smoked Butter Chicken",
      "Awadhi Chicken Korma",
      "Rogan Josh",
      "Beef Vindaloo",
    ],
  },
};

export const DRINKS_MENU_SECTIONS: MenuCategory[] = [
  {
    id: "sparkling",
    group: "WINE",
    title: "SPARKLING",
    items: [
      {
        name: "Chain of Fire Brut Cuvee",
        price: "$8.5 / 35",
        description: "South East Australia | citrus | green apple | fine bubbles",
      },
      {
        name: "Wildflower Prosecco",
        price: "$10 / 45",
        description: "South East Australia | pear | apple blossom | fresh finish",
      },
    ],
  },
  {
    id: "white-wine",
    group: "WINE",
    title: "WHITE",
    items: [
      {
        name: "Chain of Fire Sauvignon Blanc",
        price: "$8.5 / 35",
        description: "South East Australia | citrus | passionfruit | fresh herbs",
      },
      {
        name: "Pikorua Sauvignon Blanc",
        price: "$9.5 / 42",
        description: "Marlborough, NZ | lime | tropical fruit | crisp finish",
      },
      {
        name: "Squealing Pig Sauvignon Blanc",
        price: "$47",
        description: "Marlborough, NZ | gooseberry | herbs | mineral",
      },
      {
        name: "Gambellara Monopolio Pinot Grigio",
        price: "$9.5 / 42",
        description: "Veneto, Italy | pear | citrus | clean finish",
      },
      {
        name: "Long Rail Gully Pinot Gris",
        price: "$10 / 48",
        description: "Murrumbateman, NSW | peach | pear | stone fruit",
      },
      {
        name: "Wynns Coonawarra Estate Riesling",
        price: "$9.5 / 45",
        description: "Coonawarra, SA | lime | floral | lively acidity",
      },
      {
        name: "Annie's Lane Chardonnay",
        price: "$9.5 / 45",
        description: "Clare Valley, SA | peach | citrus | subtle oak",
      },
    ],
  },
  {
    id: "rose-wine",
    group: "WINE",
    title: "ROSE",
    items: [
      {
        name: "Luna Rosa Rosado",
        price: "$9 / 37",
        description: "Central Ranges, NSW | strawberry | watermelon | dry finish",
      },
      {
        name: "Long Rail Gully Rose",
        price: "$10.50 / 39.90",
        description:
          "Canberra District | rose petals | strawberry | Pinot spice | crisp finish",
      },
      {
        name: "Moet & Chandon",
        price: "$99",
        description: "France | citrus | brioche | elegant finish",
      },
    ],
  },
  {
    id: "red-wine",
    group: "THE MAHARAJA LIST",
    title: "RED",
    items: [
      {
        name: "Chain of Fire Shiraz Cabernet",
        price: "$8.5 / 35",
        description: "South East Australia | dark berries | spice | soft tannins",
      },
      {
        name: "Eden Road Pinot Noir",
        price: "$12 / 55",
        description: "Canberra District | cherry | red berries | gentle spice",
      },
      {
        name: "Mitolo Jester Shiraz",
        price: "$9.5 / 45",
        description: "McLaren Vale, SA | plum | blackberry | peppery spice",
      },
      {
        name: "Long Rail Gully Shiraz",
        price: "$10 / 48",
        description: "Murrumbatman, NSW | spice | red fruit | plum",
      },
      {
        name: "Majella Composer Cabernet",
        price: "$9 / 42",
        description: "Coonawarra, SA | blackcurrant | cedar | fine tannins",
      },
    ],
  },
  {
    id: "cellar-treasures",
    group: "THE MAHARAJA LIST",
    title: "TREASURES OF THE CELLAR",
    items: [
      {
        name: "Pikes Riesling",
        price: "$49",
        description: "Lime | green apple | mineral finish",
      },
      {
        name: "Penfolds Max's Shiraz",
        price: "$55",
        description: "South Australia | dark fruit | mocha | generous finish",
      },
      {
        name: "Hentley Farm Villain & Vixen",
        price: "$48",
        description: "Red berries | spice | silky finish",
      },
      {
        name: "Wolf Blass Grey Label Cabernet",
        price: "$62",
        description: "Langhorne Creek | bramble | eucalypt | fine tannins",
      },
    ],
  },
  {
    id: "beer-cider",
    group: "BEER, CIDER & SPIRITS",
    title: "BEER & CIDER",
    items: [
      {
        name: "On tap",
        price: "$14",
        description: "(Kingfisher / Asahi / Crankshaft)",
      },
      { name: "Cascade Premium Light", price: "$9.5" },
      { name: "Hahn Super Dry", price: "$9.5" },
      { name: "Peroni", price: "$9.5" },
      { name: "Corona", price: "$9.5" },
      { name: "Great Northern", price: "$9.5" },
      { name: "Pear Cider", price: "$9.5" },
      { name: "James Squire 150 Lashes Pale Ale", price: "$9.50" },
    ],
  },
  {
    id: "spirits",
    group: "BEER, CIDER & SPIRITS",
    title: "HOUSE, TOP SHELF & SINGLE MALT",
    items: [
      { name: "Vodka", price: "$10.5 / 12.5", description: "House / Top Shelf" },
      { name: "Gin", price: "$10.5 / 12.5", description: "House / Top Shelf" },
      { name: "Rum", price: "$10.5 / 12.5", description: "House / Top Shelf" },
      { name: "Bourbon", price: "$10.5 / 12.5", description: "House / Top Shelf" },
      {
        name: "Scotch & Whisky",
        price: "$10.5 / 12.5",
        description: "House / Top Shelf",
      },
      { name: "Brandy", price: "$10.5 / 12.5", description: "House / Top Shelf" },
      {
        name: "Glenlivet 12Y",
        price: "$14",
        description: "Single Malt | 12 years",
      },
      {
        name: "Glenfiddich 15Y",
        price: "$19",
        description: "Single Malt | 15 years",
      },
      {
        name: "Glenfiddich 18Y",
        price: "$23",
        description: "Single Malt | 18 years",
      },
      {
        name: "Indian pours",
        price: "Please ask",
        description: "Current selection available from our team",
      },
    ],
  },
  {
    id: "cocktails",
    group: "COCKTAILS",
    title: "CLASSICS & FAVOURITES",
    items: [
      {
        name: "Cosmopolitan",
        price: "$16.5",
        description: "Vodka | orange curacao | cranberry | lime",
      },
      {
        name: "Moscow Mule",
        price: "$16.5",
        description: "Vodka | ginger beer | lime",
      },
      {
        name: "Passionate Pina",
        price: "$16.5",
        description: "Malibu | Bacardi | pineapple | passionfruit",
      },
      {
        name: "Mango Madness",
        price: "$17.5",
        description: "Vodka | mango | lime | grenadine",
      },
      {
        name: "Blu Lagoon",
        price: "$16.5",
        description: "Vodka | blue curacao | lime | lemonade",
      },
      {
        name: "Long Island Iced Tea",
        price: "$20",
        description: "Rum | vodka | gin | tequila | cola",
      },
      {
        name: "Classic Margarita",
        price: "$17.5",
        description: "Tequila | orange liqueur | lime",
      },
      {
        name: "Espresso Martini",
        price: "$17.5",
        description: "Vodka | coffee liqueur | espresso",
      },
      {
        name: "Mojito",
        price: "$17.5",
        description: "Mint / Blueberry | Bacardi | lime | mint | soda",
      },
      {
        name: "Peach Martini",
        price: "$17.5",
        description: "Gin | Southern Comfort | peach | lemon",
      },
      {
        name: "Whisky Sour",
        price: "$17.5",
        description: "Whisky | lemon | syrup | egg white",
      },
      {
        name: "Aperol Spritz",
        price: "$16.5",
        description: "Aperol | Prosecco | soda | orange",
      },
      {
        name: "Mudslide",
        price: "$18.5",
        description: "Vodka | Kahlua | Baileys",
      },
    ],
  },
  {
    id: "desi-cocktails",
    group: "DESI & ZERO PROOF",
    title: "DESI COCKTAILS",
    items: [
      {
        name: "Mumbai Buzz",
        price: "$17.9",
        description: "Rum | whisky | citrus | syrup",
      },
      {
        name: "Paan Mojito",
        price: "$17.9",
        description: "Bacardi | paan | mint | lemon",
      },
      {
        name: "Vodka Shikanji",
        price: "$17.9",
        description: "Masala lemonade | vodka",
      },
      {
        name: "Delhi 6",
        price: "$17.9",
        description: "Vodka | lime | Tabasco | salt | guava",
      },
    ],
  },
  {
    id: "luxury-mocktails",
    group: "DESI & ZERO PROOF",
    title: "LUXURY MOCKTAILS",
    items: [
      {
        name: "Cranberry Cooler",
        price: "$15.50",
        description: "Lime | cranberry | soda",
      },
      {
        name: "Pineapple Ginger Crush",
        price: "$15.90",
        description: "Pineapple | lemon | syrup | soda",
      },
      {
        name: "Virgin Mojito",
        price: "$16.90",
        description: "Mint / Blueberry / Paan | lime | mint | soda",
      },
      {
        name: "Modi Punch",
        price: "$15.90",
        description: "Citrus | tropical fruit | grenadine",
      },
      {
        name: "Cool Passion",
        price: "$15.90",
        description: "Passionfruit | mint | pineapple | orange",
      },
      {
        name: "Mango Mule",
        price: "$16.90",
        description: "Mango | lime | cucumber | ginger beer",
      },
    ],
  },
  {
    id: "soft-refreshing",
    group: "NON-ALCOHOLIC",
    title: "SOFT & REFRESHING",
    items: [
      {
        name: "Soft Drinks",
        price: "$6.9",
        description: "Coke / CokeZero / Lemonade",
      },
      { name: "Fresh Lime Drink", price: "$6.9" },
      { name: "Shikanji", price: "$7.9" },
      { name: "Lassi", price: "$8.9", description: "Mango / Rose / Salty" },
      {
        name: "Juices",
        price: "$6.9",
        description: "Orange / Apple / Pineapple / Cranberry / Mango",
      },
      { name: "Lemon Lime & Bitters", price: "$9.9" },
      { name: "Fresh Lime Drink Ginger Ale", price: "$7.9" },
      { name: "Sparkling Mineral Water (330 ml)", price: "$6.9" },
      { name: "Carlton Non-Alcoholic Beer", price: "$9.5" },
    ],
  },
];

export const BANQUET_FEASTS = [
  {
    name: "The Blu Ginger Feast",
    price: "$55 pp",
    minimum: "Minimum 2 Guests",
    subtitle: "Classic Indian sharing banquet",
    starters: ["Angara Chicken Tikka", "Lamb Seekh Kebab", "Kurkuri Bhindi"],
    mains: ["Smoked Butter Chicken", "Lamb Rogan Josh", "Dal Makhani"],
    sides: "Basmati Rice · Assorted Naan · Boondi Raita",
    dessert: "Gulab Jamun",
  },
  {
    name: "The Signature Feast",
    price: "$69 pp",
    minimum: "Minimum 4 Guests",
    subtitle: "A contemporary journey through our signature creations",
    starters: [
      "Kale Patta Chaat",
      "Lamb Keema Tacos",
      "Coriander Malai Chicken Tikka",
      "Grilled Mango Prawns",
    ],
    mains: [
      "Zaffrani Malai Kofta",
      "Smoky Butter Chicken",
      "Awadhi Chicken Korma",
      "Lagan Ka Jheenga",
    ],
    sides: "Green Peas Pulao · Assorted Naan · Boondi Raita",
    dessert: "Mango Kesar Kulfi",
  },
  {
    name: "The Vegetarian Feast",
    price: "$69 pp",
    minimum: "Minimum 2 Guests",
    subtitle: "A celebration of regional Indian vegetarian cuisine",
    starters: [
      "Makhana & Avocado Bhel",
      "Malai Chaap",
      "Tushe Paneer Tikka",
    ],
    mains: [
      "Paneer Lababdar",
      "Roasted Pumpkin & Coconut Curry",
      "Dal Makhani",
    ],
    sides: "Green Peas Pulao · Assorted Naan · Boondi Raita",
    dessert: "Mango Kesar Kulfi",
  },
];

export const GREAT_INDIAN_BANQUET = {
  title: "The Great Indian Banquet",
  price: "$99.90 per person · minimum 4 guests",
  courses: [
    {
      course: "Course 1",
      title: "Amuse-Bouche",
      description: "A little surprise from the chef to awaken your palate.",
      pairing: "Champagne Brut, South Australia",
    },
    {
      course: "Course 2",
      title: "Chaat",
      description: "Chef's selection of chaat.",
      pairing: "Riesling, Wynns Coonawarra, SA",
    },
    {
      course: "Course 3",
      title: "Grills",
      description:
        "Non-vegetarian: Chicken Tikka / Seekh Kebab / Amritsari Fish · Vegetarian: Paneer Tikka Shashlik / Chilli Paneer / Malai Soya Chaap",
      pairing: "Pinot Noir, Murrumbateman, NSW",
    },
    {
      course: "Course 4",
      title: "Mains",
      description:
        "Choice of three main dishes from our menu. Lamb, goat + beef curry + Seafood curry",
      pairing: "Cabernet Sauvignon, South Australia",
    },
    {
      course: "Course 5",
      title: "Dessert · Moong Dal Halwa",
      description:
        "Slow-cooked moong lentils with saffron, cardamom and pistachio.",
      pairing: "",
    },
  ],
  accompaniments:
    "Dal makhani · Saffron basmati rice · Naan · Raita · Papadum · Mango chutney",
  notes: [
    "All dishes are served sharing style. The selected feast must be ordered by the entire table.",
    "All prices include GST.",
    "Corkage: $5 per person.",
    "10% surcharge applies on public holidays.",
    "Our kitchen is Halal certified. Please advise our team of any allergies or dietary requirements.",
  ],
};

export const DESSERTS_COFFEE_SECTIONS: MenuCategory[] = [
  {
    id: "traditional-desserts",
    title: "Traditional Desserts",
    items: [
      {
        name: "Dessert Platter",
        price: "$18.90",
        description:
          "Grand selection of homemade Mango kulfi, Pistachio kulfi and warm Gulab Jamun.",
      },
      {
        name: "Gulab Jamun (2 pcs)",
        price: "$8.90",
        description:
          "Golden brown cottage cheese dumplings soaked in warm honey and cardamom syrup.",
      },
      {
        name: "Rasmalai (2 pcs)",
        price: "$9.90",
        description:
          "Homemade soft cottage cheese dumplings bathed in cold, rich saffron malai syrup.",
      },
      {
        name: "Mango Kulfi / Pistachio Kulfi",
        price: "$8.90",
        description:
          "North Indian specialties! Homemade frozen dairy ice cream topped with mango puree or crushed roasted pistachios.",
      },
      {
        name: "Figs & Dates Kulfi",
        price: "$8.90",
        description:
          "Homemade frozen delish churned with organic dates, figs and roasted almonds.",
      },
      {
        name: "Gajjar Halwa",
        price: "$8.90",
        description:
          "A traditional carrot pudding enhanced with cashews, cardamom and golden raisins. Served warm.",
      },
      {
        name: "Baileys Ice Cream / Vanilla with Lychees",
        price: "$12.90 / $9.90",
        description:
          "Chocolate ice cream topped with rich Baileys Irish Cream liqueur.",
      },
    ],
  },
  {
    id: "barista-coffee-chai",
    title: "Barista Coffee, Chai & Teas",
    items: [
      {
        name: "Authentic Masala Chai",
        price: "$4.00",
        description:
          "Traditional slow-brewed Indian spiced milk tea with green cardamom, cloves, ginger and cinnamon.",
      },
      {
        name: "Flat White / Cappuccino / Latte",
        price: "$4.00 - $4.50",
        description: "Freshly ground espresso with steamed milk.",
      },
      {
        name: "Herbal & Black Teas",
        price: "$3.90",
        description:
          "Chamomile, Peppermint, Green Tea, English Breakfast, Earl Grey.",
      },
      {
        name: "Liquor Coffees",
        price: "$12.50",
        description: "Irish whisky, Kahlua, Baileys, Tia Maria, or Cointreau.",
      },
    ],
  },
];

export const DEMO_TABS: {
  id: string;
  label: string;
  categories: MenuCategory[];
}[] = [
  {
    id: "dinner",
    label: "Dinner À La Carte",
    categories: [
      {
        id: "demo-entree",
        title: "Entrée - शुरुआत",
        items: [
          {
            name: "Onion Bhajia (3 pcs)",
            tags: ["GF"],
            price: "$11.90",
            description:
              "Chopped onion dipped in a chickpea batter and crisp fried, served with mint sauce.",
          },
          {
            name: "Vegetable Samosa (2 pcs)",
            price: "$12.90",
            description:
              "Mashed potatoes, peas and spices filled in a pyramid pastry and crisp fried, served with mint sauce.",
          },
          {
            name: "Gheeya Mushroom Tikka (4 pcs)",
            tags: ["GF"],
            price: "$18.90",
            description:
              "Button mushroom with Cheese filling, blending with masala then cooked in tandoor to give it a smoky flavour.",
          },
          {
            name: "Chicken 65 / Paneer 65",
            price: "$18.90",
            description:
              "South Indian specialty infused with 5 spices, herbs, deep fried and tossed with curry leaves, chillies and chef's special yoghurt sauce.",
          },
          {
            name: "Manchurian (Chicken / Paneer / Veg)",
            price: "$18.90",
            description:
              "Southern fusion battered, deep fried and tossed in homemade savory Manchurian sauce.",
          },
          {
            name: "Chilly (Chicken / Paneer / Mushroom)",
            price: "$18.90",
            description:
              "Pan Asian Fusion tossed in house special chilly sauce, spring onion and assorted bell peppers.",
          },
          {
            name: "Murgh Malai Kebab (4 pcs)",
            price: "$18.90",
            description:
              "Chicken marinated in fine fresh herbs, spices & cream. Cooked in tandoor and served with mint sauce.",
          },
          {
            name: "Haryali Paneer Tikka (3 pcs)",
            price: "$16.90",
            description:
              "Paneer cubes marinated in mint, coriander, ginger, spices and hung yoghurt and BBQ in tandoor.",
          },
          {
            name: "Tandoori Chicken Tikka (3 pcs)",
            tags: ["GF"],
            price: "$17.90",
            description:
              "Tender chicken fillet marinated in yoghurt, authentic tandoori spices and roasted in the clay tandoor.",
          },
          {
            name: "Peshwari Seekh Kebab (3 pcs)",
            tags: ["GF"],
            price: "$16.90",
            description:
              "Grilled lamb mince in special peshwari spices served with mint and yoghurt sauce.",
          },
          {
            name: "Choppon Kebab (4 pcs)",
            tags: ["GF"],
            price: "$21.90",
            description:
              "Succulent baby lamb chops marinated in yoghurt, ginger and garlic with selected spices and broiled in tandoor.",
          },
          {
            name: "Amritsari Fish Fry (4 pcs)",
            tags: ["GF"],
            price: "$19.90",
            description:
              "Ling fillet marinated in special house made spices, ajwain, deep fried to perfection with mint yoghurt chutney.",
          },
        ],
      },
      {
        id: "demo-chicken",
        title: "Chicken Curries - मुरगा",
        items: [
          {
            name: "Butter Chicken (mild)",
            tags: ["GF", "Signature"],
            price: "$25.90",
            description:
              "Boneless chicken pieces cooked in tandoor then finished in rich creamy tomato based sauce.",
          },
          {
            name: "Chicken Tikka Masala (mild - med)",
            tags: ["GF"],
            price: "$25.90",
            description:
              "Tandoori chicken fillets cooked with sliced tomatoes, capsicum, onion, fresh coriander and masala sauce.",
          },
          {
            name: "Muglai Chicken (med)",
            tags: ["GF"],
            price: "$25.90",
            description:
              "Cooked in a rich gravy of cashews, almonds, egg white, Kashmiri chilly, garam masala and finished in brown onion & tomato gravy.",
          },
          {
            name: "Methi Murgh (med)",
            tags: ["GF"],
            price: "$25.90",
            description:
              "House special thigh fillet cooked in a rich and aromatic gravy of fenugreek leaves, cashews and fresh cream.",
          },
          {
            name: "Dhaba Style Chicken Curry (med)",
            tags: ["GF"],
            price: "$25.90",
            description:
              "Bone-in chicken cooked with tomato, onion and other Indian spices. The original chicken curry from Punjab by-lanes.",
          },
          {
            name: "Desi Chicken (med - hot)",
            tags: ["GF"],
            price: "$25.90",
            description:
              "Homestyle chicken curry with chef's own recipe with touch of fenugreek leaves, garam masala and fresh coriander.",
          },
        ],
      },
      {
        id: "demo-classic",
        title: "Classic Curries (Lamb / Beef / Goat)",
        items: [
          {
            name: "Lamb Rogan Josh (mild - med)",
            price: "$26.90",
            description:
              "Popular preparation of lamb curry from North India with rich gravy, fresh tomatoes and finished with coriander.",
          },
          {
            name: "Railway Canteen Goat Curry (med)",
            tags: ["GF"],
            price: "$26.90",
            description:
              "Tender goat on the bone cooked with authentic North Indian spices.",
          },
          {
            name: "Vindaloo (Lamb / Beef) (hot)",
            tags: ["GF"],
            price: "$26.90",
            description:
              "Goan specialty, boneless meat matured in unique blend of aromatic spices and vinegar for distinctive piquancy.",
          },
          {
            name: "Saagwala (Lamb / Beef) (mild - med)",
            tags: ["GF"],
            price: "$26.90",
            description:
              "Punjabi favourite made with puree of English spinach, spices and garam masala.",
          },
          {
            name: "Korma (Lamb / Beef) (mild)",
            tags: ["GF"],
            price: "$26.90",
            description:
              "Mild preparation of ground roasted cashew nuts, hint of cardamom and fresh cream.",
          },
          {
            name: "Kashmiri Lamb Shank",
            tags: ["GF"],
            price: "$28.90",
            description:
              "Shank of lamb simmered overnight in ground spices, fennel seeds, baby potatoes in tomato onion gravy. Fit for Maharajas.",
          },
        ],
      },
      {
        id: "demo-platters",
        title: "Sharing Platters & Street Food",
        items: [
          {
            name: "Vegetable Platter (for 2)",
            price: "$26.90",
            description:
              "Platter of crisp fried onion bajjia, hara bara kebab, palak patha chaat and veg curry puffs.",
          },
          {
            name: "Chefs Tandoori Platter (for 2)",
            tags: ["GF"],
            price: "$35.90",
            description:
              "Selected pieces of tandoori chicken tikka, pishwari kebab and lamb loin chops served with mint sauce.",
          },
          {
            name: "Blu Ginger Platter (for 2)",
            tags: ["GF"],
            price: "$38.90",
            description:
              "Selected pieces of tandoori chicken tikka, tandoori prawns and Amritsari fish served with a mint sauce.",
          },
          {
            name: "Palak Patha Chaat / Papdi Chaat",
            tags: ["GF"],
            price: "$15.90",
            description:
              "Batter fried spinach combined with chickpeas, potatoes and topped with yogurt tamarind sauce.",
          },
          {
            name: "Pani Puri Shots (6 pcs)",
            tags: ["V"],
            price: "$12.90",
            description:
              "Crispy hollow semolina puffs filled with potatoes, onion, chickpeas and a side of tangy mint & tamarind water.",
          },
        ],
      },
      {
        id: "demo-seafood",
        title: "Seafood - समुंदरी",
        items: [
          {
            name: "Goan Fish Curry (mild - med)",
            tags: ["GF"],
            price: "$26.90",
            description:
              "Fresh ling fillet cooked in a sauce of coriander, cumin, turmeric powder, coconut and kokum.",
          },
          {
            name: "Seafood Allepy (med - hot)",
            tags: ["GF"],
            price: "$27.90",
            description:
              "Kerala combination of scallops, ling fish and green prawns with green mango, coconut and tamarind.",
          },
          {
            name: "Prawn Malabar (mild - med)",
            tags: ["GF"],
            price: "$26.90",
            description:
              "Succulent shelled prawns simmered in rich coconut milk and delicate southern spices.",
          },
        ],
      },
      {
        id: "demo-veg",
        title: "Vegetarian - शाकाहारी",
        items: [
          {
            name: "Paneer Butter Masala (mild)",
            tags: ["GF"],
            price: "$24.90",
            description:
              "Cooked in rich flavours of cream, yogurt, ground cashews and hint of spices.",
          },
          {
            name: "Palak Paneer (mild - med)",
            tags: ["GF"],
            price: "$24.90",
            description:
              "Puree of fresh leafy spinach cooked with cottage cheese cubes and fragrant spices.",
          },
          {
            name: "Dal Makhni (mild)",
            tags: ["GF"],
            price: "$23.90",
            description:
              "Black lentils and red kidney beans simmered overnight with fresh tomatoes, butter and fenugreek leaves.",
          },
          {
            name: "Dal Tadka (mild - med)",
            tags: ["GF", "V"],
            price: "$23.90",
            description:
              "Yellow lentils tempered with cumin, onion, garlic, ginger and ripe tomatoes.",
          },
          {
            name: "Aloo Gobi (med)",
            tags: ["GF", "V"],
            price: "$24.90",
            description:
              "Cauliflower florets and potatoes tempered with onion, cumin, tomato, green peas and spices.",
          },
          {
            name: "Charred Smoked Eggplant Bhartha",
            tags: ["GF", "V"],
            price: "$24.90",
            description:
              "Eggplants roasted in tandoori oven, cooked with onions, tomatoes and blended with herbs.",
          },
        ],
      },
      {
        id: "demo-rice-breads",
        title: "Rice, Biryani & Tandoori Breads",
        items: [
          {
            name: "Basmati Saffron Rice (per person)",
            price: "$4.50",
            description:
              "Fragrant aged basmati rice infused with premium saffron threads.",
          },
          {
            name: "Dum Biryani (Chicken / Lamb)",
            tags: ["GF"],
            price: "$25.90",
            description:
              "Basmati rice sealed with boneless meat in aromatic whole spices, served with raita.",
          },
          {
            name: "Vegetable Biryani",
            tags: ["GF"],
            price: "$23.90",
            description:
              "Aged basmati rice cooked with garden fresh vegetables and saffron.",
          },
          {
            name: "Plain Naan / Garlic Naan",
            price: "$4.90 / $5.50",
            description:
              "Fluffy leavened bread baked fresh against the clay tandoor wall with garlic & butter.",
          },
          {
            name: "Cheese Naan / Cheese & Garlic Naan",
            price: "$7.50",
            description:
              "Stuffed with melted tasty cheddar cheese, fresh coriander and roasted garlic.",
          },
          {
            name: "Roti / Lacha Paratha",
            price: "$4.90 / $6.20",
            description:
              "Wholemeal tandoor bread / Multi-layered flaky wholemeal paratha.",
          },
        ],
      },
    ],
  },
  {
    id: "lunch",
    label: "Lunch Specials",
    categories: [
      {
        id: "demo-lunch",
        title: "Available Lunch Only (All Days · 12:00 PM – 3:00 PM)",
        items: [
          {
            name: "Maharaja Thali (Veg or Non-Veg)",
            tags: ["House Special"],
            price: "$25.90",
            description:
              "Chef's choice of 3 curries served with rice, naan, salad, pickle, papadums and dessert of the day.",
          },
          {
            name: "Keema Pav / Naan",
            price: "$17.90 / $19.90",
            description:
              "Curried lamb mince, green peas, fresh coriander. Served with 2 pcs of naan or toasted pav rolls.",
          },
          {
            name: "Pav Bhaji",
            price: "$17.90",
            description:
              "Spicy vegetable curry mash served with 2 pcs toasted butter bread rolls, red onion and fried green chilly.",
          },
          {
            name: "Indo Chinese Gravy Lunch",
            price: "$19.90",
            description:
              "Choice of Chilly Chicken, Chilly Paneer, Manchurian Paneer, or Manchurian Chicken. Served with rice, salad & papadums.",
          },
          {
            name: "Tandoori Kulcha (2 pcs)",
            price: "$18.90",
            description:
              "Served with raita and pickle. Choice of: Aloo Pyaz, Onion Paneer, Corn & Paneer, or Cauliflower.",
          },
          {
            name: "Tandoori Grilled Platter",
            price: "$18.90",
            description:
              "Selected pieces of grilled chicken tikka, lamb cutlet and seekh kebab. Served with mint yoghurt sauce, garlic naan and fresh salad.",
          },
          {
            name: "Mix Seafood Platter",
            price: "$19.90",
            description:
              "Grilled tiger prawn, Amritsari fish and crumbed calamari served with mint yoghurt sauce, salad and garlic naan.",
          },
          {
            name: "Chilly & Garlic Fish / Prawns",
            price: "$23.90",
            description:
              "Tossed with onion, peppers, house chilly sauce. Served with basmati rice, salad and naan.",
          },
          {
            name: "Seafood Curry Express (Fish or Prawns)",
            price: "$23.90",
            description:
              "Choice of Panjim Fish or Prawn curry in chef's own special sauce. Served with rice, salad and naan.",
          },
        ],
      },
    ],
  },
  {
    id: "drinks",
    label: "Wine, Cocktails & Drinks",
    categories: [
      {
        id: "demo-cocktails",
        title: "Signature Cocktails",
        items: [
          {
            name: "Cosmopolitan",
            price: "$14.00",
            description:
              "Vodka shaken with orange curacao, cranberry juice and a squeeze of lime.",
          },
          {
            name: "Espresso Martini",
            price: "$14.00",
            description:
              "Vodka, coffee liqueur and fresh espresso shaken with a touch of sugar and served neat.",
          },
          {
            name: "Blu Ginger Collins",
            price: "$14.00",
            description:
              "Refreshing concoction of Bourbon, lemon juice, Gomme syrup charged with club soda.",
          },
          {
            name: "Mojito",
            price: "$14.00",
            description:
              "Bacardi Rum built tall over ice with fresh lime juice, mint, hint of sugar, charged with soda.",
          },
          {
            name: "Moscow Mule",
            price: "$12.00",
            description:
              "Vodka built over ice then charged with ginger beer and finished with a hint of lime.",
          },
          {
            name: "Nariyal Pani Cocktail",
            price: "$12.90",
            description:
              "Refreshing blend of nutty coconut water, Bacardi, Malibu & freshly squeezed lime juice.",
          },
        ],
      },
      {
        id: "demo-wines",
        title: "Beers, Cider & Australian Wines",
        items: [
          {
            name: "Kingfisher Indian Lager / Corona / Asahi",
            price: "$7.00",
            description: "Bottled beers perfectly paired with Indian curries.",
          },
          {
            name: "Nick O'Leary Riesling (Canberra District ACT)",
            price: "Bottle $40.00",
            description:
              "Local Canberra wine with crushed rose petals and freshly squeezed lime, balanced acidity.",
          },
          {
            name: "Nick O'Leary Shiraz (Canberra District ACT)",
            price: "Bottle $40.00",
            description:
              "Elegant Canberra fragrance of blackberry, spice and white pepper, silky mouthfeel.",
          },
          {
            name: "Fickle Mistress Pinot Noir (Marlborough NZ)",
            price: "Glass $8.00 / Bottle $36.00",
            description:
              "Aromas of spicy plum & dark cherries laced with vanilla and subtle smokiness.",
          },
          {
            name: "Penfolds Koonunga Hill 76 Shiraz Cabernet",
            price: "Glass $7.50 / Bottle $30.00",
            description:
              "Wild berries, chocolate malt notes and supportive oak structure.",
          },
          {
            name: "Rothbury Estate Sparkling Cuvée",
            price: "Glass $6.50 / Bottle $28.00",
            description:
              "Zesty citrus & sherbet aromas, refreshing apple & melon palate.",
          },
          {
            name: "Moët & Chandon NV Champagne (France)",
            price: "Bottle $99.00",
            description:
              "World-renowned French champagne with delicate fine bead and harmony.",
          },
        ],
      },
      {
        id: "demo-mocktails",
        title: "Mocktails & Non-Alcoholic",
        items: [
          {
            name: "Mango Lassi / Rose Lassi",
            price: "$4.90",
            description:
              "Cool and creamy traditional drink made from churned yoghurt and mango puree.",
          },
          {
            name: "Virgin Mojito",
            price: "$9.50",
            description:
              "Built tall over ice with lime juice, fresh mint leaves, charged with soda water.",
          },
          {
            name: "Fresh Lime Drink",
            price: "$3.80",
            description:
              "Very refreshing homemade Indian cooler made using fresh squeezed lime.",
          },
          {
            name: "Lemon, Lime & Bitters / Ginger Beer",
            price: "$4.90 / $5.50",
            description: "Classic Australian non-alcoholic refreshments.",
          },
        ],
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts & Coffee",
    categories: DESSERTS_COFFEE_SECTIONS,
  },
];
