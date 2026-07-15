export type MenuLabel = 'Populaire' | 'Nouveau' | 'Épicé' | 'Végétarien' | 'Signature'

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  image?: string
  labels?: MenuLabel[]
}

export type MenuCategory = {
  id: string
  label: string
  items: MenuItem[]
}

/**
 * menuData.ts — the entire wonder_land menu.
 * To add, remove or edit a dish, edit this file only; every page
 * (accueil, menu complet) reads from this single source.
 */
export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'petit-dejeuner',
    label: 'Petit-déjeuner',
    items: [
      {
        id: 'pdj-1',
        name: 'Œufs brouillés à la truffe',
        description: 'Œufs fermiers crémeux, huile de truffe noire, brioche toastée maison.',
        price: 22,
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'pdj-2',
        name: 'Granola noir & fruits rouges',
        description: 'Granola au charbon végétal, yaourt grec, fruits rouges frais, miel de thym.',
        price: 16,
        image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
      {
        id: 'pdj-3',
        name: 'Pancakes ricotta citron',
        description: 'Trois pancakes moelleux, ricotta fouettée, zestes de citron, sirop d\'érable.',
        price: 18,
        image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=800&auto=format&fit=crop',
        labels: ['Populaire'],
      },
      {
        id: 'pdj-4',
        name: 'Avocado toast wonder_land',
        description: 'Pain au levain, avocat écrasé, œuf poché, dukkah maison, huile d\'olive.',
        price: 19,
        image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'pdj-5',
        name: 'Viennoiseries du jour',
        description: 'Sélection de croissants et pains au chocolat, beurre demi-sel, confiture maison.',
        price: 12,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
    ],
  },
  {
    id: 'entrees',
    label: 'Entrées',
    items: [
      {
        id: 'ent-1',
        name: 'Tartare de daurade',
        description: 'Daurade royale, agrumes, avocat, huile d\'olive vierge, coriandre fraîche.',
        price: 26,
        image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'ent-2',
        name: 'Burrata & tomates anciennes',
        description: 'Burrata crémeuse, tomates de saison, basilic, pesto maison, pain grillé.',
        price: 24,
        image: 'https://images.unsplash.com/photo-1601315379734-b6d3e5f5c9c1?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien', 'Populaire'],
      },
      {
        id: 'ent-3',
        name: 'Velouté de saison',
        description: 'Légumes du marché, crème légère, huile infusée aux herbes.',
        price: 15,
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
      {
        id: 'ent-4',
        name: 'Calamars croustillants',
        description: 'Calamars frits, panure fine, aïoli citronné, piment doux.',
        price: 23,
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop',
        labels: ['Épicé'],
      },
    ],
  },
  {
    id: 'plats',
    label: 'Plats',
    items: [
      {
        id: 'plat-1',
        name: 'Filet de bœuf, sauce au poivre',
        description: 'Filet de bœuf grillé, pommes fondantes, sauce au poivre noir, légumes racines.',
        price: 48,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'plat-2',
        name: 'Loup de mer rôti',
        description: 'Loup de mer entier, fenouil confit, beurre blanc, agrumes.',
        price: 42,
        image: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'plat-3',
        name: 'Risotto aux champignons',
        description: 'Riz carnaroli, champignons de saison, parmesan 24 mois, huile de truffe.',
        price: 32,
        image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien', 'Populaire'],
      },
      {
        id: 'plat-4',
        name: 'Curry de légumes épicé',
        description: 'Légumes de saison, lait de coco, épices douces, riz basmati.',
        price: 28,
        image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien', 'Épicé'],
      },
      {
        id: 'plat-5',
        name: 'Poulet fermier rôti',
        description: 'Suprême de poulet fermier, jus corsé, légumes de saison, purée maison.',
        price: 34,
        image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=800&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'pizzas',
    label: 'Pizzas',
    items: [
      {
        id: 'piz-1',
        name: 'Margherita noire',
        description: 'Pâte au charbon végétal, tomate San Marzano, mozzarella, basilic frais.',
        price: 26,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature', 'Populaire'],
      },
      {
        id: 'piz-2',
        name: 'Truffe & burrata',
        description: 'Base crème, burrata, roquette, copeaux de parmesan, huile de truffe.',
        price: 34,
        image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'piz-3',
        name: 'Diavola',
        description: 'Tomate, mozzarella, salami piquant, piment frais, origan.',
        price: 28,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop',
        labels: ['Épicé'],
      },
      {
        id: 'piz-4',
        name: 'Végétale grillée',
        description: 'Légumes grillés de saison, mozzarella, pesto de basilic.',
        price: 27,
        image: 'https://images.unsplash.com/photo-1511689660979-10d2b1aada49?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
    ],
  },
  {
    id: 'burgers',
    label: 'Burgers',
    items: [
      {
        id: 'bur-1',
        name: 'Le wonder_land burger',
        description: 'Bœuf maturé, cheddar affiné, oignons caramélisés, sauce signature, pain brioché noir.',
        price: 32,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature', 'Populaire'],
      },
      {
        id: 'bur-2',
        name: 'Burger poulet croustillant',
        description: 'Poulet pané croustillant, coleslaw maison, sauce épicée douce.',
        price: 28,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop',
        labels: ['Épicé'],
      },
      {
        id: 'bur-3',
        name: 'Veggie burger',
        description: 'Galette de légumes et pois chiches, avocat, tomate confite, sauce yaourt.',
        price: 26,
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
    ],
  },
  {
    id: 'sandwichs',
    label: 'Sandwichs',
    items: [
      {
        id: 'san-1',
        name: 'Club sandwich wonder_land',
        description: 'Poulet grillé, bacon, œuf, tomate, laitue, pain de mie toasté.',
        price: 24,
        image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?q=80&w=800&auto=format&fit=crop',
        labels: ['Populaire'],
      },
      {
        id: 'san-2',
        name: 'Focaccia jambon & roquette',
        description: 'Focaccia maison, jambon de qualité, roquette, parmesan, huile d\'olive.',
        price: 22,
        image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'san-3',
        name: 'Bagel saumon fumé',
        description: 'Bagel maison, saumon fumé, fromage frais, aneth, câpres.',
        price: 26,
        image: 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?q=80&w=800&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'pates',
    label: 'Pâtes',
    items: [
      {
        id: 'pat-1',
        name: 'Tagliatelles à la truffe',
        description: 'Tagliatelles fraîches, crème légère, truffe noire, parmesan.',
        price: 36,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'pat-2',
        name: 'Spaghetti aux fruits de mer',
        description: 'Spaghetti, fruits de mer frais, tomates cerises, ail, persil, piment doux.',
        price: 34,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'pat-3',
        name: 'Penne arrabbiata',
        description: 'Penne, sauce tomate relevée, piment, ail, basilic frais.',
        price: 22,
        image: 'https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien', 'Épicé'],
      },
    ],
  },
  {
    id: 'salades',
    label: 'Salades',
    items: [
      {
        id: 'sal-1',
        name: 'Salade César poulet',
        description: 'Poulet grillé, romaine, parmesan, croûtons maison, sauce César.',
        price: 26,
        image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800&auto=format&fit=crop',
        labels: ['Populaire'],
      },
      {
        id: 'sal-2',
        name: 'Salade quinoa & légumes rôtis',
        description: 'Quinoa, légumes rôtis de saison, feta, herbes fraîches, vinaigrette citronnée.',
        price: 24,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
      {
        id: 'sal-3',
        name: 'Salade de saumon fumé',
        description: 'Saumon fumé, avocat, roquette, agrumes, graines de sésame.',
        price: 28,
        image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      {
        id: 'des-1',
        name: 'Fondant chocolat noir',
        description: 'Cœur coulant au chocolat 70%, glace vanille de Madagascar.',
        price: 18,
        image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature', 'Populaire'],
      },
      {
        id: 'des-2',
        name: 'Tarte citron meringuée',
        description: 'Pâte sablée, crème citron acidulée, meringue légèrement dorée.',
        price: 16,
        image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
      {
        id: 'des-3',
        name: 'Tiramisu wonder_land',
        description: 'Mascarpone, café intense, cacao noir, biscuit cuillère maison.',
        price: 17,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'des-4',
        name: 'Cheesecake fruits rouges',
        description: 'Base sablée, crémeux vanille, coulis de fruits rouges frais.',
        price: 17,
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'cafes',
    label: 'Cafés',
    items: [
      {
        id: 'caf-1',
        name: 'Espresso',
        description: 'Grande origine torréfiée en petite quantité, extraction courte.',
        price: 7,
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop',
      },
      {
        id: 'caf-2',
        name: 'Flat white',
        description: 'Double espresso, lait vapeur texturé, micro-mousse soyeuse.',
        price: 12,
        image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop',
        labels: ['Populaire'],
      },
      {
        id: 'caf-3',
        name: 'Cappuccino noir',
        description: 'Espresso, mousse de lait dense, cacao noir amer saupoudré.',
        price: 11,
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'caf-4',
        name: 'Latte vanille',
        description: 'Espresso, lait vapeur, sirop de vanille naturelle.',
        price: 13,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop',
      },
    ],
  },
  {
    id: 'boissons-froides',
    label: 'Boissons froides',
    items: [
      {
        id: 'bf-1',
        name: 'Iced latte',
        description: 'Espresso, lait frais, glaçons, un trait de sirop au choix.',
        price: 13,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop',
        labels: ['Populaire'],
      },
      {
        id: 'bf-2',
        name: 'Cold brew',
        description: 'Café infusé à froid pendant 16 heures, notes douces et rondes.',
        price: 14,
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'bf-3',
        name: 'Limonade artisanale',
        description: 'Citron pressé, eau pétillante, menthe fraîche.',
        price: 11,
        image: 'https://images.unsplash.com/photo-1523371054106-bbf80586c38c?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
      {
        id: 'bf-4',
        name: 'Smoothie fruits rouges',
        description: 'Fruits rouges de saison, banane, lait d\'amande.',
        price: 15,
        image: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?q=80&w=800&auto=format&fit=crop',
        labels: ['Végétarien'],
      },
    ],
  },
  {
    id: 'cocktails-sans-alcool',
    label: 'Cocktails sans alcool',
    items: [
      {
        id: 'mock-1',
        name: 'Wonder Mule',
        description: 'Gingembre, citron vert, sirop artisanal, eau pétillante.',
        price: 19,
        image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=800&auto=format&fit=crop',
        labels: ['Signature'],
      },
      {
        id: 'mock-2',
        name: 'Black & White Spritz',
        description: 'Sureau, pamplemousse, eau tonique, zeste de citron.',
        price: 20,
        image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=800&auto=format&fit=crop',
        labels: ['Nouveau'],
      },
      {
        id: 'mock-3',
        name: 'Virgin Mojito',
        description: 'Menthe fraîche, citron vert, sucre de canne, eau gazeuse.',
        price: 18,
        image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=800&auto=format&fit=crop',
        labels: ['Populaire'],
      },
    ],
  },
]

export const ALL_CATEGORY_ID = 'tout'
