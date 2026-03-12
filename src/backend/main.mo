import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type ProductId = Nat;
  type CategoryId = Nat;

  type LanguageText = {
    en : Text;
    hi : Text;
  };

  type Category = {
    id : CategoryId;
    name : LanguageText;
    icon : Text;
  };

  type Product = {
    id : ProductId;
    name : LanguageText;
    categoryId : CategoryId;
    price : Nat;
    imageUrl : Text;
    description : LanguageText;
  };

  type CartItem = {
    productId : ProductId;
    quantity : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  module CartItem {
    public func compare(item1 : CartItem, item2 : CartItem) : Order.Order {
      Nat.compare(item1.productId, item2.productId);
    };
  };

  let categories = List.fromArray<Category>([
    { id = 1; name = { en = "Groceries"; hi = "किराना" }; icon = "🥦" },
    { id = 2; name = { en = "Clothing"; hi = "कपड़े" }; icon = "👗" },
    { id = 3; name = { en = "Household"; hi = "घर का सामान" }; icon = "🏠" },
    { id = 4; name = { en = "Electronics"; hi = "इलेक्ट्रॉनिक्स" }; icon = "📱" },
  ]);

  let products = Map.empty<ProductId, Product>();

  // GROCERIES — Staples
  products.add(1, { id = 1; name = { en = "Rice (1 kg)"; hi = "चावल (1 किलो)" }; categoryId = 1; price = 120; imageUrl = "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop"; description = { en = "High quality basmati rice"; hi = "उत्तम गुणवत्ता के बासमती चावल" } });
  products.add(2, { id = 2; name = { en = "Wheat Flour (1 kg)"; hi = "गेहूं का आटा (1 किलो)" }; categoryId = 1; price = 80; imageUrl = "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop"; description = { en = "Stone ground wheat flour"; hi = "पत्थर पीसा गेहूं का आटा" } });
  products.add(9, { id = 9; name = { en = "Sugar (1 kg)"; hi = "चीनी (1 किलो)" }; categoryId = 1; price = 50; imageUrl = "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=400&h=400&fit=crop"; description = { en = "Refined sugar crystals"; hi = "शुद्ध चीनी क्रिस्टल" } });
  products.add(18, { id = 18; name = { en = "Cooking Oil (1 L)"; hi = "तेल (1 लीटर)" }; categoryId = 1; price = 150; imageUrl = "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop"; description = { en = "Refined cooking oil"; hi = "शुद्ध वनस्पति तेल" } });

  // GROCERIES — Vegetables
  products.add(19, { id = 19; name = { en = "Beetroot"; hi = "चुकंदर" }; categoryId = 1; price = 30; imageUrl = "https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?w=400&h=400&fit=crop"; description = { en = "Fresh red beetroot"; hi = "ताज़ा लाल चुकंदर" } });
  products.add(20, { id = 20; name = { en = "Onion (1 kg)"; hi = "प्याज (1 किलो)" }; categoryId = 1; price = 25; imageUrl = "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop"; description = { en = "Fresh farm onions"; hi = "ताज़ी प्याज" } });
  products.add(21, { id = 21; name = { en = "Tomato (1 kg)"; hi = "टमाटर (1 किलो)" }; categoryId = 1; price = 20; imageUrl = "https://images.unsplash.com/photo-1607305387299-a3d9611cd469?w=400&h=400&fit=crop"; description = { en = "Fresh red tomatoes"; hi = "ताज़े लाल टमाटर" } });
  products.add(22, { id = 22; name = { en = "Cucumber"; hi = "खीरा" }; categoryId = 1; price = 20; imageUrl = "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&h=400&fit=crop"; description = { en = "Cool and fresh cucumber"; hi = "ठंडा और ताज़ा खीरा" } });
  products.add(23, { id = 23; name = { en = "Potato (1 kg)"; hi = "आलू (1 किलो)" }; categoryId = 1; price = 25; imageUrl = "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop"; description = { en = "Fresh potatoes"; hi = "ताज़े आलू" } });
  products.add(24, { id = 24; name = { en = "Cabbage"; hi = "पत्तागोभी" }; categoryId = 1; price = 18; imageUrl = "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&h=400&fit=crop"; description = { en = "Fresh green cabbage"; hi = "ताज़ी हरी पत्तागोभी" } });
  products.add(25, { id = 25; name = { en = "Cauliflower"; hi = "फूलगोभी" }; categoryId = 1; price = 22; imageUrl = "https://images.unsplash.com/photo-1568584711271-6c929fb49b60?w=400&h=400&fit=crop"; description = { en = "Fresh white cauliflower"; hi = "ताज़ी सफेद फूलगोभी" } });

  // GROCERIES — Fruits
  products.add(26, { id = 26; name = { en = "Papaya"; hi = "पपीता" }; categoryId = 1; price = 40; imageUrl = "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=400&fit=crop"; description = { en = "Ripe sweet papaya"; hi = "पका हुआ मीठा पपीता" } });
  products.add(27, { id = 27; name = { en = "Banana (1 dozen)"; hi = "केला (1 दर्जन)" }; categoryId = 1; price = 30; imageUrl = "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop"; description = { en = "Fresh ripe bananas"; hi = "ताज़े पके केले" } });
  products.add(28, { id = 28; name = { en = "Orange (6 pcs)"; hi = "संतरा (6 नग)" }; categoryId = 1; price = 60; imageUrl = "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=400&fit=crop"; description = { en = "Juicy sweet oranges"; hi = "रसीले मीठे संतरे" } });
  products.add(29, { id = 29; name = { en = "Apple (6 pcs)"; hi = "सेब (6 नग)" }; categoryId = 1; price = 90; imageUrl = "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=400&fit=crop"; description = { en = "Kashmiri red apples"; hi = "कश्मीरी लाल सेब" } });
  products.add(30, { id = 30; name = { en = "Grapes (500 g)"; hi = "अंगूर (500 ग्राम)" }; categoryId = 1; price = 70; imageUrl = "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&h=400&fit=crop"; description = { en = "Green seedless grapes"; hi = "हरे बीज रहित अंगूर" } });

  // CLOTHING — Men's
  products.add(31, { id = 31; name = { en = "Men's Formal Shirt"; hi = "पुरुष फॉर्मल शर्ट" }; categoryId = 2; price = 850; imageUrl = "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=400&fit=crop"; description = { en = "Cotton formal shirt (Arrow brand)"; hi = "कपास की फॉर्मल शर्ट (एरो ब्रांड)" } });
  products.add(32, { id = 32; name = { en = "Men's T-Shirt"; hi = "पुरुष टी-शर्ट" }; categoryId = 2; price = 499; imageUrl = "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop"; description = { en = "Round neck cotton T-shirt (Puma)"; hi = "राउंड नेक टी-शर्ट (प्यूमा)" } });
  products.add(3, { id = 3; name = { en = "Men's Jeans"; hi = "पुरुष जीन्स" }; categoryId = 2; price = 1500; imageUrl = "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop"; description = { en = "Comfortable denim jeans"; hi = "आरामदायक डेनिम जीन्स" } });
  products.add(33, { id = 33; name = { en = "Men's Chino Pants"; hi = "पुरुष चिनो पैंट" }; categoryId = 2; price = 1100; imageUrl = "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop"; description = { en = "Slim-fit chino pants (H&M)"; hi = "स्लिम-फिट चिनो पैंट" } });
  products.add(34, { id = 34; name = { en = "Men's Polo Shirt"; hi = "पुरुष पोलो शर्ट" }; categoryId = 2; price = 699; imageUrl = "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop"; description = { en = "Classic polo shirt"; hi = "क्लासिक पोलो शर्ट" } });
  products.add(35, { id = 35; name = { en = "Men's Track Pants"; hi = "पुरुष ट्रैक पैंट" }; categoryId = 2; price = 600; imageUrl = "https://images.unsplash.com/photo-1556906781-9a412961a28f?w=400&h=400&fit=crop"; description = { en = "Sports track pants (Adidas style)"; hi = "स्पोर्ट्स ट्रैक पैंट" } });

  // CLOTHING — Women's
  products.add(36, { id = 36; name = { en = "Women's Saree"; hi = "महिला साड़ी" }; categoryId = 2; price = 2500; imageUrl = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop"; description = { en = "Silk cotton saree (Fabindia)"; hi = "सिल्क कॉटन साड़ी" } });
  products.add(37, { id = 37; name = { en = "Women's Salwar Kameez"; hi = "महिला सलवार कमीज़" }; categoryId = 2; price = 1400; imageUrl = "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400&h=400&fit=crop"; description = { en = "Printed salwar kameez set"; hi = "प्रिंटेड सलवार कमीज़ सेट" } });
  products.add(38, { id = 38; name = { en = "Women's Lehenga"; hi = "महिला लहंगा" }; categoryId = 2; price = 3500; imageUrl = "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&h=400&fit=crop"; description = { en = "Festive embroidered lehenga"; hi = "त्योहारी कढ़ाईदार लहंगा" } });
  products.add(4, { id = 4; name = { en = "Women's Kurti"; hi = "महिला कुर्ती" }; categoryId = 2; price = 900; imageUrl = "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400&h=400&fit=crop"; description = { en = "Traditional Indian Kurti"; hi = "पारंपरिक भारतीय कुर्ती" } });
  products.add(39, { id = 39; name = { en = "Women's T-Shirt"; hi = "महिला टी-शर्ट" }; categoryId = 2; price = 450; imageUrl = "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=400&fit=crop"; description = { en = "Casual cotton T-shirt"; hi = "कैजुअल कॉटन टी-शर्ट" } });
  products.add(40, { id = 40; name = { en = "Women's Jeans"; hi = "महिला जीन्स" }; categoryId = 2; price = 1300; imageUrl = "https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?w=400&h=400&fit=crop"; description = { en = "Slim fit women's denim (Levi's)"; hi = "स्लिम फिट महिला डेनिम" } });

  // HOUSEHOLD
  products.add(41, { id = 41; name = { en = "Steel Almirah"; hi = "स्टील अलमारी" }; categoryId = 3; price = 8500; imageUrl = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"; description = { en = "3-door steel almirah with lock"; hi = "3 दरवाज़ा स्टील अलमारी लॉक के साथ" } });
  products.add(42, { id = 42; name = { en = "Dressing Table"; hi = "ड्रेसिंग टेबल" }; categoryId = 3; price = 6000; imageUrl = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop"; description = { en = "Wooden dressing table with mirror"; hi = "आईने के साथ लकड़ी की ड्रेसिंग टेबल" } });
  products.add(43, { id = 43; name = { en = "Pressure Cooker (5 L)"; hi = "प्रेशर कुकर (5 लीटर)" }; categoryId = 3; price = 900; imageUrl = "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop"; description = { en = "5 litre aluminium pressure cooker"; hi = "5 लीटर एल्युमीनियम प्रेशर कुकर" } });
  products.add(44, { id = 44; name = { en = "Ceiling Fan"; hi = "छत का पंखा" }; categoryId = 3; price = 2200; imageUrl = "https://images.unsplash.com/photo-1558618047-f6b72ac84c8e?w=400&h=400&fit=crop"; description = { en = "Energy-saving ceiling fan (Havells)"; hi = "ऊर्जा बचत छत का पंखा" } });
  products.add(5, { id = 5; name = { en = "Bed Sheet"; hi = "चादर" }; categoryId = 3; price = 400; imageUrl = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=400&fit=crop"; description = { en = "Soft cotton bed sheet"; hi = "मुलायम कपास की चादर" } });
  products.add(6, { id = 6; name = { en = "Cookware Set"; hi = "बर्तन सेट" }; categoryId = 3; price = 2500; imageUrl = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop"; description = { en = "Non-stick cookware set"; hi = "नॉन-स्टिक बर्तन सेट" } });
  products.add(45, { id = 45; name = { en = "Pillow Set (pair)"; hi = "तकिया सेट (जोड़ी)" }; categoryId = 3; price = 350; imageUrl = "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&h=400&fit=crop"; description = { en = "Soft microfibre pillow pair"; hi = "मुलायम माइक्रोफाइबर तकिया" } });
  products.add(46, { id = 46; name = { en = "Curtains (pair)"; hi = "पर्दे" }; categoryId = 3; price = 700; imageUrl = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"; description = { en = "Blackout curtain pair (7 ft)"; hi = "ब्लैकआउट पर्दे (7 फुट)" } });
  products.add(47, { id = 47; name = { en = "Broom & Dustpan"; hi = "झाड़ू व डस्टपैन" }; categoryId = 3; price = 180; imageUrl = "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop"; description = { en = "Floor broom with dustpan set"; hi = "फ्लोर झाड़ू और डस्टपैन सेट" } });
  products.add(48, { id = 48; name = { en = "Water Bucket (15 L)"; hi = "बाल्टी (15 लीटर)" }; categoryId = 3; price = 120; imageUrl = "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop"; description = { en = "15-litre plastic bucket"; hi = "15 लीटर प्लास्टिक बाल्टी" } });

  // ELECTRONICS
  products.add(49, { id = 49; name = { en = "iPhone 15"; hi = "आईफोन 15" }; categoryId = 4; price = 75000; imageUrl = "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop"; description = { en = "Apple iPhone 15 128 GB"; hi = "एप्पल आईफोन 15 (128 GB)" } });
  products.add(50, { id = 50; name = { en = "Samsung 55 inch Smart TV"; hi = "सैमसंग 55 इंच स्मार्ट टीवी" }; categoryId = 4; price = 35000; imageUrl = "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=400&h=400&fit=crop"; description = { en = "Samsung 55-inch 4K Smart TV"; hi = "सैमसंग 55 इंच 4K स्मार्ट टीवी" } });
  products.add(51, { id = 51; name = { en = "iPad (10th Gen)"; hi = "आईपैड (10वीं पीढ़ी)" }; categoryId = 4; price = 55000; imageUrl = "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop"; description = { en = "Apple iPad 10th gen Wi-Fi 64 GB"; hi = "एप्पल आईपैड 10वीं पीढ़ी (64 GB)" } });
  products.add(52, { id = 52; name = { en = "HP Laptop 15"; hi = "HP लैपटॉप 15" }; categoryId = 4; price = 48000; imageUrl = "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop"; description = { en = "HP 15 laptop Intel i5 8 GB RAM"; hi = "HP 15 लैपटॉप Intel i5 8 GB RAM" } });
  products.add(53, { id = 53; name = { en = "Android Tablet"; hi = "एंड्रॉइड टैबलेट" }; categoryId = 4; price = 18000; imageUrl = "https://images.unsplash.com/photo-1632182990471-a435d6e01e91?w=400&h=400&fit=crop"; description = { en = "Samsung Galaxy Tab A9 Wi-Fi"; hi = "सैमसंग गैलेक्सी टैब A9 Wi-Fi" } });
  products.add(54, { id = 54; name = { en = "Wireless Earbuds"; hi = "वायरलेस इयरबड्स" }; categoryId = 4; price = 2500; imageUrl = "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop"; description = { en = "Bluetooth 5.0 earbuds with mic"; hi = "ब्लूटूथ 5.0 इयरबड्स माइक के साथ" } });
  products.add(55, { id = 55; name = { en = "Smartwatch"; hi = "स्मार्टवॉच" }; categoryId = 4; price = 3500; imageUrl = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"; description = { en = "Fitness smartwatch with HR monitor"; hi = "फिटनेस स्मार्टवॉच HR मॉनिटर के साथ" } });
  products.add(7, { id = 7; name = { en = "Smartphone (Android)"; hi = "स्मार्टफोन (एंड्रॉइड)" }; categoryId = 4; price = 15000; imageUrl = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop"; description = { en = "Latest Android smartphone"; hi = "नवीनतम एंड्रॉइड स्मार्टफोन" } });
  products.add(8, { id = 8; name = { en = "LED TV 42 inch"; hi = "एलईडी टीवी 42 इंच" }; categoryId = 4; price = 20000; imageUrl = "https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=400&h=400&fit=crop"; description = { en = "42-inch LED TV"; hi = "42 इंच का एलईडी टीवी" } });

  let userCarts = Map.empty<Principal, List.List<CartItem>>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  public shared ({ caller }) func initialize() : async () {
    // Products are pre-loaded at startup - no-op kept for compatibility
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCategories() : async [Category] {
    categories.toArray();
  };

  public query ({ caller }) func getProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(categoryId : CategoryId) : async [Product] {
    products.values().toArray().filter(func(p) { p.categoryId == categoryId });
  };

  public query ({ caller }) func getProduct(id : ProductId) : async ?Product {
    products.get(id);
  };

  public query ({ caller }) func searchProducts(searchTerm : Text) : async [Product] {
    if (searchTerm.size() == 0) { return products.values().toArray() };
    products
      .values()
      .toArray()
      .filter(
        func(product) {
          product.name.en.toLower().contains(#text(searchTerm.toLower())) or
          product.name.hi.toLower().contains(#text(searchTerm.toLower()));
        }
      );
  };

  public shared ({ caller }) func addToCart(productId : ProductId, quantity : Nat) : async () {
    if (quantity == 0) { Runtime.trap("Quantity must be at least 1") };
    let currentCart = switch (userCarts.get(caller)) {
      case (?cart) { cart };
      case (null) { List.empty<CartItem>() };
    };

    let cartArray = currentCart.toArray().reverse();

    var found = false;
    let updatedCart = cartArray.map(
      func(item) {
        if (item.productId == productId) {
          found := true;
          { productId; quantity = item.quantity + quantity };
        } else {
          item;
        };
      }
    ).reverse();

    let finalCart = if (not found) {
      cartArray.concat([ { productId; quantity } ]);
    } else {
      updatedCart;
    };

    userCarts.add(caller, List.fromArray<CartItem>(finalCart));
  };

  public shared ({ caller }) func removeFromCart(productId : ProductId) : async () {
    let currentCart = switch (userCarts.get(caller)) {
      case (?cart) { cart };
      case (null) { List.empty<CartItem>() };
    };
    let updatedCart = currentCart.toArray().reverse().filter(func(item) { item.productId != productId });
    userCarts.add(caller, List.fromArray<CartItem>(updatedCart));
  };

  public shared ({ caller }) func clearCart() : async () {
    userCarts.remove(caller);
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    let currentCart = switch (userCarts.get(caller)) {
      case (?cart) { cart };
      case (null) { List.empty<CartItem>() };
    };
    currentCart.toArray();
  };

  public query ({ caller }) func getCartTotal() : async Nat {
    let currentCart = switch (userCarts.get(caller)) {
      case (?cart) { cart };
      case (null) { List.empty<CartItem>() };
    };
    var total = 0;
    currentCart.values().forEach(
      func(item) {
        switch (products.get(item.productId)) {
          case (?product) { total += product.price * item.quantity };
          case (null) {};
        };
      }
    );
    total;
  };
};
