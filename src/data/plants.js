export const plantCategories = [
  {
    id: "air-purifying",
    title: "Air Purifying Plants",
    subtitle: "Freshen your space with leafy natural companions.",
    plants: [
      { id: "peace-lily", name: "Peace Lily", price: 24.99, description: "Elegant white blooms and glossy green leaves.", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85" },
      { id: "snake-plant", name: "Snake Plant", price: 19.99, description: "A sculptural, low-maintenance favourite.", image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?auto=format&fit=crop&w=900&q=85" },
      { id: "spider-plant", name: "Spider Plant", price: 16.50, description: "Arching striped foliage for bright rooms.", image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=900&q=85" },
      { id: "rubber-plant", name: "Rubber Plant", price: 32.00, description: "Bold, deep-green leaves make a statement.", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=900&q=85" },
      { id: "areca-palm", name: "Areca Palm", price: 39.00, description: "A feathery tropical look for open corners.", image: "https://images.unsplash.com/photo-1597055181300-df0e2c7e3f4b?auto=format&fit=crop&w=900&q=85" },
      { id: "boston-fern", name: "Boston Fern", price: 22.00, description: "Soft, cascading fronds add lush texture.", image: "https://images.unsplash.com/photo-1597055181449-1d7d9f4b5a0d?auto=format&fit=crop&w=900&q=85" },
    ],
  },
  {
    id: "low-maintenance",
    title: "Low-Maintenance Plants",
    subtitle: "Beautiful greenery that asks for very little.",
    plants: [
      { id: "zz-plant", name: "ZZ Plant", price: 27.50, description: "Glossy upright stems that tolerate lower light.", image: "https://images.unsplash.com/photo-1632207691143-643e2f5e6f3b?auto=format&fit=crop&w=900&q=85" },
      { id: "jade-plant", name: "Jade Plant", price: 18.00, description: "A cheerful succulent with rounded leaves.", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85" },
      { id: "aloe-vera", name: "Aloe Vera", price: 14.99, description: "A sun-loving succulent with architectural form.", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=85" },
      { id: "pothos", name: "Golden Pothos", price: 17.99, description: "Trailing vines with bright golden variegation.", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85" },
      { id: "echeveria", name: "Echeveria", price: 12.50, description: "A compact rosette succulent for sunny sills.", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=900&q=85" },
      { id: "cast-iron", name: "Cast Iron Plant", price: 29.00, description: "Hardy broad leaves with timeless appeal.", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85" },
    ],
  },
  {
    id: "decorative",
    title: "Decorative Foliage",
    subtitle: "Distinctive shapes and colours for your home.",
    plants: [
      { id: "monstera", name: "Monstera Deliciosa", price: 34.99, description: "Iconic split leaves bring a tropical feel.", image: "https://images.unsplash.com/photo-1616478609975-9d5e1a4f5c9b?auto=format&fit=crop&w=900&q=85" },
      { id: "calathea", name: "Calathea Orbifolia", price: 31.00, description: "Rounded leaves with delicate silver stripes.", image: "https://images.unsplash.com/photo-1597055181300-df0e2c7e3f4b?auto=format&fit=crop&w=900&q=85" },
      { id: "fiddle-leaf", name: "Fiddle Leaf Fig", price: 45.00, description: "Large violin-shaped leaves create a focal point.", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85" },
      { id: "bird-paradise", name: "Bird of Paradise", price: 59.00, description: "Upright tropical leaves with dramatic scale.", image: "https://images.unsplash.com/photo-1597055181449-1d7d9f4b5a0d?auto=format&fit=crop&w=900&q=85" },
      { id: "philodendron", name: "Heartleaf Philodendron", price: 21.00, description: "Heart-shaped leaves on graceful trailing stems.", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85" },
      { id: "fittonia", name: "Fittonia", price: 13.99, description: "Compact foliage with striking vein patterns.", image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=900&q=85" },
    ],
  },
];

export const allPlants = plantCategories.flatMap((category) =>
  category.plants.map((plant) => ({ ...plant, category: category.title }))
);