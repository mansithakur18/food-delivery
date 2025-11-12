// You can import this in your Menu.js file

const foodData = [
  // Veg items
  { id: 1, name: "Paneer Tikka", price: 250, category: "Veg", image: "https://bing.com/th?id=OSK.604d9a439cb00d32875d08842ef36ebb" },
  { id: 2, name: "Veg Spring Roll", price: 150, category: "Veg", image: "https://bing.com/th?id=OSK.d7d7063192511f67421154c20ad9b8a9" },
  { id: 3, name: "Mixed Veg Curry", price: 300, category: "Veg", image: "https://bing.com/th?id=OSK.fe048fd7810789549d4c69567fb11756" },
  { id: 4, name: "Veg Biryani", price: 320, category: "Veg", image: "https://bing.com/th?id=OSK.e2188cb918c6da5bc7d175ac750be7e2" },
  { id: 5, name: "Chole Bhature", price: 220, category: "Veg", image: "https://i0.wp.com/bakaasur.com/wp-content/uploads/2022/12/chole-bhature.jpg?w=1200&ssl=1" },
  { id: 6, name: "Palak Paneer", price: 270, category: "Veg", image: "https://recipes.timesofindia.com/thumb/53093667.cms?imgsize=325892&width=800&height=800" },
  { id: 7, name: "Aloo Gobi", price: 230, category: "Veg", image: "https://tse4.mm.bing.net/th/id/OIP.G817p1O4XLoRCtXXfHqSQgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 8, name: "Gobi Manchurian", price: 280, category: "Veg", image: "https://lh3.googleusercontent.com/eaqSPeNrJC7bo1LfbXctDNNx1ZhzXaa0QiAhjKlIanv0ZZPTZkXzEhbWU0oJEhHvWgbiRhqDUprZ1LR73mw4oTBHENx8XTrUv5w6VwW8gr58V-aqN_exVJS93fun-RVfQUBwV52OaQ=w2400" },
  // Non-Veg items
  { id: 9, name: "Butter Chicken", price: 400, category: "Non-Veg", image: "https://masalaandchai.com/wp-content/uploads/2022/03/Butter-Chicken.jpg" },
  { id: 10, name: "Chicken Biryani", price: 380, category: "Non-Veg", image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg" },
  { id: 11, name: "Mutton Rogan Josh", price: 450, category: "Non-Veg", image: "https://recipes.timesofindia.com/photo/53192600.cms" },
  { id: 12, name: "Fish Fry", price: 330, category: "Non-Veg", image: "https://1.bp.blogspot.com/-dmr7TvaMJ7c/WRyLh1RZjlI/AAAAAAAAIF4/uPHo3WFtctE8ZS34-s0mkRyNRkU-2-SzgCLcB/s1600/0000000000000000000000A%2B%25281%2529.jpg" },
  { id: 13, name: "Chicken Tikka", price: 350, category: "Non-Veg", image: "https://tse2.mm.bing.net/th/id/OIP.SLpKztir0tF7J8if85S3EgHaD4?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 14, name: "Egg Curry", price: 260, category: "Non-Veg", image: "https://tse4.mm.bing.net/th/id/OIP.6jc1NLhDzqAc0D1IBFHvnQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 15, name: "Prawn Masala", price: 400, category: "Non-Veg", image: "https://tse3.mm.bing.net/th/id/OIP.hVp3Fl8HyfW9VlVO4VqV4AHaE7?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 16, name: "Chicken 65", price: 370, category: "Non-Veg", image: "https://masalaandchai.com/wp-content/uploads/2021/10/Restaurant-Style-Chicken-65.jpg" },
  // Drinks
  { id: 17, name: "Cold Coffee", price: 120, category: "Drinks", image: "https://www.sharmispassions.com/wp-content/uploads/2024/04/cold-coffee1.jpg" },
  { id: 18, name: "Mango Lassi", price: 150, category: "Drinks", image: "https://tse4.mm.bing.net/th/id/OIP.xpvyVy-U8LxqpDtCLZF2qAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 19, name: "Lemonade", price: 110, category: "Drinks", image: "https://tse1.mm.bing.net/th/id/OIP.QKeCk5f_86YKpSX_aHjF5wHaLI?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 20, name: "Masala Chai", price: 90, category: "Drinks", image: "https://tse1.mm.bing.net/th/id/OIP.WZgSm57WFbSJslTk8K0-vQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 21, name: "Fruit Punch", price: 130, category: "Drinks", image: "https://i.pinimg.com/originals/1d/73/cc/1d73cc614eff012b239b3075ec5b278b.jpg" },
  { id: 22, name: "Cold Beer", price: 200, category: "Drinks", image: "https://tse1.mm.bing.net/th/id/OIP.aeEuRjP7dZ36j6ZnoI64gQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 23, name: "Coca Cola", price: 100, category: "Drinks", image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/5307ef37224391.57397a56d79da.jpg" },
  { id: 24, name: "Water Bottle", price: 30, category: "Drinks", image: "https://tse4.mm.bing.net/th/id/OIP.dXO8crcv4pEkpbCg7Hj1MAHaLE?rs=1&pid=ImgDetMain&o=7&rm=3" },
  // Desserts
  { id: 25, name: "Chocolate Cake", price: 180, category: "Desserts", image: "https://cdnnew.igp.com/f_auto,q_auto,t_pnopt12prodlp/products/p-chocolate-chips-and-cherry-cake-360905-m.jpg" },
  { id: 26, name: "Ice Cream", price: 140, category: "Desserts", image: "https://wallpapers.com/images/hd/ice-cream-pictures-93ucnuf5kr7ghmhg.jpg" },
  { id: 27, name: "Gulab Jamun", price: 160, category: "Desserts", image: "https://1.bp.blogspot.com/-YGBSprsgs1c/XdDVy-pGurI/AAAAAAAAX64/uN_6FF2b6BIYgI2tzz3DXlWNvdlY_jZ_QCLcBGAsYHQ/s1600/gulab%2Bjamun%2B9.JPG" },
  { id: 28, name: "Rasgulla", price: 170, category: "Desserts", image: "https://recipes.timesofindia.com/photo/52743612.cms?imgsize=700158" },
  { id: 29, name: "Jalebi", price: 150, category: "Desserts", image: "https://th.bing.com/th/id/R.2d5c984da25a93023884f9c89e02cd23?rik=CD4MECtrhdbA5Q&riu=http%3a%2f%2f2.bp.blogspot.com%2f-IGWl_QQ836s%2fUdgOAewY5sI%2fAAAAAAAAAcU%2f6JG1RZSWtZ0%2fs1600%2fjalebi2.jpg&ehk=YG0e1%2bbuz4xF94n54UTHJPQ7Qkc%2ftEKmYGxo14Tuaj4%3d&risl=&pid=ImgRaw&r=0" },
  { id: 30, name: "Fruit Tart", price: 190, category: "Desserts", image: "https://cdnnew.igp.com/f_auto,q_auto,t_prodl/products/p-fresh-fruit-cream-cake-1-kg--388281-m.jpg" },
  { id: 31, name: "Cupcakes", price: 160, category: "Desserts", image: "https://cdnnew.igp.com/f_auto,q_auto,t_pnopt12prodlp/products/p-delicious-assorted-cupcakes-192467-m.jpg" },
  { id: 32, name: "Brownies", price: 190, category: "Desserts", image: "https://www.cookingclassy.com/wp-content/uploads/2019/05/brownies-22.jpg" },
];

export default foodData;
