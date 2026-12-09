/**
 * CLOTH — Common Utilities, State Store & Reusable UI Components
 *
 * All persistence is scoped to browser localStorage for frontend preview.
 * Methods are structured to allow straightforward replacement with Express.js REST API calls.
 */

(function () {
  const STORAGE_KEY = 'cloth_platform_state_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function normalizeAddressText(str) {
    return String(str || '').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function generateId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function slugify(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  function normalizeSubcategory(entry) {
    const subcategory = typeof entry === 'string' ? { title: entry } : entry || {};
    const title = String(subcategory.title || subcategory.name || '').trim();
    return {
      _id: subcategory._id || generateId('subcat'),
      title,
      slug: String(subcategory.slug || slugify(title)),
      img: String(subcategory.img || '').trim(),
    };
  }

  function normalizeCategorySubcategories(categories) {
    let changed = false;
    const normalized = categories.map((category) => ({
      ...category,
      subcategories: (category.subcategories || [])
        .map((subcategory) => {
          if (typeof subcategory === 'string' || !subcategory._id || !subcategory.title) {
            changed = true;
          }
          return normalizeSubcategory(subcategory);
        })
        .filter((subcategory) => subcategory.title),
    }));
    return { categories: normalized, changed };
  }

  function prepareSubcategories(entries) {
    const subcategories = [];
    (entries || []).forEach((entry) => {
      const subcategory = normalizeSubcategory(entry);
      if (!subcategory.title) return;
      if (subcategories.some((item) => item.title.toLowerCase() === subcategory.title.toLowerCase())) {
        return;
      }
      subcategories.push(subcategory);
    });
    return subcategories;
  }

  function getInitialState() {
    const seed = window.CLOTH_MOCK_DATA;
    return {
      products: clone(seed.products),
      categories: normalizeCategorySubcategories(clone(seed.categories)).categories,
      customers: clone(seed.customers),
      activeCustomerId: seed.activeCustomerId,
      orders: clone(seed.orders),
      testimonials: clone(seed.testimonials),
      contactMessages: clone(seed.contactMessages),
      websiteContent: clone(seed.websiteContent),
      storeConfig: clone(seed.storeConfig),
      cart: [
        { productId: 'prod_002', quantity: 1 },
        { productId: 'prod_005', quantity: 1 },
      ],
      newsletterSubscribers: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const init = getInitialState();
        saveState(init);
        return init;
      }
      const parsed = JSON.parse(raw);
      // Ensure required top-level keys exist if schema evolves
      const fallback = getInitialState();
      const state = { ...fallback, ...parsed };
      const normalized = normalizeCategorySubcategories(state.categories || []);
      state.categories = normalized.categories;
      if (normalized.changed) saveState(state);
      return state;
    } catch (e) {
      return getInitialState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('CLOTH: Unable to persist local state.', e);
    }
  }

  const ClothStore = {
    getConfig() {
      return window.CLOTH_MOCK_DATA.storeConfig;
    },

    getPermissions() {
      return window.CLOTH_MOCK_DATA.adminPermissions;
    },

    getOrderStatusConfig() {
      return window.CLOTH_MOCK_DATA.orderStatusConfig;
    },

    getWebsiteContent() {
      return loadState().websiteContent;
    },

    resetDemoData() {
      const init = getInitialState();
      saveState(init);
      return init;
    },

    // ---------------- Products ----------------
    getProducts({ includeDeleted = false } = {}) {
      const state = loadState();
      return includeDeleted
        ? state.products
        : state.products.filter((p) => !p.isDeleted);
    },

    getProductById(id, { includeDeleted = false } = {}) {
      const state = loadState();
      const product = state.products.find((p) => p._id === id);
      if (!product) return null;
      if (!includeDeleted && product.isDeleted) return null;
      return product;
    },

    getRelatedProducts(product, limit = 4) {
      if (!product) return [];
      const active = this.getProducts({ includeDeleted: false }).filter(
        (p) => p._id !== product._id
      );
      const sameCat = active.filter((p) => p.category === product.category);
      const others = active.filter((p) => p.category !== product.category);
      return [...sameCat, ...others].slice(0, limit);
    },

    createProduct(payload) {
      const perms = this.getPermissions();
      if (!perms.canCreateProduct) {
        return { ok: false, error: 'Creating products is not permitted.' };
      }

      const title = String(payload.title || '').trim();
      const description = String(payload.description || '').trim();
      const category = String(payload.category || '').trim();
      const subcategory = String(payload.subcategory || '').trim();
      const img = String(payload.img || '').trim() || 'assets/images/prod-overcoat.jpg';
      const price = Number(payload.price);
      const stock = Number(payload.stock);

      if (!title || !description || !category) {
        return { ok: false, error: 'Title, description, and category are required.' };
      }
      if (!Number.isFinite(price) || price < 0) {
        return { ok: false, error: 'Please enter a valid non-negative price.' };
      }
      if (!Number.isInteger(stock) || stock < 0) {
        return { ok: false, error: 'Stock must be a whole number of 0 or greater.' };
      }

      const state = loadState();
      const newProduct = {
        _id: generateId('prod'),
        title,
        description,
        price,
        category,
        subcategory,
        stock,
        img,
        isBestSeller: Boolean(payload.isBestSeller),
        isNewArrival: Boolean(payload.isNewArrival),
        isDeleted: false,
        createdAt: new Date().toISOString(),
      };

      state.products.unshift(newProduct);
      saveState(state);
      return { ok: true, product: newProduct };
    },

    updateProduct(productId, payload) {
      const perms = this.getPermissions();
      if (!perms.canEditProduct) {
        return { ok: false, error: 'Editing products is not permitted.' };
      }

      const state = loadState();
      const prod = state.products.find((p) => p._id === productId);
      if (!prod) {
        return { ok: false, error: 'Product not found.' };
      }

      const title = String(payload.title ?? prod.title).trim();
      const description = String(payload.description ?? prod.description).trim();
      const category = String(payload.category ?? prod.category).trim();
      const subcategory = String(payload.subcategory ?? prod.subcategory).trim();
      const img = String(payload.img ?? prod.img).trim() || prod.img;
      const price = Number(payload.price ?? prod.price);
      const stock = Number(payload.stock ?? prod.stock);

      if (!title || !description || !category) {
        return { ok: false, error: 'Title, description, and category are required.' };
      }
      if (!Number.isFinite(price) || price < 0) {
        return { ok: false, error: 'Please enter a valid non-negative price.' };
      }
      if (!Number.isInteger(stock) || stock < 0) {
        return { ok: false, error: 'Stock must be a whole number of 0 or greater.' };
      }

      prod.title = title;
      prod.description = description;
      prod.category = category;
      prod.subcategory = subcategory;
      prod.img = img;
      prod.price = price;
      prod.stock = stock;
      if ('isBestSeller' in payload) prod.isBestSeller = Boolean(payload.isBestSeller);
      if ('isNewArrival' in payload) prod.isNewArrival = Boolean(payload.isNewArrival);

      saveState(state);
      return { ok: true, product: prod };
    },

    toggleProductFlag(productId, flagName) {
      const perms = this.getPermissions();
      if (!perms.canEditProduct) {
        return { ok: false, error: 'Updating product flags is not permitted.' };
      }
      if (!['isBestSeller', 'isNewArrival'].includes(flagName)) {
        return { ok: false, error: 'Unsupported product flag.' };
      }

      const state = loadState();
      const prod = state.products.find((p) => p._id === productId);
      if (!prod) return { ok: false, error: 'Product not found.' };

      prod[flagName] = !prod[flagName];
      saveState(state);
      return { ok: true, product: prod };
    },

    archiveProduct(productId) {
      const perms = this.getPermissions();
      if (!perms.canArchiveProduct) {
        return { ok: false, error: 'Archiving products is not permitted.' };
      }

      const state = loadState();
      const prod = state.products.find((p) => p._id === productId);
      if (!prod) return { ok: false, error: 'Product not found.' };

      prod.isDeleted = true;
      saveState(state);
      return { ok: true, product: prod };
    },

    restoreProduct(productId) {
      const perms = this.getPermissions();
      if (!perms.canArchiveProduct) {
        return { ok: false, error: 'Restoring products is not permitted.' };
      }

      const state = loadState();
      const prod = state.products.find((p) => p._id === productId);
      if (!prod) return { ok: false, error: 'Product not found.' };

      prod.isDeleted = false;
      saveState(state);
      return { ok: true, product: prod };
    },

    // ---------------- Categories ----------------
    getCategories() {
      return loadState().categories;
    },

    getCategoryStats() {
      const categories = this.getCategories();
      const products = this.getProducts({ includeDeleted: false });
      return categories.map((cat) => {
        const items = products.filter((p) => p.category === cat.name);
        const totalStock = items.reduce((sum, p) => sum + (p.stock || 0), 0);
        return {
          ...cat,
          productCount: items.length,
          totalStock,
        };
      });
    },

    createCategory({ name, description, img, subcategories = [] }) {
      const perms = this.getPermissions();
      if (!perms.canManageCategories) {
        return { ok: false, error: 'Category management is not permitted.' };
      }

      const cleanName = String(name || '').trim();
      const cleanDesc = String(description || '').trim();
      const cleanImg = String(img || '').trim() || 'assets/images/prod-overcoat.jpg';
      if (!cleanName) {
        return { ok: false, error: 'Category name is required.' };
      }

      const state = loadState();
      const exists = state.categories.some(
        (c) => c.name.toLowerCase() === cleanName.toLowerCase()
      );
      if (exists) {
        return { ok: false, error: `Category "${cleanName}" already exists.` };
      }

      const slug = cleanName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const newCat = {
        _id: generateId('cat'),
        name: cleanName,
        slug: slug || generateId('slug'),
        img: cleanImg,
        description: cleanDesc || `${cleanName} capsule pieces.`,
        subcategories: prepareSubcategories(subcategories),
      };

      state.categories.push(newCat);
      saveState(state);
      return { ok: true, category: newCat };
    },

    updateCategory(categoryId, { name, description, img, subcategories }) {
      const perms = this.getPermissions();
      if (!perms.canManageCategories) {
        return { ok: false, error: 'Category management is not permitted.' };
      }

      const state = loadState();
      const cat = state.categories.find((c) => c._id === categoryId);
      if (!cat) return { ok: false, error: 'Category not found.' };

      const cleanName = String(name ?? cat.name).trim();
      if (!cleanName) {
        return { ok: false, error: 'Category name is required.' };
      }

      const conflict = state.categories.some(
        (c) => c._id !== categoryId && c.name.toLowerCase() === cleanName.toLowerCase()
      );
      if (conflict) {
        return { ok: false, error: `Another category is already named "${cleanName}".` };
      }

      const oldName = cat.name;
      const oldSubs = prepareSubcategories(cat.subcategories);
      const nextSubs = Array.isArray(subcategories)
        ? prepareSubcategories(subcategories)
        : oldSubs;

      cat.name = cleanName;
      cat.slug =
        cleanName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '') || cat.slug;
      cat.description = String(description ?? cat.description).trim();
      cat.img = String(img ?? cat.img).trim() || cat.img;
      cat.subcategories = nextSubs;

      // Cascade category rename & clear any removed subcategories on products
      state.products.forEach((p) => {
        if (p.category === oldName) {
          p.category = cleanName;
          if (p.subcategory) {
            const previousSub = oldSubs.find((subcategory) => subcategory.title === p.subcategory);
            const updatedSub =
              (previousSub && nextSubs.find((subcategory) => subcategory._id === previousSub._id)) ||
              nextSubs.find((subcategory) => subcategory.title === p.subcategory);
            p.subcategory = updatedSub ? updatedSub.title : '';
          }
        }
      });

      saveState(state);
      return { ok: true, category: cat };
    },

    // Removing a main category clears all its nested subcategories
    deleteCategory(categoryId) {
      const perms = this.getPermissions();
      if (!perms.canManageCategories) {
        return { ok: false, error: 'Category management is not permitted.' };
      }

      const state = loadState();
      const cat = state.categories.find((c) => c._id === categoryId);
      if (!cat) return { ok: false, error: 'Category not found.' };

      const clearedSubsCount = (cat.subcategories || []).length;
      const removedName = cat.name;

      // Clear nested subcategories before removing main category
      cat.subcategories = [];
      state.categories = state.categories.filter((c) => c._id !== categoryId);

      // Clear category & subcategory references on affected products
      let affectedProducts = 0;
      state.products.forEach((p) => {
        if (p.category === removedName) {
          p.category = 'Uncategorized';
          p.subcategory = '';
          affectedProducts += 1;
        }
      });

      saveState(state);
      return { ok: true, clearedSubsCount, affectedProducts, removedName };
    },

    addSubcategory(categoryId, payload) {
      const perms = this.getPermissions();
      if (!perms.canManageCategories) {
        return { ok: false, error: 'Category management is not permitted.' };
      }

      const subcategory = normalizeSubcategory(payload);
      if (!subcategory.title) {
        return { ok: false, error: 'Subcategory name cannot be empty.' };
      }

      const state = loadState();
      const cat = state.categories.find((c) => c._id === categoryId);
      if (!cat) return { ok: false, error: 'Parent category not found.' };

      cat.subcategories = cat.subcategories || [];
      if (cat.subcategories.some((item) => item.title.toLowerCase() === subcategory.title.toLowerCase())) {
        return { ok: false, error: `Subcategory "${subcategory.title}" already exists in ${cat.name}.` };
      }

      if (cat.subcategories.some((item) => item.slug === subcategory.slug)) {
        return { ok: false, error: `Subcategory slug "${subcategory.slug}" already exists in ${cat.name}.` };
      }

      cat.subcategories.push(subcategory);
      saveState(state);
      return { ok: true, category: cat };
    },

    updateSubcategory(categoryId, subcategoryId, payload) {
      const perms = this.getPermissions();
      if (!perms.canManageCategories) {
        return { ok: false, error: 'Category management is not permitted.' };
      }

      const updatedSubcategory = normalizeSubcategory(payload);
      if (!updatedSubcategory.title) {
        return { ok: false, error: 'Subcategory title cannot be empty.' };
      }

      const state = loadState();
      const cat = state.categories.find((c) => c._id === categoryId);
      if (!cat) return { ok: false, error: 'Parent category not found.' };

      const idx = (cat.subcategories || []).findIndex((subcategory) => subcategory._id === subcategoryId);
      if (idx === -1) return { ok: false, error: 'Subcategory not found.' };

      const duplicateTitle = cat.subcategories.some(
        (subcategory, i) =>
          i !== idx && subcategory.title.toLowerCase() === updatedSubcategory.title.toLowerCase()
      );
      if (duplicateTitle) {
        return { ok: false, error: `Subcategory "${updatedSubcategory.title}" already exists in ${cat.name}.` };
      }

      const duplicateSlug = cat.subcategories.some(
        (subcategory, i) => i !== idx && subcategory.slug === updatedSubcategory.slug
      );
      if (duplicateSlug) {
        return { ok: false, error: `Subcategory slug "${updatedSubcategory.slug}" already exists in ${cat.name}.` };
      }

      const oldTitle = cat.subcategories[idx].title;
      updatedSubcategory._id = subcategoryId;
      cat.subcategories[idx] = updatedSubcategory;
      state.products.forEach((p) => {
        if (p.category === cat.name && p.subcategory === oldTitle) {
          p.subcategory = updatedSubcategory.title;
        }
      });

      saveState(state);
      return { ok: true, category: cat };
    },

    removeSubcategory(categoryId, subcategoryId) {
      const perms = this.getPermissions();
      if (!perms.canManageCategories) {
        return { ok: false, error: 'Category management is not permitted.' };
      }

      const state = loadState();
      const cat = state.categories.find((c) => c._id === categoryId);
      if (!cat) return { ok: false, error: 'Parent category not found.' };

      const subcategory = (cat.subcategories || []).find(
        (item) => item._id === subcategoryId || item.title === subcategoryId || item.slug === subcategoryId
      );
      if (!subcategory) return { ok: false, error: 'Subcategory not found.' };

      cat.subcategories = cat.subcategories.filter((item) => item._id !== subcategory._id);
      state.products.forEach((p) => {
        if (p.category === cat.name && p.subcategory === subcategory.title) {
          p.subcategory = '';
        }
      });

      saveState(state);
      return { ok: true, category: cat };
    },

    // ---------------- Cart ----------------
    getCart() {
      const state = loadState();
      const validItems = [];
      state.cart.forEach((item) => {
        const product = state.products.find(
          (p) => p._id === item.productId && !p.isDeleted
        );
        if (product && product.stock > 0) {
          validItems.push({
            product,
            quantity: Math.min(Math.max(1, item.quantity), product.stock),
          });
        }
      });
      return validItems;
    },

    getCartCount() {
      return this.getCart().reduce((sum, item) => sum + item.quantity, 0);
    },

    addToCart(productId, quantity = 1) {
      const state = loadState();
      const product = state.products.find(
        (p) => p._id === productId && !p.isDeleted
      );
      if (!product) {
        return { ok: false, error: 'Product is no longer available.' };
      }
      if (product.stock <= 0) {
        return { ok: false, error: 'This item is currently out of stock.' };
      }

      const existing = state.cart.find((c) => c.productId === productId);
      const desiredQty = (existing ? existing.quantity : 0) + Math.max(1, Number(quantity) || 1);

      if (desiredQty > product.stock) {
        if (existing) {
          existing.quantity = product.stock;
        } else {
          state.cart.push({ productId, quantity: product.stock });
        }
        saveState(state);
        return {
          ok: true,
          capped: true,
          message: `Maximum available stock (${product.stock}) added to bag.`,
        };
      }

      if (existing) {
        existing.quantity = desiredQty;
      } else {
        state.cart.push({ productId, quantity: desiredQty });
      }
      saveState(state);
      return { ok: true, message: `${product.title} added to bag.` };
    },

    updateCartQuantity(productId, quantity) {
      const state = loadState();
      const product = state.products.find(
        (p) => p._id === productId && !p.isDeleted
      );
      if (!product) return { ok: false, error: 'Product not found.' };

      const idx = state.cart.findIndex((c) => c.productId === productId);
      if (idx === -1) return { ok: false, error: 'Item not in bag.' };

      const nextQty = Number(quantity);
      if (nextQty <= 0) {
        state.cart.splice(idx, 1);
      } else {
        state.cart[idx].quantity = Math.min(nextQty, product.stock);
      }
      saveState(state);
      return { ok: true };
    },

    removeFromCart(productId) {
      const state = loadState();
      state.cart = state.cart.filter((c) => c.productId !== productId);
      saveState(state);
      return { ok: true };
    },

    clearCart() {
      const state = loadState();
      state.cart = [];
      saveState(state);
    },

    getCartSummary() {
      const items = this.getCart();
      const cfg = this.getConfig();
      const subtotal = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const shippingFee =
        subtotal === 0 || subtotal >= cfg.shippingThresholdFree
          ? 0
          : cfg.standardShippingFee;
      return {
        items,
        itemCount: items.reduce((s, i) => s + i.quantity, 0),
        subtotal,
        shippingFee,
        freeShippingThreshold: cfg.shippingThresholdFree,
        total: subtotal + shippingFee,
      };
    },

    // ---------------- Customers & Demo Auth ----------------
    getCustomers() {
      return loadState().customers;
    },

    getCustomerById(id) {
      return loadState().customers.find((c) => c._id === id) || null;
    },

    getActiveCustomer() {
      const state = loadState();
      if (!state.activeCustomerId) return null;
      return state.customers.find((c) => c._id === state.activeCustomerId) || null;
    },

    loginDemo(email) {
      const state = loadState();
      const normalized = String(email || '').trim().toLowerCase();
      const found = state.customers.find(
        (c) => c.email.toLowerCase() === normalized
      );
      if (!found) {
        return {
          ok: false,
          error: 'No demo account matched that email. Try nadia.mansouri@example.com or create an account.',
        };
      }
      state.activeCustomerId = found._id;
      saveState(state);
      return { ok: true, customer: found };
    },

    // Signup fields MUST be ONLY: Name, Email, Password (no phone or address)
    registerDemo({ name, email, password }) {
      const cleanName = String(name || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanPass = String(password || '');

      if (!cleanName || !cleanEmail || cleanPass.length < 6) {
        return {
          ok: false,
          error: 'Please provide your name, a valid email, and a password of at least 6 characters.',
        };
      }

      const state = loadState();
      const exists = state.customers.some(
        (c) => c.email.toLowerCase() === cleanEmail
      );
      if (exists) {
        return {
          ok: false,
          error: 'An account with this email already exists in the demo directory.',
        };
      }

      const newCustomer = {
        _id: generateId('cust'),
        name: cleanName,
        email: cleanEmail,
        phone: '',
        registeredAt: new Date().toISOString(),
        addresses: [],
      };
      state.customers.push(newCustomer);
      state.activeCustomerId = newCustomer._id;
      saveState(state);
      return { ok: true, customer: newCustomer };
    },

    logoutDemo() {
      const state = loadState();
      state.activeCustomerId = null;
      saveState(state);
    },

    updateCustomerProfile(customerId, { name, email, phone }) {
      const state = loadState();
      const cust = state.customers.find((c) => c._id === customerId);
      if (!cust) return { ok: false, error: 'Customer record not found.' };

      const cleanName = String(name || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanPhone = String(phone || '').trim();

      if (!cleanName || !cleanEmail) {
        return { ok: false, error: 'Name and email are required.' };
      }

      const emailConflict = state.customers.some(
        (c) => c._id !== customerId && c.email.toLowerCase() === cleanEmail
      );
      if (emailConflict) {
        return { ok: false, error: 'Another account already uses this email.' };
      }

      cust.name = cleanName;
      cust.email = cleanEmail;
      cust.phone = cleanPhone;
      saveState(state);
      return { ok: true, customer: cust };
    },

    // ---------------- Address Business Logic ----------------
    getAddresses(customerId) {
      const cust = this.getCustomerById(customerId);
      return cust ? cust.addresses || [] : [];
    },

    resolveAddressPhone(address, customer) {
      const addrPhone = address && address.phone ? String(address.phone).trim() : '';
      if (addrPhone) return addrPhone;
      return customer && customer.phone ? String(customer.phone).trim() : '';
    },

    addAddress(customerId, { label, fullAddress, phone, isDefault }) {
      const state = loadState();
      const cust = state.customers.find((c) => c._id === customerId);
      if (!cust) return { ok: false, error: 'Customer not found.' };

      const cleanLabel = String(label || '').trim();
      const cleanFull = String(fullAddress || '').trim().replace(/\s+/g, ' ');
      const cleanPhone = String(phone || '').trim();

      if (!cleanLabel || !cleanFull) {
        return { ok: false, error: 'Address label and full address are required.' };
      }

      cust.addresses = cust.addresses || [];

      // Prevent duplicate full addresses for the same user
      const duplicate = cust.addresses.some(
        (a) => normalizeAddressText(a.fullAddress) === normalizeAddressText(cleanFull)
      );
      if (duplicate) {
        return { ok: false, error: 'This full address is already saved to your account.' };
      }

      // First address becomes default initially; only one address can be default
      const shouldBeDefault = cust.addresses.length === 0 ? true : Boolean(isDefault);
      if (shouldBeDefault) {
        cust.addresses.forEach((a) => {
          a.isDefault = false;
        });
      }

      const newAddress = {
        _id: generateId('addr'),
        label: cleanLabel,
        fullAddress: cleanFull,
        phone: cleanPhone,
        isDefault: shouldBeDefault,
      };
      cust.addresses.push(newAddress);
      saveState(state);
      return { ok: true, address: newAddress, addresses: cust.addresses };
    },

    updateAddress(customerId, addrId, { label, fullAddress, phone, isDefault }) {
      const state = loadState();
      const cust = state.customers.find((c) => c._id === customerId);
      if (!cust) return { ok: false, error: 'Customer not found.' };

      const addr = (cust.addresses || []).find((a) => a._id === addrId);
      if (!addr) return { ok: false, error: 'Address not found.' };

      const cleanLabel = String(label || '').trim();
      const cleanFull = String(fullAddress || '').trim().replace(/\s+/g, ' ');
      const cleanPhone = String(phone || '').trim();

      if (!cleanLabel || !cleanFull) {
        return { ok: false, error: 'Address label and full address are required.' };
      }

      // Prevent duplicate full addresses for the same user
      const duplicate = cust.addresses.some(
        (a) =>
          a._id !== addrId &&
          normalizeAddressText(a.fullAddress) === normalizeAddressText(cleanFull)
      );
      if (duplicate) {
        return { ok: false, error: 'Another saved entry already uses this full address.' };
      }

      addr.label = cleanLabel;
      addr.fullAddress = cleanFull;
      addr.phone = cleanPhone;

      if (isDefault) {
        cust.addresses.forEach((a) => {
          a.isDefault = a._id === addrId;
        });
      } else if (addr.isDefault && cust.addresses.length === 1) {
        addr.isDefault = true;
      }

      saveState(state);
      return { ok: true, address: addr, addresses: cust.addresses };
    },

    deleteAddress(customerId, addrId) {
      const state = loadState();
      const cust = state.customers.find((c) => c._id === customerId);
      if (!cust) return { ok: false, error: 'Customer not found.' };

      const target = (cust.addresses || []).find((a) => a._id === addrId);
      if (!target) return { ok: false, error: 'Address not found.' };

      const wasDefault = target.isDefault;
      cust.addresses = cust.addresses.filter((a) => a._id !== addrId);

      // Ensure one default remains if addresses exist
      if (wasDefault && cust.addresses.length > 0) {
        cust.addresses[0].isDefault = true;
      }

      saveState(state);
      return { ok: true, addresses: cust.addresses };
    },

    setDefaultAddress(customerId, addrId) {
      const state = loadState();
      const cust = state.customers.find((c) => c._id === customerId);
      if (!cust) return { ok: false, error: 'Customer not found.' };

      const exists = (cust.addresses || []).some((a) => a._id === addrId);
      if (!exists) return { ok: false, error: 'Address not found.' };

      cust.addresses.forEach((a) => {
        a.isDefault = a._id === addrId;
      });
      saveState(state);
      return { ok: true, addresses: cust.addresses };
    },

    // ---------------- Orders ----------------
    getOrders({ customerId = null } = {}) {
      const state = loadState();
      const list = customerId
        ? state.orders.filter((o) => o.customerId === customerId)
        : state.orders;
      return [...list].sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    getOrderById(orderId) {
      return loadState().orders.find((o) => o._id === orderId) || null;
    },

    placeOrder({ customerName, customerEmail, phone, address, paymentMethod }) {
      const summary = this.getCartSummary();
      if (!summary.items.length) {
        return { ok: false, error: 'Your shopping bag is empty.' };
      }

      const cleanName = String(customerName || '').trim();
      const cleanEmail = String(customerEmail || '').trim();
      const cleanPhone = String(phone || '').trim();

      if (!cleanName || !cleanEmail) {
        return { ok: false, error: 'Customer name and email are required.' };
      }
      if (!address || !address.fullAddress) {
        return { ok: false, error: 'Please select or add a shipping address.' };
      }

      // If address phone number is missing, use user's main phone number
      const effectivePhone =
        (address.phone && String(address.phone).trim()) || cleanPhone;
      if (!effectivePhone) {
        return { ok: false, error: 'A contact phone number is required for delivery.' };
      }

      const state = loadState();
      const activeCust = state.activeCustomerId
        ? state.customers.find((c) => c._id === state.activeCustomerId)
        : null;

      // Update main phone if signed-in customer didn't have one yet
      if (activeCust && !activeCust.phone && cleanPhone) {
        activeCust.phone = cleanPhone;
      }

      // Decrement local session stock
      summary.items.forEach((item) => {
        const prod = state.products.find((p) => p._id === item.product._id);
        if (prod) {
          prod.stock = Math.max(0, prod.stock - item.quantity);
        }
      });

      const orderNumber = 1049 + state.orders.length;
      const newOrder = {
        _id: `CL-2026-${orderNumber}`,
        customerId: activeCust ? activeCust._id : 'guest',
        customerName: cleanName,
        customerEmail: cleanEmail,
        customerPhone: cleanPhone || effectivePhone,
        date: new Date().toISOString(),
        status: 'new',
        paymentMethod: paymentMethod || 'Cash on Delivery',
        shippingAddress: {
          label: address.label || 'Delivery Address',
          fullAddress: address.fullAddress,
          phone: effectivePhone,
        },
        items: summary.items.map((item) => ({
          productId: item.product._id,
          title: item.product.title,
          price: item.product.price,
          quantity: item.quantity,
          img: item.product.img,
        })),
        subtotal: summary.subtotal,
        shippingFee: summary.shippingFee,
        total: summary.total,
      };

      state.orders.unshift(newOrder);
      state.cart = [];
      saveState(state);
      return { ok: true, order: newOrder };
    },

    // ---------------- Testimonials ----------------
    getTestimonials({ status = null } = {}) {
      const state = loadState();
      const list = status
        ? state.testimonials.filter((t) => t.status === status)
        : state.testimonials;
      return [...list].sort(
        (a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)
      );
    },

    updateTestimonialStatus(id, status) {
      if (!['pending', 'approved', 'rejected'].includes(status)) {
        return { ok: false, error: 'Invalid status.' };
      }
      const state = loadState();
      const item = state.testimonials.find((t) => t._id === id);
      if (!item) return { ok: false, error: 'Testimonial not found.' };
      item.status = status;
      saveState(state);
      return { ok: true, testimonial: item };
    },

    // ---------------- Contact Messages ----------------
    getContactMessages({ filter = 'all' } = {}) {
      const state = loadState();
      let list = state.contactMessages;
      if (filter === 'unread') list = list.filter((m) => !m.isRead);
      if (filter === 'read') list = list.filter((m) => m.isRead);
      return [...list].sort(
        (a, b) => new Date(b.submittedAt) - new Date(a.submittedAt)
      );
    },

    addContactMessage({ senderName, email, subject, message }) {
      const cleanName = String(senderName || '').trim();
      const cleanEmail = String(email || '').trim();
      const cleanSubject = String(subject || '').trim();
      const cleanMsg = String(message || '').trim();

      if (!cleanName || !cleanEmail || !cleanSubject || !cleanMsg) {
        return { ok: false, error: 'Please complete all required fields.' };
      }

      const state = loadState();
      const newMessage = {
        _id: generateId('msg'),
        senderName: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMsg,
        submittedAt: new Date().toISOString(),
        isRead: false,
      };
      state.contactMessages.unshift(newMessage);
      saveState(state);
      return { ok: true, contactMessage: newMessage };
    },

    toggleMessageRead(id, isRead = true) {
      const state = loadState();
      const msg = state.contactMessages.find((m) => m._id === id);
      if (!msg) return { ok: false, error: 'Message not found.' };
      msg.isRead = Boolean(isRead);
      saveState(state);
      return { ok: true, contactMessage: msg };
    },

    // ---------------- Newsletter ----------------
    subscribeNewsletter(email) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail || !cleanEmail.includes('@')) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      const state = loadState();
      if (!state.newsletterSubscribers.includes(cleanEmail)) {
        state.newsletterSubscribers.push(cleanEmail);
        saveState(state);
      }
      return { ok: true, message: 'Subscribed to CLOTH seasonal dispatches (demo session).' };
    },

    // ---------------- Admin Dashboard Metrics ----------------
    getStoreMetrics() {
      const orders = this.getOrders();
      const customers = this.getCustomers();
      const activeProducts = this.getProducts({ includeDeleted: false });
      const testimonials = this.getTestimonials();
      const messages = this.getContactMessages();

      const newOrdersCount = orders.filter((o) => o.status === 'new').length;
      const pendingTestimonialsCount = testimonials.filter(
        (t) => t.status === 'pending'
      ).length;
      const unreadMessagesCount = messages.filter((m) => !m.isRead).length;
      const totalRevenue = orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + (o.total || 0), 0);

      return {
        newOrdersCount,
        pendingTestimonialsCount,
        unreadMessagesCount,
        totalOrders: orders.length,
        totalCustomers: customers.length,
        totalProducts: activeProducts.length,
        totalRevenue,
      };
    },
  };

  // ---------------- Reusable UI Helpers ----------------
  const ClothUI = {
    escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    formatCurrency(amount) {
      const cfg = ClothStore.getConfig();
      const num = Number(amount) || 0;
      return `${cfg.currencySymbol}${num.toLocaleString(cfg.locale, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })}`;
    },

    formatDate(isoString, includeTime = false) {
      if (!isoString) return '—';
      const date = new Date(isoString);
      if (Number.isNaN(date.getTime())) return String(isoString);
      const opts = { year: 'numeric', month: 'short', day: 'numeric' };
      if (includeTime) {
        opts.hour = '2-digit';
        opts.minute = '2-digit';
      }
      return date.toLocaleDateString('en-US', opts);
    },

    resolvePath(path, basePrefix = '../') {
      if (!path) return '';
      if (/^(https?:|data:|\/)/i.test(path)) return path;
      return `${basePrefix}${path}`;
    },

    getStockMeta(product) {
      if (product.isDeleted) {
        return {
          label: 'Archived',
          shortLabel: 'Archived',
          inStock: false,
          badgeClass: 'bg-zinc-100 text-zinc-500 border-zinc-200',
          dotClass: 'bg-zinc-400',
        };
      }
      if (product.stock <= 0) {
        return {
          label: 'Out of Stock',
          shortLabel: 'Sold Out',
          inStock: false,
          badgeClass: 'bg-rose-50 text-rose-900 border-rose-200',
          dotClass: 'bg-rose-700',
        };
      }
      if (product.stock <= 5) {
        return {
          label: `Low Stock (${product.stock} left)`,
          shortLabel: `${product.stock} left`,
          inStock: true,
          badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
          dotClass: 'bg-amber-600',
        };
      }
      return {
        label: 'In Stock',
        shortLabel: 'In Stock',
        inStock: true,
        badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-200',
        dotClass: 'bg-emerald-700',
      };
    },

    renderOrderStatusBadge(statusKey) {
      const cfg = ClothStore.getOrderStatusConfig();
      const meta = cfg.labels[statusKey] || {
        label: statusKey || 'Unspecified',
        badgeClass: 'bg-zinc-100 text-zinc-700 border-zinc-300',
      };
      return `<span class="inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium tracking-wider uppercase border ${meta.badgeClass}">${this.escapeHtml(
        meta.label
      )}</span>`;
    },

    refreshIcons(root = document) {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons({ root });
      }
    },

    showToast(message, variant = 'default') {
      let container = document.getElementById('cloth-toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'cloth-toast-container';
        container.className =
          'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0';
        document.body.appendChild(container);
      }

      const toast = document.createElement('div');
      const tone =
        variant === 'error'
          ? 'bg-rose-950 text-white border-rose-900'
          : 'bg-zinc-950 text-white border-zinc-800';
      toast.className = `pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 text-xs tracking-wide border shadow-lg transition-all duration-200 translate-y-2 opacity-0 ${tone}`;
      toast.innerHTML = `
        <span>${this.escapeHtml(message)}</span>
        <button type="button" aria-label="Dismiss notification" class="text-zinc-400 hover:text-white transition-colors">
          <i data-lucide="x" class="w-3.5 h-3.5"></i>
        </button>
      `;

      container.appendChild(toast);
      this.refreshIcons(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
      });

      const dismiss = () => {
        toast.classList.add('translate-y-2', 'opacity-0');
        setTimeout(() => toast.remove(), 220);
      };

      toast.querySelector('button').addEventListener('click', dismiss);
      setTimeout(dismiss, 3600);
    },

    openModal({ title = '', subtitle = '', bodyHtml = '', footerHtml = '', maxWidth = 'max-w-xl' }) {
      this.closeModal();

      const wrapper = document.createElement('div');
      wrapper.id = 'cloth-modal-root';
      wrapper.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[1px]';
      wrapper.setAttribute('role', 'dialog');
      wrapper.setAttribute('aria-modal', 'true');

      wrapper.innerHTML = `
        <div class="bg-white border border-zinc-200 w-full ${maxWidth} max-h-[90vh] flex flex-col shadow-2xl">
          <div class="flex items-start justify-between gap-4 px-6 py-5 border-b border-zinc-200">
            <div>
              <h3 class="text-base font-medium tracking-tight text-zinc-950">${this.escapeHtml(title)}</h3>
              ${subtitle ? `<p class="text-xs text-zinc-500 mt-1">${this.escapeHtml(subtitle)}</p>` : ''}
            </div>
            <button type="button" data-cloth-modal-close aria-label="Close modal" class="p-1 text-zinc-400 hover:text-zinc-950 transition-colors">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="px-6 py-5 overflow-y-auto text-sm text-zinc-700" data-cloth-modal-body>
            ${bodyHtml}
          </div>
          ${
            footerHtml
              ? `<div class="px-6 py-4 border-t border-zinc-200 bg-zinc-50 flex items-center justify-end gap-3" data-cloth-modal-footer>${footerHtml}</div>`
              : ''
          }
        </div>
      `;

      document.body.appendChild(wrapper);
      document.body.style.overflow = 'hidden';
      this.refreshIcons(wrapper);

      wrapper.addEventListener('click', (e) => {
        if (e.target === wrapper || e.target.closest('[data-cloth-modal-close]')) {
          this.closeModal();
        }
      });

      const onEsc = (e) => {
        if (e.key === 'Escape') {
          this.closeModal();
          document.removeEventListener('keydown', onEsc);
        }
      };
      document.addEventListener('keydown', onEsc);
      return wrapper;
    },

    closeModal() {
      const existing = document.getElementById('cloth-modal-root');
      if (existing) {
        existing.remove();
        document.body.style.overflow = '';
      }
    },

    openConfirmDialog({
      title = 'Confirm Action',
      message = 'Are you sure you want to proceed?',
      confirmText = 'Confirm',
      cancelText = 'Cancel',
      danger = false,
      onConfirm,
    }) {
      const confirmCls = danger
        ? 'px-4 py-2 text-xs font-medium uppercase tracking-wider bg-rose-900 text-white hover:bg-rose-800 transition-colors'
        : 'cloth-btn-primary !py-2 !px-4 !text-xs';

      const modal = this.openModal({
        title,
        maxWidth: 'max-w-md',
        bodyHtml: `<p class="text-sm text-zinc-600 leading-relaxed">${this.escapeHtml(message)}</p>`,
        footerHtml: `
          <button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">${this.escapeHtml(cancelText)}</button>
          <button type="button" data-cloth-confirm-btn class="${confirmCls}">${this.escapeHtml(confirmText)}</button>
        `,
      });

      modal.querySelector('[data-cloth-confirm-btn]').addEventListener('click', () => {
        this.closeModal();
        if (typeof onConfirm === 'function') onConfirm();
      });
    },

    renderPagination(container, { currentPage, totalPages, onPageChange }) {
      if (!container) return;
      if (totalPages <= 1) {
        container.innerHTML = '';
        return;
      }

      const buttons = [];
      buttons.push(`
        <button type="button" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}
          class="px-3 py-1.5 text-xs border border-zinc-200 text-zinc-700 hover:border-zinc-900 disabled:opacity-35 disabled:pointer-events-none transition-colors">
          Previous
        </button>
      `);

      for (let i = 1; i <= totalPages; i += 1) {
        const active =
          i === currentPage
            ? 'bg-zinc-950 text-white border-zinc-950'
            : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-900';
        buttons.push(`
          <button type="button" data-page="${i}" class="w-8 h-8 text-xs border ${active} transition-colors">
            ${i}
          </button>
        `);
      }

      buttons.push(`
        <button type="button" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}
          class="px-3 py-1.5 text-xs border border-zinc-200 text-zinc-700 hover:border-zinc-900 disabled:opacity-35 disabled:pointer-events-none transition-colors">
          Next
        </button>
      `);

      container.innerHTML = `<div class="flex items-center justify-center gap-1.5">${buttons.join('')}</div>`;
      container.querySelectorAll('[data-page]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = Number(btn.getAttribute('data-page'));
          if (next >= 1 && next <= totalPages && next !== currentPage) {
            onPageChange(next);
          }
        });
      });
    },
  };

  window.ClothStore = ClothStore;
  window.ClothUI = ClothUI;
})();
