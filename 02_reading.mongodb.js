use("ecommerce");

db.products.find().sort({price: -1}).skip(1).limit(1)