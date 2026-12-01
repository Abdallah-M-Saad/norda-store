import { useEffect, useRef, useState } from "react";
import { getProducts, createOrder } from "./services/api";
import "./App.css";

const slides = [
  {
    first: "QUIET",
    second: "COMFORT",
    description: "Discover the beauty of simple living and timeless furniture.",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1400&q=85",
    label: "THE ART OF COMFORT",
  },
  {
    first: "PURE",
    second: "BALANCE",
    description: "Natural materials and thoughtful details for your home.",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=1400&q=85",
    label: "NATURAL BY DESIGN",
  },
  {
    first: "MADE",
    second: "TO LIVE",
    description: "Furniture that makes every everyday moment special.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=85",
    label: "DESIGNED FOR LIVING",
  },
];

const categories = [
  {
    title: "Living Room",
    filterCategory: "Furniture",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85",
    number: "01",
  },
  {
    title: "Bedroom",
    filterCategory: "Decor",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000&q=85",
    number: "02",
  },
  {
    title: "Lighting",
    filterCategory: "Lighting",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1000&q=85",
    number: "03",
  },
];

const reviews = [
  {
    name: "Emma Wilson",
    location: "New York, USA",
    text: "Beautiful quality and thoughtful details. Every piece feels special in our home.",
  },
  {
    name: "David Miller",
    location: "London, UK",
    text: "The design is simple, timeless and exactly what we were looking for.",
  },
  {
    name: "Sofia Martin",
    location: "Paris, France",
    text: "Wonderful materials and a beautiful shopping experience. Highly recommended.",
  },
];

