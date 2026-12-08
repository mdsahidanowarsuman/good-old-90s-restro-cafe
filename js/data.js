/**
 * Good Old 90s Restro Cafe — Authentic Menu, Dish Spotlights & Gallery Data
 * All image paths are resolved relative to the current page root via data-asset-base.
 */
(function (root) {
  'use strict';

  var COOKING_SPOTS = [
    {
      id: 'fish-chips',
      title: 'Fish & Chips',
      subtitle: 'Crispy golden Bhetki fillet & tartar dip',
      price: '₹249',
      image: 'assets/images/platter-continental.jpg',
      note: 'Our Barasat bestseller — Kolkata-style golden crumb-fried Bhetki served piping hot with house tartar dip, spiced fries, and fresh lemon.'
    },
    {
      id: 'burgers',
      title: 'Gourmet Burgers',
      subtitle: 'Stacked juicy patties & molten cheddar',
      price: '₹179',
      image: 'assets/images/platter-continental.jpg',
      note: 'Toasted brioche buns loaded with smoky grilled chicken or crispy herb-paneer patties, melted cheddar, crunchy slaw, and masala fries.'
    },
    {
      id: 'pastas',
      title: 'Creamy Pastas',
      subtitle: 'Alfredo, Arrabbiata & Pink Sauce penne',
      price: '₹199',
      image: 'assets/images/platter-continental.jpg',
      note: 'Slow-simmered cheesy garlic white sauce, tangy basil red sauce, or balanced pink sauce tossed with olives, sweet corn, and garlic bread.'
    },
    {
      id: 'momos',
      title: 'Pan-Fried Momos',
      subtitle: 'Sizzling schezwan & chili garlic glaze',
      price: '₹149',
      image: 'assets/images/momos-oriental.jpg',
      note: 'Hand-folded dumplings seared crisp on iron skillets and tossed in our smoky house schezwan chili glaze with toasted sesame and spring onions.'
    },
    {
      id: 'coffee-shakes',
      title: 'Cold Coffee & Shakes',
      subtitle: 'Frosted brews, Oreo shakes & cheesecakes',
      price: '₹139',
      image: 'assets/images/coffee-shakes-cheesecake.jpg',
      note: 'Whipped café-style cold coffee, thick Oreo brownie freakshakes, and velvety baked blueberry cheesecake made for long 90s adda sessions.'
    }
  ];

  var MENU_CATEGORIES = [
    {
      id: 'continental',
      title: 'Continental & House Signatures',
      items: [
        {
          name: 'Classic Kolkata Fish & Chips',
          price: '₹249',
          meta: 'Non-Veg · Bestseller',
          desc: 'Golden crumb-fried Bhetki fillets served with spiced fries and creamy house tartar dip.',
          image: 'assets/images/platter-continental.jpg',
          imagePos: '16% 86%',
          imageScale: 1.55,
          veg: false,
          signature: true
        },
        {
          name: 'Crispy Fish Fingers (6 pcs)',
          price: '₹219',
          meta: 'Non-Veg · House Favourite',
          desc: 'Crunchy golden fish strips seasoned with kasundi-mustard herbs and tangy dip.',
          image: 'assets/images/north-indian-platter.jpg',
          imagePos: '52% 84%',
          imageScale: 1.65,
          veg: false,
          signature: true
        },
        {
          name: 'Cheesy Peri-Peri Loaded Fries',
          price: '₹149',
          meta: 'Veg · Crowd Favourite',
          desc: 'Crisp hand-cut fries tossed in smoky peri-peri spice and drizzled with cheddar sauce.',
          image: 'assets/images/north-indian-platter.jpg',
          imagePos: '22% 72%',
          imageScale: 1.75,
          veg: true,
          signature: false
        },
        {
          name: 'Grilled Chicken Steak Platter',
          price: '₹289',
          meta: 'Non-Veg · Signature',
          desc: 'Herb-marinated grilled chicken breast with pepper jus, buttered veggies, and herbed rice.',
          image: 'assets/images/platter-continental.jpg',
          imagePos: '50% 45%',
          imageScale: 1.05,
          veg: false,
          signature: true
        }
      ]
    },
    {
      id: 'burgers-pastas',
      title: 'Burgers, Sandwiches & Pastas',
      items: [
        {
          name: '90s Retro Grilled Chicken Burger',
          price: '₹179',
          meta: 'Non-Veg · Signature',
          desc: 'Chargrilled chicken patty, melted cheddar, smoky chipotle mayo, and crispy salted fries.',
          image: 'assets/images/platter-continental.jpg',
          imagePos: '86% 62%',
          imageScale: 1.62,
          veg: false,
          signature: true
        },
        {
          name: 'Creamy Alfredo Penne Pasta',
          price: '₹199',
          meta: 'Veg · Bestseller',
          desc: 'Velvety parmesan-garlic cream sauce with bell peppers, olives, herbs, and garlic toast.',
          image: 'assets/images/platter-continental.jpg',
          imagePos: '50% 24%',
          imageScale: 1.68,
          veg: true,
          signature: true
        },
        {
          name: 'Crispy Herb Paneer Burger',
          price: '₹165',
          meta: 'Veg · Campus Classic',
          desc: 'Crunchy spiced paneer slab, caramelized onions, lettuce, and tangy mint-mayo.',
          image: 'assets/images/platter-continental.jpg',
          imagePos: '80% 54%',
          imageScale: 1.4,
          veg: true,
          signature: false
        },
        {
          name: 'Smoky Pink Sauce Penne',
          price: '₹215',
          meta: 'Veg / Chicken Option',
          desc: 'Rich blend of tangy Arrabbiata tomato and creamy Alfredo topped with toasted oregano.',
          image: 'assets/images/platter-continental.jpg',
          imagePos: '46% 32%',
          imageScale: 1.5,
          veg: true,
          signature: false
        }
      ]
    },
    {
      id: 'chinese-oriental',
      title: 'Chinese, Oriental & Momos',
      items: [
        {
          name: 'Sizzling Pan-Fried Schezwan Momos',
          price: '₹149',
          meta: 'Veg / Chicken · Signature',
          desc: 'Six crisp-bottomed momos glazed in fiery schezwan chili garlic sauce and sesame.',
          image: 'assets/images/momos-oriental.jpg',
          imagePos: '16% 68%',
          imageScale: 1.7,
          veg: true,
          signature: true
        },
        {
          name: 'Chilli Prawn Fried Rice',
          price: '₹239',
          meta: 'Non-Veg · Bestseller',
          desc: 'Wok-tossed fragrant rice with juicy prawns, burnt garlic, scallions, and chili oil.',
          image: 'assets/images/momos-oriental.jpg',
          imagePos: '78% 82%',
          imageScale: 1.75,
          veg: false,
          signature: true
        },
        {
          name: 'Kolkata Style Dry Chilli Chicken',
          price: '₹219',
          meta: 'Non-Veg · House Classic',
          desc: 'Crispy wok-glazed chicken cubes tossed with capsicum, green chilies, and dark soy.',
          image: 'assets/images/momos-oriental.jpg',
          imagePos: '92% 52%',
          imageScale: 1.85,
          veg: false,
          signature: true
        },
        {
          name: 'Hakka Noodles & Manchurian Combo',
          price: '₹265',
          meta: 'Veg · Value Combo',
          desc: 'Smoky street-style Hakka noodles paired with four crispy veg Manchurian balls in gravy.',
          image: 'assets/images/momos-oriental.jpg',
          imagePos: '66% 52%',
          imageScale: 1.45,
          veg: true,
          signature: false
        }
      ]
    },
    {
      id: 'north-indian',
      title: 'North Indian & Meal Combos',
      items: [
        {
          name: 'Old Delhi Butter Chicken & Naan',
          price: '₹295',
          meta: 'Non-Veg · Signature Combo',
          desc: 'Rich, velvety tomato-cashew makhani gravy served with two warm garlic butter naans.',
          image: 'assets/images/north-indian-platter.jpg',
          imagePos: '24% 40%',
          imageScale: 1.75,
          veg: false,
          signature: true
        },
        {
          name: 'Smoky Chicken Tikka Kebab',
          price: '₹245',
          meta: 'Non-Veg · Chargrilled',
          desc: 'Succulent spiced chicken morsels roasted over embers, paired with mint chutney and onion rings.',
          image: 'assets/images/north-indian-platter.jpg',
          imagePos: '72% 38%',
          imageScale: 1.72,
          veg: false,
          signature: true
        },
        {
          name: 'Paneer Butter Masala & Jeera Rice',
          price: '₹265',
          meta: 'Veg · Value Combo',
          desc: 'Soft cottage cheese simmered in buttery spiced gravy with fragrant cumin basmati rice.',
          image: 'assets/images/north-indian-platter.jpg',
          imagePos: '44% 24%',
          imageScale: 1.65,
          veg: true,
          signature: false
        },
        {
          name: '90s Friends Sharing Platter',
          price: '₹365',
          meta: 'Non-Veg · Group Pick',
          desc: 'Tandoori tikka, crispy fish fingers, masala fries, garlic naan, and house dips for the table.',
          image: 'assets/images/north-indian-platter.jpg',
          imagePos: '50% 50%',
          imageScale: 1.05,
          veg: false,
          signature: true
        }
      ]
    },
    {
      id: 'drinks-desserts',
      title: 'Cold Coffee, Shakes & Cheesecakes',
      items: [
        {
          name: 'Signature Frosted Cold Coffee',
          price: '₹139',
          meta: 'Veg · Bestseller',
          desc: 'Thick hand-blended espresso cold coffee finished with dark chocolate swirl and foam.',
          image: 'assets/images/coffee-shakes-cheesecake.jpg',
          imagePos: '16% 62%',
          imageScale: 1.7,
          veg: true,
          signature: true
        },
        {
          name: 'Oreo Brownie Thick Milkshake',
          price: '₹179',
          meta: 'Veg · Signature',
          desc: 'Decadent crushed Oreo and fudgy chocolate brownie shake topped with whipped cream.',
          image: 'assets/images/coffee-shakes-cheesecake.jpg',
          imagePos: '46% 52%',
          imageScale: 1.65,
          veg: true,
          signature: true
        },
        {
          name: 'New York Blueberry Cheesecake',
          price: '₹189',
          meta: 'Veg · Dessert Favourite',
          desc: 'Velvety baked cream cheesecake on a buttery biscuit crust crowned with blueberry compote.',
          image: 'assets/images/coffee-shakes-cheesecake.jpg',
          imagePos: '82% 76%',
          imageScale: 1.75,
          veg: true,
          signature: true
        },
        {
          name: 'Hazelnut Mocha Frappe',
          price: '₹159',
          meta: 'Veg · Cafe Special',
          desc: 'Chilled roasted hazelnut coffee blended smooth with cocoa and topped with coffee dust.',
          image: 'assets/images/coffee-shakes-cheesecake.jpg',
          imagePos: '32% 58%',
          imageScale: 1.35,
          veg: true,
          signature: false
        }
      ]
    }
  ];

  var GALLERY_ITEMS = [
    {
      id: 'g1',
      title: 'The 90s Nostalgia Wall & Adda Corner',
      subtitle: 'Hand-painted Malgudi Days, Indi-Pop & retro cassette mural under warm Edison bulbs',
      category: 'ambience',
      categoryLabel: 'Ambience & Decor',
      image: 'assets/images/hero-interior.jpg'
    },
    {
      id: 'g2',
      title: 'Golden Fish & Chips, Burgers & Alfredo',
      subtitle: 'Our bestselling Barasat continental spread served piping hot',
      category: 'food',
      categoryLabel: 'Signature Dishes',
      image: 'assets/images/platter-continental.jpg'
    },
    {
      id: 'g3',
      title: 'Unplugged Live Acoustic Evenings',
      subtitle: 'Occasional weekend acoustic jam sessions with 90s Bollywood & Bangla classics',
      category: 'music',
      categoryLabel: 'Live Music & Drinks',
      image: 'assets/images/live-music-vibes.jpg'
    },
    {
      id: 'g4',
      title: 'Frosted Cold Coffee, Shakes & Cheesecake',
      subtitle: 'Thick Oreo brownie shakes, cold coffee & velvety blueberry cheesecake',
      category: 'music',
      categoryLabel: 'Live Music & Drinks',
      image: 'assets/images/coffee-shakes-cheesecake.jpg'
    },
    {
      id: 'g5',
      title: 'Sizzling Pan-Fried Momos & Wok Rice',
      subtitle: 'Fiery schezwan pan-fried momos paired with chili prawn fried rice',
      category: 'food',
      categoryLabel: 'Signature Dishes',
      image: 'assets/images/momos-oriental.jpg'
    },
    {
      id: 'g6',
      title: 'North Indian Kebabs & Sharing Platter',
      subtitle: 'Copper-handi butter chicken, chargrilled tikka, garlic naan & fish fingers',
      category: 'food',
      categoryLabel: 'Signature Dishes',
      image: 'assets/images/north-indian-platter.jpg'
    }
  ];

  root.CafeData = {
    COOKING_SPOTS: COOKING_SPOTS,
    MENU_CATEGORIES: MENU_CATEGORIES,
    GALLERY_ITEMS: GALLERY_ITEMS
  };
})(typeof window !== 'undefined' ? window : globalThis);
