// Shopify Store Setup Backend Configuration
// This file contains the backend setup and configuration for the Shopify store

const ShopifySetup = {
    // Store Configuration
    storeConfig: {
        name: "PawLuxury",
        domain: "pawluxury.myshopify.com",
        email: "hello@pawluxury.com",
        currency: "USD",
        timezone: "America/New_York",
        weightUnit: "lb",
        customerAccounts: "optional",
        passwordProtection: {
            enabled: true,
            password: "paw2024"
        }
    },

    // Theme Configuration
    themeConfig: {
        themeName: "Dawn",
        themeSettings: {
            colors: {
                primary: "#2C3E50",
                secondary: "#E8F4F8",
                accent: "#FF6B6B",
                neutral: "#F8F9FA",
                text: "#2C3E50",
                textMuted: "#6C757D"
            },
            typography: {
                headingFont: "Playfair Display",
                bodyFont: "Lato",
                buttonFont: "Lato"
            },
            layout: {
                containerWidth: "1200px",
                gutter: "20px",
                borderRadius: "8px"
            }
        }
    },

    // Navigation Structure
    navigation: {
        mainMenu: [
            {
                title: "Home",
                url: "/",
                type: "home"
            },
            {
                title: "Shop All",
                url: "/collections/all",
                type: "catalog"
            },
            {
                title: "Collections",
                url: "/collections",
                type: "collections",
                children: [
                    { title: "Dog Beds", url: "/collections/dog-beds" },
                    { title: "Smart Feeders", url: "/collections/smart-feeders" },
                    { title: "Grooming", url: "/collections/grooming" },
                    { title: "Travel", url: "/collections/travel" },
                    { title: "New Arrivals", url: "/collections/new-arrivals" },
                    { title: "Best Sellers", url: "/collections/best-sellers" }
                ]
            },
            {
                title: "About Us",
                url: "/pages/about-us",
                type: "page"
            },
            {
                title: "Contact",
                url: "/pages/contact",
                type: "page"
            },
            {
                title: "Track Order",
                url: "/pages/track-order",
                type: "page"
            }
        ],
        footerMenu: {
            quickLinks: [
                { title: "Shop All", url: "/collections/all" },
                { title: "About Us", url: "/pages/about-us" },
                { title: "Contact", url: "/pages/contact" },
                { title: "Track Order", url: "/pages/track-order" }
            ],
            customerService: [
                { title: "FAQ", url: "/pages/faq" },
                { title: "Shipping Info", url: "/pages/shipping" },
                { title: "Returns", url: "/pages/returns" },
                { title: "Size Guide", url: "/pages/size-guide" }
            ],
            legal: [
                { title: "Privacy Policy", url: "/pages/privacy-policy" },
                { title: "Terms of Service", url: "/pages/terms-of-service" },
                { title: "Refund Policy", url: "/pages/refund-policy" },
                { title: "Cookie Policy", url: "/pages/cookie-policy" }
            ]
        }
    },

    // Product Data Structure
    products: [
        {
            title: "Luxury Orthopedic Dog Bed",
            handle: "luxury-orthopedic-dog-bed",
            productType: "Dog Beds",
            vendor: "PawLuxury",
            tags: ["orthopedic", "luxury", "joint support", "washable", "large dog bed", "best-seller"],
            variants: [
                {
                    title: "Small / Charcoal",
                    option1: "Small",
                    option2: "Charcoal",
                    sku: "PDB-001-S-CH",
                    price: "69.99",
                    compareAtPrice: "89.99",
                    weight: 5.0,
                    inventoryQuantity: 25,
                    requiresShipping: true,
                    taxable: true
                },
                {
                    title: "Medium / Charcoal",
                    option1: "Medium",
                    option2: "Charcoal",
                    sku: "PDB-001-M-CH",
                    price: "89.99",
                    compareAtPrice: "119.99",
                    weight: 8.0,
                    inventoryQuantity: 15,
                    requiresShipping: true,
                    taxable: true
                },
                {
                    title: "Large / Charcoal",
                    option1: "Large",
                    option2: "Charcoal",
                    sku: "PDB-001-L-CH",
                    price: "109.99",
                    compareAtPrice: "149.99",
                    weight: 12.0,
                    inventoryQuantity: 10,
                    requiresShipping: true,
                    taxable: true
                }
            ],
            description: "Give your furry friend the comfort they deserve with our Premium Orthopedic Dog Bed. Designed with high-density memory foam, this bed provides exceptional joint support for dogs of all ages, especially seniors and larger breeds.",
            seo: {
                title: "Premium Orthopedic Dog Bed | Joint Support | PawLuxury",
                description: "Luxury orthopedic dog beds with memory foam. Provides joint support and ultimate comfort for dogs of all sizes. Free shipping on orders $50+."
            },
            images: [
                "https://images.unsplash.com/photo-1552728089-57bdde3e0097?w=800&h=800&fit=crop",
                "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=800&fit=crop",
                "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=800&fit=crop",
                "https://images.unsplash.com/photo-1596428669946-29e693c7a9a2?w=800&h=800&fit=crop"
            ],
            collections: ["dog-beds", "best-sellers", "new-arrivals"]
        },
        {
            title: "Smart Automatic Pet Feeder",
            handle: "smart-automatic-pet-feeder",
            productType: "Smart Feeders",
            vendor: "PawLuxury",
            tags: ["smart", "automatic", "feeder", "app-controlled", "portion control", "new"],
            variants: [
                {
                    title: "White",
                    option1: "White",
                    sku: "SPF-002-WH",
                    price: "149.99",
                    compareAtPrice: "189.99",
                    weight: 3.5,
                    inventoryQuantity: 20,
                    requiresShipping: true,
                    taxable: true
                },
                {
                    title: "Black",
                    option1: "Black",
                    sku: "SPF-002-BK",
                    price: "149.99",
                    compareAtPrice: "189.99",
                    weight: 3.5,
                    inventoryQuantity: 18,
                    requiresShipping: true,
                    taxable: true
                }
            ],
            description: "Revolutionize your pet's feeding routine with our Smart Automatic Pet Feeder. Featuring app-controlled scheduling, portion control, and real-time monitoring, this feeder ensures your pet is always fed on time, every time.",
            seo: {
                title: "Smart Automatic Pet Feeder | App-Controlled | PawLuxury",
                description: "App-controlled automatic pet feeder with portion control and scheduling. Perfect for busy pet owners. Free shipping on orders $50+."
            },
            images: [
                "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=800&fit=crop",
                "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=800&fit=crop"
            ],
            collections: ["smart-feeders", "new-arrivals", "best-sellers"]
        },
        {
            title: "Professional Pet Grooming Kit",
            handle: "professional-pet-grooming-kit",
            productType: "Grooming",
            vendor: "PawLuxury",
            tags: ["grooming", "professional", "clippers", "quiet", "home grooming"],
            variants: [
                {
                    title: "Standard Kit",
                    option1: "Standard Kit",
                    sku: "PGK-003-ST",
                    price: "59.99",
                    compareAtPrice: "79.99",
                    weight: 2.0,
                    inventoryQuantity: 30,
                    requiresShipping: true,
                    taxable: true
                },
                {
                    title: "Deluxe Kit",
                    option1: "Deluxe Kit",
                    sku: "PGK-003-DX",
                    price: "89.99",
                    compareAtPrice: "119.99",
                    weight: 3.0,
                    inventoryQuantity: 15,
                    requiresShipping: true,
                    taxable: true
                }
            ],
            description: "Professional-grade grooming kit for home use. Features quiet clippers, multiple blade attachments, and ergonomic design for stress-free grooming sessions.",
            seo: {
                title: "Professional Pet Grooming Kit | Quiet Clippers | PawLuxury",
                description: "Complete pet grooming kit with quiet clippers and professional tools. Perfect for home grooming. Free shipping on orders $50+."
            },
            images: [
                "https://images.unsplash.com/photo-1596428669946-29e693c7a9a2?w=800&h=800&fit=crop",
                "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=800&h=800&fit=crop"
            ],
            collections: ["grooming", "best-sellers"]
        },
        {
            title: "Airline Approved Pet Carrier",
            handle: "airline-approved-pet-carrier",
            productType: "Travel",
            vendor: "PawLuxury",
            tags: ["carrier", "travel", "airline", "portable", "comfortable", "limited"],
            variants: [
                {
                    title: "Small",
                    option1: "Small",
                    sku: "APC-004-SM",
                    price: "69.99",
                    compareAtPrice: "89.99",
                    weight: 2.5,
                    inventoryQuantity: 8,
                    requiresShipping: true,
                    taxable: true
                },
                {
                    title: "Medium",
                    option1: "Medium",
                    sku: "APC-004-MD",
                    price: "79.99",
                    compareAtPrice: "99.99",
                    weight: 3.5,
                    inventoryQuantity: 5,
                    requiresShipping: true,
                    taxable: true
                }
            ],
            description: "Travel safely and comfortably with our airline-approved pet carrier. Features ventilation windows, comfortable padding, and meets all major airline requirements for in-cabin pet travel.",
            seo: {
                title: "Airline Approved Pet Carrier | Travel Safe | PawLuxury",
                description: "Airline approved pet carrier for safe travel. Comfortable design meets all airline requirements. Free shipping on orders $50+."
            },
            images: [
                "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=800&fit=crop",
                "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=800&fit=crop"
            ],
            collections: ["travel", "new-arrivals"]
        },
        {
            title: "Premium Pet Health Supplement",
            handle: "premium-pet-health-supplement",
            productType: "Health",
            vendor: "PawLuxury",
            tags: ["health", "supplement", "vitamins", "joint", "wellness", "subscription"],
            variants: [
                {
                    title: "30 Day Supply",
                    option1: "30 Day Supply",
                    sku: "PHS-005-30",
                    price: "29.99",
                    compareAtPrice: "39.99",
                    weight: 0.5,
                    inventoryQuantity: 50,
                    requiresShipping: true,
                    taxable: true
                },
                {
                    title: "90 Day Supply",
                    option1: "90 Day Supply",
                    sku: "PHS-005-90",
                    price: "79.99",
                    compareAtPrice: "119.99",
                    weight: 1.5,
                    inventoryQuantity: 25,
                    requiresShipping: true,
                    taxable: true
                }
            ],
            description: "Comprehensive health supplement for dogs and cats. Contains essential vitamins, minerals, and omega-3 fatty acids to support joint health, coat condition, and overall wellness.",
            seo: {
                title: "Premium Pet Health Supplement | Vitamins | PawLuxury",
                description: "Complete health supplement with vitamins and omega-3 for pets. Supports joint health and coat condition. Free shipping on orders $50+."
            },
            images: [
                "https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=800&fit=crop",
                "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=800&fit=crop"
            ],
            collections: ["health", "best-sellers"]
        }
    ],

    // Collections Structure
    collections: [
        {
            title: "Dog Beds",
            handle: "dog-beds",
            description: "Luxury orthopedic and comfortable beds for dogs of all sizes",
            image: "https://images.unsplash.com/photo-1552728089-57bdde3e0097?w=400&h=400&fit=crop",
            seo: {
                title: "Luxury Dog Beds | Orthopedic & Comfortable | PawLuxury",
                description: "Shop our collection of luxury dog beds including orthopedic beds, memory foam beds, and more. Free shipping on orders $50+."
            }
        },
        {
            title: "Smart Feeders",
            handle: "smart-feeders",
            description: "App-controlled automatic pet feeders for modern pet care",
            image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop",
            seo: {
                title: "Smart Pet Feeders | Automatic & App-Controlled | PawLuxury",
                description: "Shop smart automatic pet feeders with app control and portion management. Perfect for busy pet owners. Free shipping on orders $50+."
            }
        },
        {
            title: "Grooming",
            handle: "grooming",
            description: "Professional grooming tools and supplies for home use",
            image: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=400&h=400&fit=crop",
            seo: {
                title: "Pet Grooming Supplies | Professional Tools | PawLuxury",
                description: "Shop professional pet grooming supplies including clippers, brushes, and grooming kits. Free shipping on orders $50+."
            }
        },
        {
            title: "Travel",
            handle: "travel",
            description: "Travel accessories and carriers for safe pet transportation",
            image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop",
            seo: {
                title: "Pet Travel Accessories | Carriers & Safety | PawLuxury",
                description: "Shop pet travel accessories including airline-approved carriers, travel bowls, and safety gear. Free shipping on orders $50+."
            }
        },
        {
            title: "New Arrivals",
            handle: "new-arrivals",
            description: "Latest products and innovations in pet care",
            image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop",
            seo: {
                title: "New Pet Products | Latest Arrivals | PawLuxury",
                description: "Discover the latest pet products and innovations. New arrivals added weekly. Free shipping on orders $50+."
            }
        },
        {
            title: "Best Sellers",
            handle: "best-sellers",
            description: "Our most popular and highly-rated pet products",
            image: "https://images.unsplash.com/photo-1596428669946-29e693c7a9a2?w=400&h=400&fit=crop",
            seo: {
                title: "Best Selling Pet Products | Customer Favorites | PawLuxury",
                description: "Shop our best-selling pet products loved by thousands of customers. Top-rated and customer approved. Free shipping on orders $50+."
            }
        }
    ],

    // Pages Configuration
    pages: [
        {
            title: "About Us",
            handle: "about-us",
            content: `
                <h1>About PawLuxury</h1>
                <p>At PawLuxury, we believe that pets deserve the very best. Founded in 2024, our mission is to provide premium pet products that combine comfort, style, and functionality.</p>
                <h2>Our Story</h2>
                <p>PawLuxury was born from a simple observation: our pets are family, and they deserve products that reflect their importance in our lives. After struggling to find high-quality, stylish pet products that didn't compromise on comfort or durability, we decided to create our own.</p>
                <h2>Our Values</h2>
                <ul>
                    <li><strong>Quality:</strong> We never compromise on materials or craftsmanship</li>
                    <li><strong>Comfort:</strong> Pet comfort is at the heart of every design</li>
                    <li><strong>Style:</strong> Products that complement your home decor</li>
                    <li><strong>Innovation:</strong> Constantly improving and introducing new solutions</li>
                </ul>
                <h2>Our Promise</h2>
                <p>Every PawLuxury product is carefully selected and tested to ensure it meets our high standards for quality, safety, and comfort. We stand behind our products with a 30-day satisfaction guarantee and responsive customer service.</p>
            `,
            seo: {
                title: "About Us | PawLuxury - Premium Pet Accessories",
                description: "Learn about PawLuxury's mission to provide premium pet products. Our story, values, and commitment to quality pet care."
            }
        },
        {
            title: "Contact Us",
            handle: "contact",
            content: `
                <h1>Contact Us</h1>
                <p>We're here to help! Whether you have questions about our products, need assistance with an order, or just want to share feedback, we'd love to hear from you.</p>
                
                <h2>Get in Touch</h2>
                <p><strong>Email:</strong> hello@pawluxury.com</p>
                <p><strong>Phone:</strong> 1-800-PAW-LUX (1-800-729-589)</p>
                <p><strong>Hours:</strong> Monday-Friday 9AM-6PM EST</p>
                
                <h2>Send us a Message</h2>
                <form>
                    <div class="form-group">
                        <label for="name">Name</label>
                        <input type="text" id="name" name="name" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="subject">Subject</label>
                        <input type="text" id="subject" name="subject" required>
                    </div>
                    <div class="form-group">
                        <label for="message">Message</label>
                        <textarea id="message" name="message" rows="5" required></textarea>
                    </div>
                    <button type="submit">Send Message</button>
                </form>
                
                <h2>Frequently Asked Questions</h2>
                <p>Before contacting us, you might find your answer in our <a href="/pages/faq">FAQ section</a>.</p>
            `,
            seo: {
                title: "Contact Us | PawLuxury Customer Service",
                description: "Contact PawLuxury customer service. Get help with orders, products, and any questions about our premium pet accessories."
            }
        },
        {
            title: "FAQ",
            handle: "faq",
            content: `
                <h1>Frequently Asked Questions</h1>
                
                <h2>Shipping & Delivery</h2>
                <p><strong>Q: How long does shipping take?</strong><br>
                A: Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days.</p>
                
                <p><strong>Q: Do you offer free shipping?</strong><br>
                A: Yes! We offer free standard shipping on all orders over $50.</p>
                
                <p><strong>Q: Do you ship internationally?</strong><br>
                A: Currently, we only ship within the United States.</p>
                
                <h2>Returns & Refunds</h2>
                <p><strong>Q: What is your return policy?</strong><br>
                A: We offer a 30-day hassle-free return policy. Items must be unused and in original packaging.</p>
                
                <p><strong>Q: How do I initiate a return?</strong><br>
                A: Contact our customer service team at hello@pawluxury.com to start the return process.</p>
                
                <h2>Product Information</h2>
                <p><strong>Q: Are your products safe for pets?</strong><br>
                A: Yes! All our products are made from pet-safe materials and undergo rigorous safety testing.</p>
                
                <p><strong>Q: How do I clean your products?</strong><br>
                A: Care instructions vary by product. Please refer to the product description or contact us for specific cleaning guidance.</p>
            `,
            seo: {
                title: "FAQ | Frequently Asked Questions | PawLuxury",
                description: "Find answers to common questions about shipping, returns, products, and more at PawLuxury."
            }
        },
        {
            title: "Shipping & Returns",
            handle: "shipping",
            content: `
                <h1>Shipping & Returns</h1>
                
                <h2>Shipping Information</h2>
                <h3>Shipping Rates</h3>
                <ul>
                    <li>Standard Shipping (5-7 days): $5.99</li>
                    <li>Express Shipping (2-3 days): $14.99</li>
                    <li>Free Shipping on orders over $50</li>
                </ul>
                
                <h3>Processing Time</h3>
                <p>Orders are typically processed within 1-2 business days. You'll receive a tracking number via email once your order ships.</p>
                
                <h3>International Shipping</h3>
                <p>Currently, we only ship within the United States. We're working on expanding our shipping options internationally.</p>
                
                <h2>Return Policy</h2>
                <h3>30-Day Hassle-Free Returns</h3>
                <p>We want you to be completely satisfied with your purchase. If you're not happy with your order, you can return it within 30 days of delivery.</p>
                
                <h3>Return Conditions</h3>
                <ul>
                    <li>Items must be unused and in original packaging</li>
                    <li>Include all original tags and accessories</li>
                    <li>Customer is responsible for return shipping costs</li>
                    <li>Refunds processed within 5-7 business days of receipt</li>
                </ul>
                
                <h3>How to Return</h3>
                <ol>
                    <li>Contact our customer service team at hello@pawluxury.com</li>
                    <li>Provide your order number and reason for return</li>
                    <li>Receive return authorization and shipping label</li>
                    <li>Package items securely and ship back</li>
                    <li>Receive refund once items are received and inspected</li>
                </ol>
                
                <h3>Exchanges</h3>
                <p>Exchanges are available for different sizes or colors of the same product. Contact us to arrange an exchange.</p>
            `,
            seo: {
                title: "Shipping & Returns Policy | PawLuxury",
                description: "Learn about PawLuxury's shipping rates, delivery times, and 30-day return policy. Free shipping on orders over $50."
            }
        },
        {
            title: "Privacy Policy",
            handle: "privacy-policy",
            content: `
                <h1>Privacy Policy</h1>
                <p><strong>Last updated:</strong> March 15, 2024</p>
                
                <h2>Information We Collect</h2>
                <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.</p>
                
                <h2>How We Use Your Information</h2>
                <ul>
                    <li>To process and fulfill your orders</li>
                    <li>To provide customer service</li>
                    <li>To send promotional emails (with your consent)</li>
                    <li>To improve our products and services</li>
                </ul>
                
                <h2>Information Sharing</h2>
                <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.</p>
                
                <h2>Data Security</h2>
                <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
                
                <h2>Your Rights</h2>
                <p>You have the right to access, update, or delete your personal information. Contact us to exercise these rights.</p>
                
                <h2>Contact Us</h2>
                <p>If you have questions about this Privacy Policy, please contact us at hello@pawluxury.com</p>
            `,
            seo: {
                title: "Privacy Policy | PawLuxury",
                description: "PawLuxury's privacy policy explains how we collect, use, and protect your personal information."
            }
        },
        {
            title: "Terms of Service",
            handle: "terms-of-service",
            content: `
                <h1>Terms of Service</h1>
                <p><strong>Last updated:</strong> March 15, 2024</p>
                
                <h2>Agreement to Terms</h2>
                <p>By accessing and using PawLuxury's website and services, you agree to be bound by these Terms of Service.</p>
                
                <h2>Product Information</h2>
                <p>We strive to be as accurate as possible in the descriptions of our products. However, we do not warrant that product descriptions, colors, or other content are accurate, complete, reliable, current, or error-free.</p>
                
                <h2>Pricing and Availability</h2>
                <p>All prices are shown in USD and are subject to change without notice. We reserve the right to modify or discontinue a product at any time.</p>
                
                <h2>Orders and Payment</h2>
                <p>We reserve the right to refuse or cancel any order for any reason. Payment must be received before we process and ship your order.</p>
                
                <h2>Intellectual Property</h2>
                <p>All content on this website, including text, graphics, logos, and images, is the property of PawLuxury and protected by copyright and other intellectual property laws.</p>
                
                <h2>Limitation of Liability</h2>
                <p>PawLuxury shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of our products or website.</p>
                
                <h2>Governing Law</h2>
                <p>These Terms of Service are governed by and construed in accordance with the laws of the United States.</p>
                
                <h2>Changes to Terms</h2>
                <p>We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting.</p>
            `,
            seo: {
                title: "Terms of Service | PawLuxury",
                description: "PawLuxury's terms of service govern your use of our website and purchase of our products."
            }
        }
    ],

    // App Configuration
    apps: {
        "judge-me-reviews": {
            enabled: true,
            settings: {
                widgetTheme: "light",
                primaryColor: "#FF6B6B",
                font: "Lato",
                enablePhotoReviews: true,
                enableQandA: true,
                autoEmailRequests: true,
                emailDelay: 7
            }
        },
        "search-and-discovery": {
            enabled: true,
            settings: {
                enableSmartSearch: true,
                enableProductRecommendations: true,
                enableFilters: true,
                filterOptions: ["size", "color", "price", "product_type"],
                enableAnalytics: true
            }
        },
        "shopify-bundles": {
            enabled: true,
            settings: {
                enableProductBundles: true,
                bundleDiscount: 0.15,
                enableInventorySync: true,
                enableBundleAnalytics: true
            }
        },
        "marketplace-connect": {
            enabled: true,
            settings: {
                enableAmazon: false,
                enableEbay: false,
                enableEtsy: false,
                syncInventory: true,
                syncOrders: true
            }
        },
        "shopify-subscriptions": {
            enabled: true,
            settings: {
                enableSubscriptions: true,
                subscriptionDiscount: 0.10,
                billingCycles: ["monthly", "quarterly"],
                enableCustomerPortal: true,
                enableDunning: true
            }
        },
        "labeler-product-labels": {
            enabled: true,
            settings: {
                labels: [
                    {
                        name: "New Arrival",
                        condition: "created_less_than_30_days",
                        style: "badge",
                        color: "#4CAF50",
                        position: "top-left"
                    },
                    {
                        name: "Sale",
                        condition: "compare_at_price_greater_than_price",
                        style: "badge",
                        color: "#FF5722",
                        position: "top-right"
                    },
                    {
                        name: "Low Stock",
                        condition: "inventory_less_than_5",
                        style: "badge",
                        color: "#FF9800",
                        position: "bottom-left"
                    },
                    {
                        name: "Best Seller",
                        condition: "tag_contains_best-seller",
                        style: "badge",
                        color: "#2196F3",
                        position: "bottom-right"
                    }
                ]
            }
        }
    },

    // SEO Configuration
    seo: {
        homepage: {
            title: "PawLuxury - Premium Pet Accessories for Your Beloved Companions",
            description: "Shop our curated collection of luxury pet essentials including orthopedic dog beds, smart feeders, grooming tools, and travel accessories. Free shipping on orders $50+.",
            keywords: "pet accessories, luxury pet products, dog beds, pet feeders, pet grooming, pet travel, premium pet supplies"
        },
        global: {
            titleTemplate: "%title | PawLuxury",
            metafields: {
                brand: "PawLuxury",
                description: "Premium pet accessories for your beloved companions",
                keywords: "pet accessories, luxury pet products, dog supplies, cat supplies"
            }
        }
    },

    // Shipping Configuration
    shipping: {
        zones: [
            {
                name: "United States",
                countries: ["US"],
                rates: [
                    {
                        name: "Standard Shipping",
                        price: 5.99,
                        minWeight: 0,
                        maxWeight: 999,
                        deliveryTime: "5-7 business days"
                    },
                    {
                        name: "Express Shipping",
                        price: 14.99,
                        minWeight: 0,
                        maxWeight: 999,
                        deliveryTime: "2-3 business days"
                    }
                ]
            }
        ],
        freeShippingThreshold: 50.00
    },

    // Tax Configuration
    tax: {
        enabled: true,
        shippingTaxable: true,
        rates: [
            {
                country: "US",
                state: "*",
                rate: 0.08,
                name: "Sales Tax"
            }
        ]
    },

    // Payment Configuration
    payment: {
        providers: [
            "shopify_payments",
            "paypal",
            "apple_pay",
            "google_pay"
        ],
        currency: "USD",
        testMode: true
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShopifySetup;
}

// Global access
if (typeof window !== 'undefined') {
    window.ShopifySetup = ShopifySetup;
}