const arText = {
  HOME: "الرئيسية",
  SHOP: "المتجر",
  COLLECTIONS: "المجموعات",
  ABOUT: "عن نوردا",
  CONTACT: "تواصل معنا",
  BAG: "السلة",
  ACCOUNT: "حسابي",
  "LOG OUT": "تسجيل الخروج",
  "FREE SHIPPING ON ORDERS OVER $150": "شحن مجاني للطلبات فوق 150 دولارًا",
  "DESIGNED FOR EVERYDAY LIVING": "مصمم للحياة اليومية",
  "DESIGNED FOR SLOW LIVING": "مصمم لحياة أكثر هدوءًا",
  "EXPLORE COLLECTION": "اكتشف المجموعة",
  "SCROLL TO EXPLORE ↓": "مرر لاكتشاف المزيد ↓",
  "THE ART OF COMFORT": "فن الراحة",
  "NATURAL BY DESIGN": "طبيعة في التصميم",
  "DESIGNED FOR LIVING": "مصمم للحياة",
  QUIET: "هدوء",
  COMFORT: "راحة",
  PURE: "نقاء",
  BALANCE: "توازن",
  MADE: "صُنعت",
  "TO LIVE": "لتعيش",
  "Discover the beauty of simple living and timeless furniture.": "اكتشف جمال الحياة البسيطة والأثاث الأنيق.",
  "Natural materials and thoughtful details for your home.": "خامات طبيعية وتفاصيل مميزة لمنزلك.",
  "Furniture that makes every everyday moment special.": "أثاث يجعل لحظاتك اليومية أكثر تميزًا.",
  "THOUGHTFUL DESIGN": "تصميم مدروس",
  "Made with intention": "صُنع بعناية",
  "NATURAL MATERIALS": "خامات طبيعية",
  "Quality that lasts": "جودة تدوم",
  "FREE SHIPPING": "شحن مجاني",
  "On orders over $150": "للطلبات فوق 150 دولارًا",
  "MADE TO LOVE": "صُنع بحب",
  "For everyday living": "لتفاصيل الحياة اليومية",
  "CURATED FOR YOUR HOME": "اختيارات مميزة لمنزلك",
  "DISCOVER OUR LATEST": "اكتشف أحدث",
  "ARRIVALS TODAY.": "إضافاتنا اليوم.",
  "VIEW ALL PRODUCTS": "عرض كل المنتجات",
  All: "الكل",
  Furniture: "الأثاث",
  Lighting: "الإضاءة",
  Decor: "الديكور",
  "Cloud Lounge Chair": "كرسي كلاود المريح",
  "Nordic Wooden Stool": "مقعد خشبي نوردك",
  "Minimal Pendant Lamp": "مصباح معلق بسيط",
  "Ceramic Table Decor": "قطعة ديكور سيراميك",
  "Modern Living Sofa": "أريكة عصرية",
  "Elegant Table Lamp": "مصباح طاولة أنيق",
  "Natural Ceramic Vase": "مزهرية سيراميك طبيعية",
  "Wooden Design Chair": "كرسي خشبي عصري",
  "Linen Lounge Chair": "كرسي كتان مريح",
  "Minimal Sofa": "أريكة بسيطة",
  "Oak Coffee Table": "طاولة قهوة بلوط",
  "Ceramic Pendant": "مصباح سيراميك معلق",
  "Modern Floor Lamp": "مصباح أرضي عصري",
  "Decorative Vase": "مزهرية ديكور",
  "Soft Cushion": "وسادة ناعمة",
  "Natural Wall Art": "لوحة جدارية طبيعية",
  "BEST SELLER": "الأكثر مبيعًا",
  NEW: "جديد",
  POPULAR: "الأكثر رواجًا",
  FEATURED: "قطعة مميزة",
  "ADD TO BAG": "أضف إلى السلة",
  "FIND YOUR STYLE": "اعثر على أسلوبك",
  "SPACES THAT": "مساحات تشبه",
  "FEEL LIKE HOME.": "دفء المنزل.",
  "EXPLORE ALL": "اكتشف الكل",
  "Living Room": "غرفة المعيشة",
  Bedroom: "غرفة النوم",
  "EXPLORE ↗": "اكتشف ↗",
  "THE NORDA PHILOSOPHY": "فلسفة نوردا",
  LESS: "أقل،",
  "BUT BETTER.": "ولكن أفضل.",
  "We believe a beautiful home isn't about having more. It's about choosing pieces that matter. Objects made with care, designed to stay, and created to make everyday moments feel special.": "نؤمن أن جمال المنزل لا يعني امتلاك المزيد، بل اختيار قطع لها قيمة. تفاصيل صُنعت بعناية وصُممت لتدوم.",
  "DISCOVER OUR STORY": "اكتشف حكايتنا",
  "MADE TO": "صُنعت لكي",
  "BE LIVED IN.": "تعيش معها.",
  "NORDA STUDIO — EST. 2024": "استوديو نوردا — تأسس 2024",
  "REAL HOMES, REAL STORIES": "بيوت حقيقية وحكايات حقيقية",
  "LOVED PIECES.": "قطع محبوبة.",
  "HAPPY HOMES.": "وبيوت سعيدة.",
  "Beautiful quality and thoughtful details. Every piece feels special in our home.": "جودة رائعة وتفاصيل مميزة في منزلنا.",
  "The design is simple, timeless and exactly what we were looking for.": "تصميم بسيط وأنيق وهذا ما كنا نبحث عنه.",
  "Wonderful materials and a beautiful shopping experience. Highly recommended.": "خامات رائعة وتجربة تسوق مميزة.",
  "A LITTLE NOTE FROM NORDA": "رسالة صغيرة من نوردا",
  "MAKE ROOM": "اترك مساحة",
  "FOR GOOD THINGS.": "للأشياء الجميلة.",
  "Get inspired, discover new arrivals and enjoy 10% off your first order.": "اكتشف أحدث منتجاتنا واستمتع بخصم 10% على أول طلب.",
  "YOUR EMAIL ADDRESS": "بريدك الإلكتروني",
  SUBSCRIBE: "اشترك",
  "Thank you for subscribing to NORDA!": "شكرًا لاشتراكك في نوردا!",
  "Creating spaces that feel like home.": "نصنع مساحات تشعرك بالدفء.",
  EXPLORE: "اكتشف",
  "Shop all": "كل المنتجات",
  "Our story": "حكايتنا",
  HELP: "المساعدة",
  "Contact us": "تواصل معنا",
  Shipping: "الشحن",
  Returns: "الاسترجاع",
  "FOLLOW US": "تابعنا",
  "© 2026 NORDA STUDIO. ALL RIGHTS RESERVED.": "© 2026 نوردا. جميع الحقوق محفوظة.",
  "MADE WITH INTENTION.": "صُنع باهتمام.",
  "BACK TO TOP ↑": "العودة للأعلى ↑",
  "YOUR BAG": "سلة مشترياتك",
  "Your bag is empty.": "سلتك فارغة.",
  "Discover something beautiful for your home.": "اكتشف قطعة جميلة لمنزلك.",
  "CONTINUE SHOPPING": "متابعة التسوق",
  REMOVE: "إزالة",
  SUBTOTAL: "الإجمالي الفرعي",
  "Shipping calculated at checkout.": "سيتم حساب الشحن عند إتمام الطلب.",
  "PROCEED TO CHECKOUT ↗": "إتمام الشراء ↗",
  "Loading products...": "جاري تحميل المنتجات...",
  "Could not load products. Make sure the Fake API is running.": "تعذر تحميل المنتجات. تأكد من تشغيل Fake API.",
  "Product added to your bag": "تمت إضافة المنتج إلى السلة",
  "Please enter your name": "من فضلك أدخل الاسم بالكامل",
  "WELCOME BACK": "مرحبًا بعودتك",
  "CREATE ACCOUNT": "إنشاء حساب جديد",
  "SIGN IN": "تسجيل الدخول",
  REGISTER: "إنشاء حساب",
  "Full name": "الاسم بالكامل",
  "Email address": "البريد الإلكتروني",
  Password: "كلمة المرور",
  "Incorrect email or password": "البريد الإلكتروني أو كلمة المرور غير صحيحة",
  "This email is already registered": "البريد الإلكتروني مسجل بالفعل",
  "You are signed in": "تم تسجيل الدخول بنجاح",
  "PAYMENT METHOD": "طريقة الدفع",
  "Cash on delivery": "الدفع عند الاستلام",
  "Bank card (demo only)": "بطاقة بنكية (تجريبي)",
  CHECKOUT: "إتمام الطلب",
  "Phone number": "رقم الهاتف",
  "Delivery address": "عنوان التوصيل بالتفصيل",
  "ORDER TOTAL": "إجمالي الطلب",
  "PLACE ORDER": "تأكيد الطلب",
  "No money is charged. This is a simulated checkout only.": "لا يتم سحب أي أموال. الدفع تجريبي فقط.",
  "Order placed successfully": "تم تسجيل الطلب بنجاح",
  "Could not place order. Check that the Fake API is running.": "تعذر تسجيل الطلب. تأكد من تشغيل Fake API.",
  "Open menu": "فتح القائمة",
  "Close menu": "إغلاق القائمة",
};

const fallbackProducts = [
  { id: "norda-1", name: "Linen Lounge Chair", price: 420, category: "Furniture", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85", tag: "BEST SELLER" },
  { id: "norda-2", name: "Minimal Sofa", price: 890, category: "Furniture", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=85" },
  { id: "norda-3", name: "Oak Coffee Table", price: 350, category: "Furniture", image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900&q=85" },
  { id: "norda-4", name: "Ceramic Pendant", price: 180, category: "Lighting", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85", tag: "NEW" },
  { id: "norda-5", name: "Modern Floor Lamp", price: 240, category: "Lighting", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85" },
  { id: "norda-6", name: "Decorative Vase", price: 65, category: "Decor", image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900&q=85" },
  { id: "norda-7", name: "Soft Cushion", price: 45, category: "Decor", image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=900&q=85" },
  { id: "norda-8", name: "Natural Wall Art", price: 120, category: "Decor", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=900&q=85" },
];

const readStorage = (key, fallbackValue) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallbackValue;
  } catch {
    return fallbackValue;
  }
};

function App() {
  const [slide, setSlide] = useState(0);
  const [category, setCategory] = useState("All");

  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [cart, setCart] = useState(() => {
    const savedCart = readStorage("norda-cart", []);
    return Array.isArray(savedCart)
      ? savedCart.map((item) => ({
          ...item,
          quantity: Math.max(1, Number(item.quantity) || 1),
          price: Number(item.price) || 0,
          image: item.image || fallbackProducts[0].image,
        }))
      : [];
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(() => readStorage("norda-user", null));

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "cod",
  });

  const [email, setEmail] = useState("");
  const [lang, setLang] = useState("en");

  const [theme, setTheme] = useState(() =>
    localStorage.getItem("norda-theme") === "dark" ? "dark" : "light"
  );

  const [notice, setNotice] = useState("");
  const noticeTimerRef = useRef(null);

  const ar = lang === "ar";
  const t = (value) => (ar ? arText[value] || value : value);

  useEffect(() => {
    getProducts()
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        const normalizedProducts = list.map((item, index) => ({
          ...item,
          id: item.id ?? `norda-api-${index + 1}`,
          name: item.name || item.title || fallbackProducts[index % fallbackProducts.length].name,
          price: Number(item.price) || 0,
          category: item.category || "Furniture",
          image: item.image || item.imageUrl || item.thumbnail || fallbackProducts[index % fallbackProducts.length].image,
        }));
        setProducts(normalizedProducts.length ? normalizedProducts : fallbackProducts);
        setProductsError("");
      })
      .catch(() => {
        setProducts(fallbackProducts);
        setProductsError("");
      })
      .finally(() => setProductsLoading(false));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("norda-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("norda-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("norda-user", JSON.stringify(user));
    } else {
      localStorage.removeItem("norda-user");
    }
  }, [user]);

  useEffect(() => {
    const anyOverlayOpen = cartOpen || authOpen || checkoutOpen;
    document.body.style.overflow = anyOverlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, authOpen, checkoutOpen]);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal, .reveal-image");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -45px 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [category, lang, products]);

  const showNotice = (message) => {
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }
    setNotice(message);
    noticeTimerRef.current = setTimeout(() => setNotice(""), 3000);
  };

  const addToCart = (product) => {
    setCart((previous) => {
      const found = previous.find((item) => item.id === product.id);

      if (found) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });

    showNotice("Product added to your bag");
  };

  const updateQuantity = (id, amount) => {
    setCart((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + amount) }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart((previous) => previous.filter((item) => item.id !== id));
  };

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) => product.category === category);

  const totalItems = cart.reduce(
    (sum, product) => sum + product.quantity,
    0
  );

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  const closeMenu = () => setMenuOpen(false);

  const subscribe = (event) => {
    event.preventDefault();

    if (email.trim()) {
      showNotice("Thank you for subscribing to NORDA!");
      setEmail("");
    }
  };

  const submitAuth = (event) => {
    event.preventDefault();

    const storedUsers = readStorage("norda-users", []);
    const users = Array.isArray(storedUsers) ? storedUsers : [];
    const normalizedEmail = authForm.email.trim().toLowerCase();
    const normalizedName = authForm.name.trim();

    if (authMode === "register") {
      if (!normalizedName) {
        showNotice("Please enter your name");
        return;
      }

      if (users.some((item) => (item.email || "").toLowerCase() === normalizedEmail)) {
        showNotice("This email is already registered");
        return;
      }

      const newUser = {
        name: normalizedName,
        email: normalizedEmail,
        password: authForm.password,
      };

      localStorage.setItem(
        "norda-users",
        JSON.stringify([...users, newUser])
      );

      setUser({ name: newUser.name, email: newUser.email });
    } else {
      const found = users.find(
        (item) =>
          (item.email || "").toLowerCase() === normalizedEmail &&
          item.password === authForm.password
      );

      if (!found) {
        showNotice("Incorrect email or password");
        return;
      }

      setUser({ name: found.name, email: found.email });
    }

    setAuthOpen(false);
    setAuthForm({ name: "", email: "", password: "" });
    showNotice("You are signed in");
  };

  const submitOrder = async (event) => {
    event.preventDefault();

    if (cart.length === 0) return;

    const orderPayload = {
      customer: checkoutForm,
      userEmail: user?.email || "guest@norda.local",
      items: cart,
      total,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    try {
      const order = await createOrder(orderPayload);

      setCart([]);
      setCheckoutOpen(false);
      setCartOpen(false);

      setCheckoutForm({
        name: "",
        phone: "",
        address: "",
        payment: "cod",
      });

      showNotice(`${t("Order placed successfully")} #${order.id}`);
    } catch {
      const savedOrders = readStorage("norda-orders", []);
      const localOrder = {
        ...orderPayload,
        id: `local-${Date.now().toString().slice(-5)}`,
      };
      localStorage.setItem(
        "norda-orders",
        JSON.stringify([localOrder, ...(Array.isArray(savedOrders) ? savedOrders : [])])
      );

      setCart([]);
      setCheckoutOpen(false);
      setCartOpen(false);
      setCheckoutForm({
        name: "",
        phone: "",
        address: "",
        payment: "cod",
      });

      showNotice(`${t("Order placed successfully")} #${localOrder.id}`);
    }
  };

  return (
    <div
      className={`website ${ar ? "is-arabic" : ""}`}
      dir={ar ? "rtl" : "ltr"}
      lang={lang}
    >
      <div className="announcement">
        {t("FREE SHIPPING ON ORDERS OVER $150")}
        <span>✦</span>
        {t("DESIGNED FOR EVERYDAY LIVING")}
      </div>

      <header className="navbar">
        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={t(menuOpen ? "Close menu" : "Open menu")}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <a href="#home" className="logo">
          NORDA<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[
            ["#home", "HOME"],
            ["#shop", "SHOP"],
            ["#collections", "COLLECTIONS"],
            ["#about", "ABOUT"],
            ["#contact", "CONTACT"],
          ].map(([href, label]) => (
            <a href={href} onClick={closeMenu} key={label}>
              {t(label)}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="lang-toggle"
            onClick={() => setLang(ar ? "en" : "ar")}
          >
            {ar ? "English" : "العربية"}
          </button>

          <button
            className="theme-toggle"
            onClick={() =>
              setTheme(theme === "light" ? "dark" : "light")
            }
            aria-label="Toggle theme"
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          <button
            className="account-button"
            onClick={() => (user ? setUser(null) : setAuthOpen(true))}
          >
            {user ? t("LOG OUT") : t("ACCOUNT")}
          </button>

          <button className="cart-button" onClick={() => setCartOpen(true)}>
            {t("BAG")} <span>({totalItems})</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-green">
            <div className="hero-copy" key={`${slide}-${lang}`}>
              <p className="hero-eyebrow">
                <span></span>
                {t("DESIGNED FOR SLOW LIVING")}
              </p>

              <h1>
                {t(slides[slide].first)}
                <br />
                <span>{t(slides[slide].second)}</span>
                <i>.</i>
              </h1>

              <p className="hero-description">
                {t(slides[slide].description)}
              </p>

              <a href="#shop" className="hero-button">
                {t("EXPLORE COLLECTION")} <span>↗</span>
              </a>
            </div>

            <div className="hero-bottom">
              <span>0{slide + 1} — 0{slides.length}</span>

              <div className="hero-dots">
                {slides.map((item, index) => (
                  <button
                    key={item.first}
                    className={
                      slide === index ? "hero-dot active" : "hero-dot"
                    }
                    onClick={() => setSlide(index)}
                    aria-label={`Show slide ${index + 1}`}
                  />
                ))}
              </div>

              <span>{t("SCROLL TO EXPLORE ↓")}</span>
            </div>
          </div>

          <div className="hero-cream">
            <div className="hero-image-frame" key={slide}>
              <img
                src={slides[slide].image}
                alt="NORDA furniture collection"
                fetchPriority="high"
              />
            </div>

            <div className="hero-side-label">
              <span>0{slide + 1}</span>
              <span>{t(slides[slide].label)}</span>
            </div>

            <div className="hero-stamp">N</div>
          </div>
        </section>

        <section className="features">
          {[
            ["✳", "THOUGHTFUL DESIGN", "Made with intention"],
            ["◇", "NATURAL MATERIALS", "Quality that lasts"],
            ["↗", "FREE SHIPPING", "On orders over $150"],
            ["♡", "MADE TO LOVE", "For everyday living"],
          ].map(([icon, title, subtitle]) => (
            <div className="feature reveal" key={title}>
              <span className="feature-icon">{icon}</span>
              <div>
                <h4>{t(title)}</h4>
                <p>{t(subtitle)}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="section products-section" id="shop">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">{t("CURATED FOR YOUR HOME")}</p>
              <h2>
                {t("DISCOVER OUR LATEST")}
                <br />
                {t("ARRIVALS TODAY.")}
              </h2>
            </div>

            <a
              href="#shop"
              className="view-link"
              onClick={() => setCategory("All")}
            >
              {t("VIEW ALL PRODUCTS")} <span>↗</span>
            </a>
          </div>

          <div className="filters reveal">
            {["All", "Furniture", "Lighting", "Decor"].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={category === item ? "filter active" : "filter"}
              >
                {t(item)}
              </button>
            ))}
          </div>

          {productsLoading && (
            <p className="api-message">{t("Loading products...")}</p>
          )}

          {productsError && (
            <p className="api-message error">{t(productsError)}</p>
          )}

          {!productsLoading && !productsError && (
            <div className="product-grid">
              {filteredProducts.map((product, index) => (
                <article
                  className="product-card reveal"
                  key={product.id}
                  style={{
                    "--reveal-delay": `${(index % 4) * 90}ms`,
                  }}
                >
                  <div className="product-image">
                    <img
                      className="reveal-image"
                      src={product.image || fallbackProducts[0].image}
                      alt={t(product.name || "NORDA product")}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = fallbackProducts[0].image;
                      }}
                    />

                    {product.tag && (
                      <span className="product-tag">
                        {t(product.tag)}
                      </span>
                    )}

                    <button
                      className="quick-add"
                      onClick={() => addToCart(product)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      +
                    </button>
                  </div>

                  <div className="product-info">
                    <div>
                      <h3>{t(product.name)}</h3>
                      <p>{t(product.category)}</p>
                    </div>
                    <strong>${product.price}</strong>
                  </div>

                  <button
                    className="add-link"
                    onClick={() => addToCart(product)}
                  >
                    {t("ADD TO BAG")} <span>+</span>
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="section collections-section" id="collections">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow">{t("FIND YOUR STYLE")}</p>
              <h2>
                {t("SPACES THAT")}
                <br />
                {t("FEEL LIKE HOME.")}
              </h2>
            </div>

            <a
              href="#shop"
              className="view-link"
              onClick={() => setCategory("All")}
            >
              {t("EXPLORE ALL")} <span>↗</span>
            </a>
          </div>

          <div className="collection-grid">
            {categories.map((item, index) => (
              <a
                href="#shop"
                className="collection-card reveal"
                key={item.number}
                style={{ "--reveal-delay": `${index * 100}ms` }}
                onClick={() => setCategory(item.filterCategory)}
              >
                <img
                  className="reveal-image"
                  src={item.image}
                  alt={t(item.title)}
                  loading="lazy"
                />

                <span className="collection-number">{item.number}</span>

                <div className="collection-caption">
                  <h3>{t(item.title)}</h3>
                  <span>{t("EXPLORE ↗")}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="brand-story" id="about">
          <div className="story-image">
            <img
              className="reveal-image"
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85"
              alt="Minimal natural living room"
              loading="lazy"
            />

            <span className="story-image-text">
              {t("MADE TO")}
              <br />
              {t("BE LIVED IN.")}
            </span>
          </div>

          <div className="story-content reveal">
            <p className="eyebrow">{t("THE NORDA PHILOSOPHY")}</p>

            <h2>
              {t("LESS")}
              <br />
              {t("BUT BETTER.")}
            </h2>

            <p>
              {t(
                "We believe a beautiful home isn't about having more. It's about choosing pieces that matter. Objects made with care, designed to stay, and created to make everyday moments feel special."
              )}
            </p>

            <a href="#contact" className="story-button">
              {t("DISCOVER OUR STORY")} <span>↗</span>
            </a>

            <div className="story-signature">
              {t("NORDA STUDIO — EST. 2024")}
            </div>
          </div>
        </section>

        <section className="section reviews-section">
          <div className="center-heading reveal">
            <p className="eyebrow">{t("REAL HOMES, REAL STORIES")}</p>
            <h2>
              {t("LOVED PIECES.")}
              <br />
              {t("HAPPY HOMES.")}
            </h2>
          </div>

          <div className="review-grid">
            {reviews.map((review, index) => (
              <article
                className="review-card reveal"
                key={review.name}
                style={{ "--reveal-delay": `${index * 100}ms` }}
              >
                <div className="review-stars">★★★★★</div>
                <span className="quote-mark">“</span>
                <p>{t(review.text)}</p>

                <div className="review-person">
                  <div className="avatar">
                    {review.name.charAt(0)}
                  </div>

                  <div>
                    <h4>{review.name}</h4>
                    <span>{review.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter" id="contact">
          <p className="eyebrow reveal">
            {t("A LITTLE NOTE FROM NORDA")}
          </p>

          <h2 className="reveal">
            {t("MAKE ROOM")}
            <br />
            {t("FOR GOOD THINGS.")}
          </h2>

          <p className="reveal">
            {t(
              "Get inspired, discover new arrivals and enjoy 10% off your first order."
            )}
          </p>

          <form className="newsletter-form reveal" onSubmit={subscribe}>
            <input
              type="email"
              placeholder={t("YOUR EMAIL ADDRESS")}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <button type="submit">{t("SUBSCRIBE")} ↗</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              NORDA<span>.</span>
            </a>
            <p>{t("Creating spaces that feel like home.")}</p>

            <div className="social-links">
              <a href="#contact">IG</a>
              <a href="#contact">PIN</a>
              <a href="#contact">FB</a>
            </div>
          </div>

          <div className="footer-column">
            <h4>{t("EXPLORE")}</h4>
            <a href="#shop" onClick={() => setCategory("All")}>
              {t("Shop all")}
            </a>
            <a href="#collections">{t("COLLECTIONS")}</a>
            <a href="#about">{t("Our story")}</a>
          </div>

          <div className="footer-column">
            <h4>{t("HELP")}</h4>
            <a href="#contact">{t("Contact us")}</a>
            <a href="#contact">{t("Shipping")}</a>
            <a href="#contact">{t("Returns")}</a>
          </div>

          <div className="footer-column">
            <h4>{t("FOLLOW US")}</h4>
            <a href="#contact">Instagram ↗</a>
            <a href="#contact">Pinterest ↗</a>
            <a href="#contact">Facebook ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {t("© 2026 NORDA STUDIO. ALL RIGHTS RESERVED.")}
          </span>
          <span>{t("MADE WITH INTENTION.")}</span>
          <a href="#home">{t("BACK TO TOP ↑")}</a>
        </div>
      </footer>

      {notice && <div className="toast-message">{t(notice)}</div>}

      {/* CART */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-header">
              <h2>
                {t("YOUR BAG")} ({totalItems})
              </h2>
              <button onClick={() => setCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>♡</span>
                <h3>{t("Your bag is empty.")}</h3>
                <p>{t("Discover something beautiful for your home.")}</p>
                <button onClick={() => setCartOpen(false)}>
                  {t("CONTINUE SHOPPING")}
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((product) => (
                    <div className="cart-item" key={product.id}>
                      <img
                        src={product.image || fallbackProducts[0].image}
                        alt={t(product.name || "NORDA product")}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = fallbackProducts[0].image;
                        }}
                      />

                      <div className="cart-item-info">
                        <h4>{t(product.name)}</h4>
                        <p>${product.price}</p>

                        <div className="quantity-control">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span>{product.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="remove-item"
                          onClick={() => removeFromCart(product.id)}
                        >
                          {t("REMOVE")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <div>
                    <span>{t("SUBTOTAL")}</span>
                    <strong>${total}</strong>
                  </div>
                  <p>{t("Shipping calculated at checkout.")}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutOpen(true);
                    }}
                  >
                    {t("PROCEED TO CHECKOUT ↗")}
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* AUTH MODAL */}
      {authOpen && (
        <div
          className="modal-overlay"
          onClick={() => setAuthOpen(false)}
        >
          <div
            className="store-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setAuthOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <p className="eyebrow">NORDA STUDIO</p>
            <h2>
              {t(authMode === "login" ? "WELCOME BACK" : "CREATE ACCOUNT")}
            </h2>

            <div className="auth-switch">
              <button
                type="button"
                className={authMode === "login" ? "active" : ""}
                onClick={() => setAuthMode("login")}
              >
                {t("SIGN IN")}
              </button>
              <button
                type="button"
                className={authMode === "register" ? "active" : ""}
                onClick={() => setAuthMode("register")}
              >
                {t("REGISTER")}
              </button>
            </div>

            <form className="store-form" onSubmit={submitAuth}>
              {authMode === "register" && (
                <input
                  type="text"
                  placeholder={t("Full name")}
                  value={authForm.name}
                  onChange={(event) =>
                    setAuthForm({ ...authForm, name: event.target.value })
                  }
                  required
                />
              )}

              <input
                type="email"
                placeholder={t("Email address")}
                value={authForm.email}
                onChange={(event) =>
                  setAuthForm({ ...authForm, email: event.target.value })
                }
                required
              />

              <input
                type="password"
                placeholder={t("Password")}
                value={authForm.password}
                onChange={(event) =>
                  setAuthForm({ ...authForm, password: event.target.value })
                }
                required
              />

              <button type="submit">
                {t(authMode === "login" ? "SIGN IN" : "REGISTER")}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {checkoutOpen && (
        <div
          className="modal-overlay"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            className="store-modal checkout-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setCheckoutOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            <p className="eyebrow">{t("CHECKOUT")}</p>
            <h2>{t("CHECKOUT")}</h2>

            <form className="store-form" onSubmit={submitOrder}>
              <input
                type="text"
                placeholder={t("Full name")}
                value={checkoutForm.name}
                onChange={(event) =>
                  setCheckoutForm({ ...checkoutForm, name: event.target.value })
                }
                required
              />

              <input
                type="tel"
                placeholder={t("Phone number")}
                value={checkoutForm.phone}
                onChange={(event) =>
                  setCheckoutForm({ ...checkoutForm, phone: event.target.value })
                }
                required
              />

              <input
                type="text"
                placeholder={t("Delivery address")}
                value={checkoutForm.address}
                onChange={(event) =>
                  setCheckoutForm({ ...checkoutForm, address: event.target.value })
                }
                required
              />

              <select
                value={checkoutForm.payment}
                onChange={(event) =>
                  setCheckoutForm({ ...checkoutForm, payment: event.target.value })
                }
              >
                <option value="cod">{t("Cash on delivery")}</option>
                <option value="card">{t("Bank card (demo only)")}</option>
              </select>

              <div className="checkout-summary">
                <span>{t("ORDER TOTAL")}</span>
                <strong>${total}</strong>
              </div>

              <button type="submit">{t("PLACE ORDER")}</button>

              <p className="demo-note">
                {t("No money is charged. This is a simulated checkout only.")}
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;