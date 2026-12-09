/**
 * CLOTH — Customer Storefront Controller
 * Handles shared navigation, search overlay, product cards, and page-level interactions.
 */

(function () {
  const Store = window.ClothStore;
  const UI = window.ClothUI;

  function getDepthConfig() {
    const isPolicy = document.body.dataset.depth === 'policy';
    return {
      assetBase: isPolicy ? '../../' : '../',
      storeBase: isPolicy ? '../' : './',
      adminBase: isPolicy ? '../../admin/' : '../admin/',
    };
  }

  function renderHeader(activeNav) {
    const mount = document.getElementById('cloth-header');
    if (!mount) return;

    const { assetBase, storeBase } = getDepthConfig();
    const cfg = Store.getConfig();
    const categories = Store.getCategories();
    const cartCount = Store.getCartCount();
    const customer = Store.getActiveCustomer();

    const navLinks = [
      { id: 'home', label: 'Home', href: `${storeBase}index.html` },
      { id: 'shop', label: 'Shop', href: `${storeBase}shop.html` },
      { id: 'new', label: 'New Arrivals', href: `${storeBase}shop.html?flag=new` },
      { id: 'bestsellers', label: 'Best Sellers', href: `${storeBase}shop.html?flag=bestseller` },
      { id: 'about', label: 'About', href: `${storeBase}about.html` },
      { id: 'contact', label: 'Contact', href: `${storeBase}contact.html` },
    ];

    const categoriesDropdownHtml = `
      <div class="relative group" id="nav-categories-wrapper">
        <button type="button" id="nav-categories-btn" aria-expanded="false"
          class="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-zinc-500 hover:text-zinc-950 transition-colors py-2">
          <span>Categories</span>
          <i data-lucide="chevron-down" class="w-3.5 h-3.5"></i>
        </button>
        <div id="nav-categories-menu"
          class="hidden group-hover:block absolute left-1/2 -translate-x-1/2 top-full pt-1 w-[560px] max-w-[90vw] z-50">
          <div class="bg-white border border-zinc-200 shadow-xl p-6 grid grid-cols-2 gap-6">
            ${
              !categories.length
                ? `<p class="col-span-2 text-xs text-zinc-500">No categories configured.</p>`
                : categories
                    .map(
                      (cat) => `
                  <div>
                    <a href="${storeBase}shop.html?category=${encodeURIComponent(cat.slug)}"
                      class="text-xs font-medium uppercase tracking-[0.14em] text-zinc-950 hover:underline underline-offset-4 block pb-2 border-b border-zinc-100">
                      ${UI.escapeHtml(cat.name)}
                    </a>
                    <ul class="mt-2.5 space-y-1.5">
                      ${
                        !(cat.subcategories || []).length
                          ? `<li class="text-[11px] text-zinc-400">All ${UI.escapeHtml(cat.name)}</li>`
                          : cat.subcategories
                              .map(
                                (subcategory) => `
                            <li>
                                  <a href="${storeBase}shop.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(subcategory.slug)}"
                                    class="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-950 transition-colors py-0.5">
                                    ${
                                      subcategory.img
                                        ? `<img src="${UI.resolvePath(subcategory.img, assetBase)}" alt="" class="w-6 h-6 object-cover" />`
                                        : ''
                                    }
                                    ${UI.escapeHtml(subcategory.title)}
                              </a>
                            </li>
                          `
                              )
                              .join('')
                      }
                    </ul>
                  </div>
                `
                    )
                    .join('')
            }
          </div>
        </div>
      </div>
    `;

    mount.innerHTML = `
      <!-- Announcement Bar -->
      <div class="bg-zinc-950 text-zinc-100 text-[11px] tracking-[0.12em] uppercase text-center py-2.5 px-4">
        <span>${UI.escapeHtml(cfg.announcementText)}</span>
      </div>

      <!-- Main Navbar -->
      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <!-- Mobile Menu Button -->
          <button type="button" id="mobile-nav-open" aria-label="Open menu"
            class="lg:hidden p-2 -ml-2 text-zinc-700 hover:text-zinc-950">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>

          <!-- Brand Logo -->
          <a href="${storeBase}index.html" class="flex items-center gap-2.5 shrink-0" aria-label="CLOTH Home">
            <span class="text-lg sm:text-xl font-semibold tracking-[0.34em] text-zinc-950 uppercase">CLOTH</span>
          </a>

          <!-- Desktop Nav -->
          <nav class="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            ${navLinks
              .slice(0, 2)
              .map((link) => {
                const isActive = activeNav === link.id;
                return `<a href="${link.href}" class="text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-zinc-950 font-medium underline underline-offset-8 decoration-1'
                    : 'text-zinc-500 hover:text-zinc-950'
                }">${link.label}</a>`;
              })
              .join('')}
            ${categoriesDropdownHtml}
            ${navLinks
              .slice(2)
              .map((link) => {
                const isActive = activeNav === link.id;
                return `<a href="${link.href}" class="text-xs uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-zinc-950 font-medium underline underline-offset-8 decoration-1'
                    : 'text-zinc-500 hover:text-zinc-950'
                }">${link.label}</a>`;
              })
              .join('')}
          </nav>

          <!-- Right Actions -->
          <div class="flex items-center gap-2 sm:gap-4">
            <button type="button" id="header-search-toggle" aria-label="Search catalog"
              class="p-2 text-zinc-700 hover:text-zinc-950 transition-colors">
              <i data-lucide="search" class="w-[18px] h-[18px]"></i>
            </button>

            <a href="${customer ? `${storeBase}profile.html` : `${storeBase}login.html`}"
              aria-label="${customer ? 'Customer profile' : 'Sign in'}"
              class="inline-flex items-center gap-1.5 p-2 text-zinc-700 hover:text-zinc-950 transition-colors">
              <i data-lucide="user" class="w-[18px] h-[18px]"></i>
              ${
                customer
                  ? `<span class="hidden md:inline text-xs text-zinc-600">${UI.escapeHtml(
                      customer.name.split(' ')[0]
                    )}</span>`
                  : ''
              }
            </a>

            <a href="${storeBase}cart.html" aria-label="Shopping Bag"
              class="relative inline-flex items-center gap-1.5 p-2 text-zinc-700 hover:text-zinc-950 transition-colors">
              <i data-lucide="shopping-bag" class="w-[18px] h-[18px]"></i>
              <span id="header-cart-badge"
                class="min-w-[18px] h-[18px] px-1 inline-flex items-center justify-center rounded-full bg-zinc-950 text-white text-[10px] font-medium ${
                  cartCount === 0 ? 'opacity-40' : ''
                }">${cartCount}</span>
            </a>
          </div>
        </div>

        <!-- Inline Search Bar Overlay -->
        <div id="header-search-bar" class="hidden border-t border-zinc-200 bg-zinc-50">
          <form id="header-search-form" class="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
            <i data-lucide="search" class="w-4 h-4 text-zinc-400 shrink-0"></i>
            <input type="search" id="header-search-input" placeholder="Search garments by title or description..."
              class="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none" />
            <button type="submit" class="cloth-btn-primary !py-2 !px-4 !text-[11px]">Search</button>
            <button type="button" id="header-search-close" aria-label="Close search" class="p-1.5 text-zinc-500 hover:text-zinc-950">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </form>
        </div>
      </header>

      <!-- Mobile Drawer -->
      <div id="mobile-nav-drawer" class="fixed inset-0 z-50 hidden">
        <div class="fixed inset-0 bg-black/40" id="mobile-nav-backdrop"></div>
        <aside class="relative w-72 max-w-[85vw] h-full bg-white flex flex-col justify-between p-6 border-r border-zinc-200">
          <div>
            <div class="flex items-center justify-between pb-5 border-b border-zinc-200">
              <span class="text-base font-semibold tracking-[0.34em] uppercase">CLOTH</span>
              <button type="button" id="mobile-nav-close" aria-label="Close menu" class="p-1 text-zinc-500 hover:text-zinc-950">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>
            <nav class="mt-6 flex flex-col gap-3">
              ${navLinks
                .map(
                  (l) =>
                    `<a href="${l.href}" class="text-sm uppercase tracking-[0.14em] text-zinc-700 hover:text-zinc-950 py-1">${l.label}</a>`
                )
                .join('')}
            </nav>
            <div class="mt-6 pt-5 border-t border-zinc-200 space-y-3 overflow-y-auto max-h-56">
              <p class="text-[10px] uppercase tracking-[0.16em] text-zinc-400">Categories</p>
              ${categories
                .map(
                  (cat) => `
                <div>
                  <a href="${storeBase}shop.html?category=${encodeURIComponent(cat.slug)}"
                    class="text-xs font-medium uppercase tracking-wider text-zinc-900 block">${UI.escapeHtml(cat.name)}</a>
                  ${
                    (cat.subcategories || []).length
                      ? `<div class="mt-1 pl-3 border-l border-zinc-200 flex flex-wrap gap-x-3 gap-y-1">
                          ${cat.subcategories
                            .map(
                              (subcategory) => `
                            <a href="${storeBase}shop.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(subcategory.slug)}"
                              class="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-950">
                              ${subcategory.img ? `<img src="${UI.resolvePath(subcategory.img, assetBase)}" alt="" class="w-5 h-5 object-cover" />` : ''}
                              ${UI.escapeHtml(subcategory.title)}</a>
                          `
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>
              `
                )
                .join('')}
            </div>
            <div class="mt-8 pt-6 border-t border-zinc-200 flex flex-col gap-3">
              <a href="${customer ? `${storeBase}profile.html` : `${storeBase}login.html`}" class="text-xs uppercase tracking-wider text-zinc-600 hover:text-zinc-950">
                ${customer ? `Account (${UI.escapeHtml(customer.name)})` : 'Sign In / Create Account'}
              </a>
              <a href="${storeBase}orders.html" class="text-xs uppercase tracking-wider text-zinc-600 hover:text-zinc-950">Order History</a>
              <a href="${storeBase}cart.html" class="text-xs uppercase tracking-wider text-zinc-600 hover:text-zinc-950">Shopping Bag (${cartCount})</a>
            </div>
          </div>
          <p class="text-[11px] text-zinc-400">Minimal Fashion Commerce</p>
        </aside>
      </div>
    `;

    UI.refreshIcons(mount);

    const searchToggle = document.getElementById('header-search-toggle');
    const searchBar = document.getElementById('header-search-bar');
    const searchClose = document.getElementById('header-search-close');
    const searchForm = document.getElementById('header-search-form');
    const searchInput = document.getElementById('header-search-input');

    searchToggle.addEventListener('click', () => {
      searchBar.classList.toggle('hidden');
      if (!searchBar.classList.contains('hidden')) searchInput.focus();
    });

    searchClose.addEventListener('click', () => {
      searchBar.classList.add('hidden');
    });

    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      window.location.href = q
        ? `${storeBase}shop.html?q=${encodeURIComponent(q)}`
        : `${storeBase}shop.html`;
    });

    const drawer = document.getElementById('mobile-nav-drawer');
    document.getElementById('mobile-nav-open').addEventListener('click', () => {
      drawer.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
    const closeDrawer = () => {
      drawer.classList.add('hidden');
      document.body.style.overflow = '';
    };
    document.getElementById('mobile-nav-close').addEventListener('click', closeDrawer);
    document.getElementById('mobile-nav-backdrop').addEventListener('click', closeDrawer);
  }

  function updateHeaderCartBadge() {
    const badge = document.getElementById('header-cart-badge');
    if (!badge) return;
    const count = Store.getCartCount();
    badge.textContent = String(count);
    badge.classList.toggle('opacity-40', count === 0);
  }

  function renderFooter() {
    const mount = document.getElementById('cloth-footer');
    if (!mount) return;

    const { storeBase, adminBase } = getDepthConfig();
    const policyBase = document.body.dataset.depth === 'policy' ? './' : `${storeBase}policies/`;
    const cfg = Store.getConfig();

    mount.innerHTML = `
      <footer class="border-t border-zinc-200 bg-zinc-50 mt-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-zinc-200">
            <div class="md:col-span-5">
              <p class="text-base font-semibold tracking-[0.34em] uppercase text-zinc-950">CLOTH</p>
              <p class="text-sm text-zinc-500 mt-3 max-w-sm leading-relaxed">
                ${UI.escapeHtml(cfg.tagline)} Quiet proportions, enduring natural fibers, and singular garment editions.
              </p>
              <form id="footer-newsletter-form" class="mt-6 flex flex-col sm:flex-row gap-2 max-w-md">
                <input type="email" id="footer-newsletter-email" required placeholder="Email for seasonal dispatches"
                  class="cloth-input !bg-white flex-1" />
                <button type="submit" class="cloth-btn-primary shrink-0">Subscribe</button>
              </form>
              <p class="text-[11px] text-zinc-400 mt-2">Newsletter subscriptions are stored locally in this frontend demo.</p>
            </div>

            <div class="md:col-span-2">
              <h4 class="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-950 mb-4">Collection</h4>
              <ul class="space-y-2.5 text-sm text-zinc-500">
                <li><a href="${storeBase}shop.html" class="hover:text-zinc-950 transition-colors">All Pieces</a></li>
                <li><a href="${storeBase}shop.html?flag=new" class="hover:text-zinc-950 transition-colors">New Arrivals</a></li>
                <li><a href="${storeBase}shop.html?flag=bestseller" class="hover:text-zinc-950 transition-colors">Best Sellers</a></li>
                <li><a href="${storeBase}shop.html?category=Outerwear" class="hover:text-zinc-950 transition-colors">Outerwear</a></li>
                <li><a href="${storeBase}shop.html?category=Tailoring" class="hover:text-zinc-950 transition-colors">Tailoring</a></li>
              </ul>
            </div>

            <div class="md:col-span-2">
              <h4 class="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-950 mb-4">Client Care</h4>
              <ul class="space-y-2.5 text-sm text-zinc-500">
                <li><a href="${storeBase}about.html" class="hover:text-zinc-950 transition-colors">About Us</a></li>
                <li><a href="${storeBase}contact.html" class="hover:text-zinc-950 transition-colors">Contact Us</a></li>
                <li><a href="${storeBase}profile.html" class="hover:text-zinc-950 transition-colors">Customer Profile</a></li>
                <li><a href="${storeBase}orders.html" class="hover:text-zinc-950 transition-colors">Order History</a></li>
              </ul>
            </div>

            <div class="md:col-span-3">
              <h4 class="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-950 mb-4">Policies & Studio</h4>
              <ul class="space-y-2.5 text-sm text-zinc-500">
                <li><a href="${policyBase}shipping.html" class="hover:text-zinc-950 transition-colors">Shipping Policy</a></li>
                <li><a href="${policyBase}returns.html" class="hover:text-zinc-950 transition-colors">Returns & Refund Policy</a></li>
                <li><a href="${policyBase}privacy.html" class="hover:text-zinc-950 transition-colors">Privacy Policy</a></li>
                <li><a href="${policyBase}terms.html" class="hover:text-zinc-950 transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>

          <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
            <p>&copy; 2026 CLOTH. Minimal Fashion Commerce Platform.</p>
            <div class="flex items-center gap-5">
              <a href="${adminBase}index.html" class="text-zinc-600 hover:text-zinc-950 underline underline-offset-4 transition-colors">
                Admin Dashboard
              </a>
            </div>
          </div>
        </div>
      </footer>
    `;

    const nlForm = document.getElementById('footer-newsletter-form');
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('footer-newsletter-email');
      const res = Store.subscribeNewsletter(input.value);
      if (res.ok) {
        UI.showToast(res.message);
        input.value = '';
      } else {
        UI.showToast(res.error, 'error');
      }
    });
  }

  /**
   * Reusable Product Card
   * Displays: img, title, price, category, stock availability, and relevant flags.
   * No size or color variants.
   */
  function renderProductCard(product) {
    const { assetBase, storeBase } = getDepthConfig();
    const stockMeta = UI.getStockMeta(product);
    const detailsUrl = `${storeBase}product-details.html?id=${encodeURIComponent(product._id)}`;

    const badges = [];
    if (product.isNewArrival) {
      badges.push(
        `<span class="bg-white/95 text-zinc-950 border border-zinc-200 px-2 py-0.5 text-[10px] uppercase tracking-[0.12em]">New Arrival</span>`
      );
    }
    if (product.isBestSeller) {
      badges.push(
        `<span class="bg-zinc-950 text-white px-2 py-0.5 text-[10px] uppercase tracking-[0.12em]">Best Seller</span>`
      );
    }

    return `
      <article class="group flex flex-col bg-white border border-zinc-200 hover:border-zinc-400 transition-colors">
        <div class="relative aspect-[3/4] bg-[#F4F3F0] overflow-hidden">
          <a href="${detailsUrl}" class="block w-full h-full">
            <img src="${UI.resolvePath(product.img, assetBase)}" alt="${UI.escapeHtml(product.title)}"
              loading="lazy" class="w-full h-full object-cover object-center cloth-img-zoom ${
                !stockMeta.inStock ? 'opacity-65' : ''
              }" />
          </a>
          ${
            badges.length
              ? `<div class="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">${badges.join('')}</div>`
              : ''
          }
          ${
            !stockMeta.inStock
              ? `<div class="absolute inset-x-0 bottom-0 bg-zinc-950/80 text-white text-[10px] uppercase tracking-[0.14em] text-center py-1.5">Out of Stock</div>`
              : `<button type="button" data-quick-add="${UI.escapeHtml(product._id)}"
                  class="absolute inset-x-3 bottom-3 bg-white/95 hover:bg-zinc-950 hover:text-white text-zinc-950 border border-zinc-200 py-2 text-[11px] uppercase tracking-[0.14em] font-medium opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-200">
                  Add to Bag
                </button>`
          }
        </div>
        <div class="p-4 flex-1 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.1em] text-zinc-400">
              <span>${UI.escapeHtml(product.category)}</span>
              <span class="inline-flex items-center gap-1.5 ${
                stockMeta.inStock ? 'text-zinc-600' : 'text-rose-800'
              }">
                <span class="w-1.5 h-1.5 rounded-full ${stockMeta.dotClass}"></span>
                ${UI.escapeHtml(stockMeta.shortLabel)}
              </span>
            </div>
            <h3 class="mt-1.5 text-sm font-medium text-zinc-950 leading-snug">
              <a href="${detailsUrl}" class="hover:underline underline-offset-4">${UI.escapeHtml(product.title)}</a>
            </h3>
          </div>
          <p class="text-sm text-zinc-700 font-normal">${UI.formatCurrency(product.price)}</p>
        </div>
      </article>
    `;
  }

  function bindQuickAddButtons(root = document) {
    root.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-quick-add');
        const res = Store.addToCart(id, 1);
        if (res.ok) {
          updateHeaderCartBadge();
          UI.showToast(res.message);
        } else {
          UI.showToast(res.error, 'error');
        }
      });
    });
  }

  // ---------------- Page: Homepage ----------------
  function initHomePage() {
    const { assetBase } = getDepthConfig();
    const products = Store.getProducts({ includeDeleted: false });
    const categories = Store.getCategoryStats();
    const approvedTestimonials = Store.getTestimonials({ status: 'approved' });

    const catGrid = document.getElementById('home-categories-grid');
    if (catGrid) {
      catGrid.innerHTML = categories
        .map(
          (cat) => `
          <div class="group bg-white border border-zinc-200 hover:border-zinc-900 transition-colors flex flex-col">
            <a href="shop.html?category=${encodeURIComponent(cat.slug)}" class="block aspect-[4/5] bg-[#F4F3F0] overflow-hidden">
              <img src="${UI.resolvePath(cat.img, assetBase)}" alt="${UI.escapeHtml(cat.name)}"
                class="w-full h-full object-cover cloth-img-zoom" />
            </a>
            <div class="p-4 flex-1 flex flex-col justify-between gap-3">
              <a href="shop.html?category=${encodeURIComponent(cat.slug)}" class="flex items-center justify-between">
                <div>
                  <h3 class="text-sm font-medium uppercase tracking-[0.12em] text-zinc-950">${UI.escapeHtml(cat.name)}</h3>
                  <p class="text-xs text-zinc-500 mt-0.5">${cat.productCount} pieces</p>
                </div>
                <i data-lucide="arrow-right" class="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 transition-colors"></i>
              </a>
              ${
                (cat.subcategories || []).length
                  ? `<div class="pt-2.5 border-t border-zinc-100 flex flex-wrap gap-1.5">
                      ${cat.subcategories
                        .map(
                          (subcategory) => `
                          <a href="shop.html?category=${encodeURIComponent(cat.slug)}&subcategory=${encodeURIComponent(subcategory.slug)}"
                            class="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 transition-colors">
                            ${subcategory.img ? `<img src="${UI.resolvePath(subcategory.img, assetBase)}" alt="" class="w-5 h-5 object-cover" />` : ''}
                            ${UI.escapeHtml(subcategory.title)}
                        </a>
                      `
                        )
                        .join('')}
                    </div>`
                  : ''
              }
            </div>
          </div>
        `
        )
        .join('');
    }

    const newArrivalsEl = document.getElementById('home-new-arrivals');
    if (newArrivalsEl) {
      const arrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
      newArrivalsEl.innerHTML = arrivals.map(renderProductCard).join('');
      bindQuickAddButtons(newArrivalsEl);
    }

    const bestSellersEl = document.getElementById('home-best-sellers');
    if (bestSellersEl) {
      const best = products.filter((p) => p.isBestSeller).slice(0, 4);
      bestSellersEl.innerHTML = best.map(renderProductCard).join('');
      bindQuickAddButtons(bestSellersEl);
    }

    const testimonialsEl = document.getElementById('home-testimonials');
    if (testimonialsEl) {
      testimonialsEl.innerHTML = approvedTestimonials
        .slice(0, 3)
        .map(
          (t) => `
          <div class="border border-zinc-200 bg-white p-6 flex flex-col justify-between gap-4">
            <div>
              <div class="flex items-center gap-1 text-zinc-950 mb-3" aria-label="${t.rating} out of 5 stars">
                ${'<i data-lucide="star" class="w-3.5 h-3.5 fill-zinc-950"></i>'.repeat(t.rating)}
              </div>
              <p class="text-sm text-zinc-700 leading-relaxed">"${UI.escapeHtml(t.content)}"</p>
            </div>
            <div class="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs">
              <span class="font-medium text-zinc-950">${UI.escapeHtml(t.customerName)}</span>
              <span class="text-zinc-400">${UI.escapeHtml(t.productTitle)}</span>
            </div>
          </div>
        `
        )
        .join('');
    }

    const nlHome = document.getElementById('home-newsletter-form');
    if (nlHome) {
      nlHome.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('home-newsletter-email');
        const res = Store.subscribeNewsletter(emailInput.value);
        if (res.ok) {
          UI.showToast(res.message);
          emailInput.value = '';
        } else {
          UI.showToast(res.error, 'error');
        }
      });
    }

    UI.refreshIcons();
  }

  // ---------------- Page: Shop / Catalog ----------------
  function initShopPage() {
    const allProducts = Store.getProducts({ includeDeleted: false });
    const categories = Store.getCategories();

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get('category');
    const selectedCategory = categories.find(
      (category) => category.slug === requestedCategory || category.name === requestedCategory
    );
    const requestedSubcategory = params.get('subcategory');
    const selectedSubcategory = selectedCategory
      ? (selectedCategory.subcategories || []).find(
          (subcategory) =>
            subcategory.slug === requestedSubcategory || subcategory.title === requestedSubcategory
        )
      : !requestedCategory
        ? categories
            .flatMap((category) =>
              (category.subcategories || []).map((subcategory) => ({ category, subcategory }))
            )
            .find(
              ({ subcategory }) =>
                subcategory.slug === requestedSubcategory || subcategory.title === requestedSubcategory
            )
        : null;
    const state = {
      q: params.get('q') || '',
      category: selectedCategory
        ? selectedCategory.name
        : selectedSubcategory && !requestedCategory
          ? selectedSubcategory.category.name
          : 'all',
      subcategory: selectedSubcategory ? selectedSubcategory.title : 'all',
      flag: params.get('flag') || 'all',
      stock: 'all',
      minPrice: '',
      maxPrice: '',
      sort: 'featured',
      page: 1,
      perPage: 6,
    };

    const searchInput = document.getElementById('shop-search-input');
    const categorySelect = document.getElementById('filter-category-list');
    const subcategorySelect = document.getElementById('filter-subcategory');
    const minPriceInput = document.getElementById('filter-min-price');
    const maxPriceInput = document.getElementById('filter-max-price');
    const stockRadios = document.querySelectorAll('input[name="filter-stock"]');
    const flagRadios = document.querySelectorAll('input[name="filter-flag"]');
    const sortSelect = document.getElementById('shop-sort-select');
    const grid = document.getElementById('shop-products-grid');
    const countLabel = document.getElementById('shop-results-count');
    const paginationEl = document.getElementById('shop-pagination');
    const resetBtn = document.getElementById('shop-reset-filters');

    if (searchInput) searchInput.value = state.q;

    // Populate Nested Category -> Subcategory Filter Tree
    function renderCategoryTree() {
      if (!categorySelect) return;
      categorySelect.innerHTML = [
        `<label class="flex items-center gap-2.5 text-sm cursor-pointer">
          <input type="radio" name="filter-category" value="all" ${state.category === 'all' ? 'checked' : ''} class="accent-zinc-950" />
          <span class="${state.category === 'all' ? 'font-medium text-zinc-950' : ''}">All Categories</span>
        </label>`,
        ...categories.map((c) => {
          const isCatSelected = state.category === c.name;
          const subs = c.subcategories || [];
          return `
          <div class="space-y-1.5">
            <label class="flex items-center justify-between gap-2.5 text-sm cursor-pointer">
              <span class="flex items-center gap-2.5">
                <input type="radio" name="filter-category" value="${UI.escapeHtml(c.name)}" ${
                  isCatSelected ? 'checked' : ''
                } class="accent-zinc-950" />
                <span class="${isCatSelected ? 'font-medium text-zinc-950' : ''}">${UI.escapeHtml(c.name)}</span>
              </span>
              ${
                subs.length
                  ? `<span class="text-[10px] text-zinc-400">${subs.length}</span>`
                  : ''
              }
            </label>
            ${
              subs.length
                ? `<div class="ml-6 pl-3 border-l border-zinc-200 flex flex-col gap-1">
                    ${subs
                      .map((subcategory) => {
                        const isSubActive = isCatSelected && state.subcategory === subcategory.title;
                        return `
                        <button type="button" data-tree-cat="${UI.escapeHtml(c.name)}" data-tree-sub="${UI.escapeHtml(subcategory.title)}"
                          class="text-left text-xs py-0.5 transition-colors ${
                            isSubActive
                              ? 'text-zinc-950 font-medium underline underline-offset-4'
                              : 'text-zinc-500 hover:text-zinc-950'
                          }">
                          <span class="inline-flex items-center gap-1.5">
                            ${
                              subcategory.img
                                ? `<img src="${UI.resolvePath(subcategory.img, '../')}" alt="" class="w-5 h-5 object-cover" />`
                                : ''
                            }
                            ${UI.escapeHtml(subcategory.title)}
                          </span>
                        </button>
                      `;
                      })
                      .join('')}
                  </div>`
                : ''
            }
          </div>
        `;
        }),
      ].join('');

      categorySelect.querySelectorAll('input[name="filter-category"]').forEach((r) => {
        r.addEventListener('change', (e) => {
          state.category = e.target.value;
          state.subcategory = 'all';
          state.page = 1;
          renderCategoryTree();
          populateSubcategories();
          render();
        });
      });

      categorySelect.querySelectorAll('[data-tree-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetCat = btn.getAttribute('data-tree-cat');
          const targetSub = btn.getAttribute('data-tree-sub');
          if (state.category === targetCat && state.subcategory === targetSub) {
            state.subcategory = 'all';
          } else {
            state.category = targetCat;
            state.subcategory = targetSub;
          }
          state.page = 1;
          renderCategoryTree();
          populateSubcategories();
          render();
        });
      });
    }

    renderCategoryTree();

    function populateSubcategories() {
      if (!subcategorySelect) return;
      const options = state.category === 'all'
        ? categories.flatMap((category) =>
            (category.subcategories || []).map((subcategory) => ({ category, subcategory }))
          )
        : categories
            .filter((category) => category.name === state.category)
            .flatMap((category) =>
              (category.subcategories || []).map((subcategory) => ({ category, subcategory }))
            );
      subcategorySelect.innerHTML = [
        `<option value="all">All Subcategories</option>`,
        ...options.map(({ category, subcategory }) => {
          const value = `${category.slug}::${subcategory.slug}`;
          return `<option value="${UI.escapeHtml(value)}" ${
            state.category === category.name && state.subcategory === subcategory.title ? 'selected' : ''
          }>${state.category === 'all' ? `${UI.escapeHtml(category.name)} / ` : ''}${UI.escapeHtml(subcategory.title)}</option>`;
        }),
      ].join('');
    }

    populateSubcategories();

    flagRadios.forEach((r) => {
      if (r.value === state.flag) r.checked = true;
      r.addEventListener('change', (e) => {
        state.flag = e.target.value;
        state.page = 1;
        render();
      });
    });

    stockRadios.forEach((r) => {
      r.addEventListener('change', (e) => {
        state.stock = e.target.value;
        state.page = 1;
        render();
      });
    });

    if (subcategorySelect) {
      subcategorySelect.addEventListener('change', (e) => {
        if (e.target.value === 'all') {
          state.subcategory = 'all';
        } else {
          const [categorySlug, subcategorySlug] = e.target.value.split('::');
          const parent = categories.find((category) => category.slug === categorySlug);
          const subcategory = parent && (parent.subcategories || []).find(
            (item) => item.slug === subcategorySlug
          );
          if (parent && subcategory) {
            state.category = parent.name;
            state.subcategory = subcategory.title;
          }
        }
        state.page = 1;
        renderCategoryTree();
        populateSubcategories();
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.q = e.target.value;
        state.page = 1;
        render();
      });
    }

    if (minPriceInput) {
      minPriceInput.addEventListener('input', (e) => {
        state.minPrice = e.target.value;
        state.page = 1;
        render();
      });
    }

    if (maxPriceInput) {
      maxPriceInput.addEventListener('input', (e) => {
        state.maxPrice = e.target.value;
        state.page = 1;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        state.page = 1;
        render();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.q = '';
        state.category = 'all';
        state.subcategory = 'all';
        state.flag = 'all';
        state.stock = 'all';
        state.minPrice = '';
        state.maxPrice = '';
        state.sort = 'featured';
        state.page = 1;

        if (searchInput) searchInput.value = '';
        if (minPriceInput) minPriceInput.value = '';
        if (maxPriceInput) maxPriceInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';
        const allCat = document.querySelector('input[name="filter-category"][value="all"]');
        if (allCat) allCat.checked = true;
        const allFlag = document.querySelector('input[name="filter-flag"][value="all"]');
        if (allFlag) allFlag.checked = true;
        const allStock = document.querySelector('input[name="filter-stock"][value="all"]');
        if (allStock) allStock.checked = true;
        renderCategoryTree();
        populateSubcategories();
        render();
      });
    }

    // Mobile Filter Sidebar Toggle
    const filterSidebar = document.getElementById('shop-filter-sidebar');
    const filterOpenBtn = document.getElementById('mobile-filter-open');
    const filterCloseBtn = document.getElementById('mobile-filter-close');
    if (filterOpenBtn && filterSidebar) {
      filterOpenBtn.addEventListener('click', () => {
        filterSidebar.classList.remove('hidden');
        filterSidebar.classList.add('fixed', 'inset-0', 'z-50', 'bg-white', 'p-6', 'overflow-y-auto');
      });
    }
    if (filterCloseBtn && filterSidebar) {
      filterCloseBtn.addEventListener('click', () => {
        filterSidebar.classList.add('hidden');
        filterSidebar.classList.remove('fixed', 'inset-0', 'z-50', 'bg-white', 'p-6', 'overflow-y-auto');
      });
    }

    function render() {
      const q = state.q.trim().toLowerCase();
      let filtered = allProducts.filter((p) => {
        // IMPORTANT: Search matches BOTH product title AND description
        if (q) {
          const inTitle = p.title.toLowerCase().includes(q);
          const inDesc = p.description.toLowerCase().includes(q);
          if (!inTitle && !inDesc) return false;
        }
        if (state.category !== 'all' && p.category !== state.category) return false;
        if (state.subcategory !== 'all' && p.subcategory !== state.subcategory) return false;
        if (state.flag === 'new' && !p.isNewArrival) return false;
        if (state.flag === 'bestseller' && !p.isBestSeller) return false;
        if (state.stock === 'in_stock' && p.stock <= 0) return false;
        if (state.stock === 'out_of_stock' && p.stock > 0) return false;
        if (state.minPrice !== '' && p.price < Number(state.minPrice)) return false;
        if (state.maxPrice !== '' && p.price > Number(state.maxPrice)) return false;
        return true;
      });

      if (state.sort === 'price_asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price_desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (state.sort === 'newest') {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else {
        filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
      }

      const total = filtered.length;
      const totalPages = Math.max(1, Math.ceil(total / state.perPage));
      if (state.page > totalPages) state.page = totalPages;

      const start = (state.page - 1) * state.perPage;
      const pageItems = filtered.slice(start, start + state.perPage);

      if (countLabel) {
        countLabel.textContent = `${total} ${total === 1 ? 'piece' : 'pieces'}`;
      }

      if (total === 0) {
        grid.innerHTML = `
          <div class="col-span-full border border-zinc-200 bg-zinc-50 py-16 px-6 text-center">
            <p class="text-sm font-medium text-zinc-950">No garments match your current filters</p>
            <p class="text-xs text-zinc-500 mt-1">Adjust your search keywords or reset filters to view the full archive.</p>
          </div>
        `;
      } else {
        grid.innerHTML = pageItems.map(renderProductCard).join('');
        bindQuickAddButtons(grid);
      }

      UI.renderPagination(paginationEl, {
        currentPage: state.page,
        totalPages,
        onPageChange: (next) => {
          state.page = next;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      });

      UI.refreshIcons();
    }

    render();
  }

  // ---------------- Page: Product Details ----------------
  function initProductDetailsPage() {
    const { assetBase } = getDepthConfig();
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = id
      ? Store.getProductById(id, { includeDeleted: false })
      : Store.getProducts({ includeDeleted: false })[0];

    const container = document.getElementById('product-details-container');
    const relatedEl = document.getElementById('related-products-grid');

    if (!product) {
      container.innerHTML = `
        <div class="border border-zinc-200 bg-zinc-50 p-12 text-center">
          <h1 class="text-lg font-medium text-zinc-950">Piece Unavailable</h1>
          <p class="text-sm text-zinc-500 mt-2">This garment could not be found or is no longer active in the collection.</p>
          <a href="shop.html" class="cloth-btn-primary mt-6">Return to Shop</a>
        </div>
      `;
      return;
    }

    document.title = `${product.title} — CLOTH`;
    const stockMeta = UI.getStockMeta(product);
    let qty = 1;

    container.innerHTML = `
      <nav class="text-xs text-zinc-500 mb-8 flex items-center gap-2" aria-label="Breadcrumb">
        <a href="index.html" class="hover:text-zinc-950">Home</a>
        <span>/</span>
        <a href="shop.html?category=${encodeURIComponent(product.category)}" class="hover:text-zinc-950">${UI.escapeHtml(product.category)}</a>
        <span>/</span>
        <span class="text-zinc-950">${UI.escapeHtml(product.title)}</span>
      </nav>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div class="lg:col-span-7 bg-[#F4F3F0] border border-zinc-200 aspect-[4/5] overflow-hidden">
          <img src="${UI.resolvePath(product.img, assetBase)}" alt="${UI.escapeHtml(product.title)}"
            class="w-full h-full object-cover object-center" />
        </div>

        <div class="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-3">
              <span class="text-[11px] uppercase tracking-[0.14em] text-zinc-500">${UI.escapeHtml(product.category)} &middot; ${UI.escapeHtml(product.subcategory)}</span>
              ${
                product.isNewArrival
                  ? '<span class="border border-zinc-300 px-2 py-0.5 text-[10px] uppercase tracking-widest">New Arrival</span>'
                  : ''
              }
              ${
                product.isBestSeller
                  ? '<span class="bg-zinc-950 text-white px-2 py-0.5 text-[10px] uppercase tracking-widest">Best Seller</span>'
                  : ''
              }
            </div>
            <h1 class="font-editorial text-3xl sm:text-4xl font-normal tracking-tight text-zinc-950">${UI.escapeHtml(product.title)}</h1>
            <p class="text-xl text-zinc-900 mt-3">${UI.formatCurrency(product.price)}</p>
          </div>

          <p class="text-sm text-zinc-600 leading-relaxed border-t border-b border-zinc-200 py-5">
            ${UI.escapeHtml(product.description)}
          </p>

          <div class="flex items-center justify-between text-xs">
            <span class="uppercase tracking-[0.12em] text-zinc-500">Availability</span>
            <span class="inline-flex items-center gap-2 px-2.5 py-1 border ${stockMeta.badgeClass}">
              <span class="w-1.5 h-1.5 rounded-full ${stockMeta.dotClass}"></span>
              ${UI.escapeHtml(stockMeta.label)}${stockMeta.inStock ? ` (${product.stock} available)` : ''}
            </span>
          </div>

          <!-- Singular edition notice (no size/color variants by design) -->
          <p class="text-xs text-zinc-500 bg-zinc-50 border border-zinc-200 px-4 py-3">
            Issued as a singular studio edition without size or color variants.
          </p>

          <!-- Quantity Selector & Add to Bag -->
          <div class="space-y-3 pt-2">
            <div class="flex items-center gap-4">
              <div class="inline-flex items-center border border-zinc-300">
                <button type="button" id="pd-qty-dec" aria-label="Decrease quantity"
                  class="w-10 h-11 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 disabled:opacity-30"
                  ${!stockMeta.inStock ? 'disabled' : ''}>
                  <i data-lucide="minus" class="w-3.5 h-3.5"></i>
                </button>
                <span id="pd-qty-val" class="w-12 text-center text-sm font-medium">${stockMeta.inStock ? qty : 0}</span>
                <button type="button" id="pd-qty-inc" aria-label="Increase quantity"
                  class="w-10 h-11 flex items-center justify-center text-zinc-700 hover:bg-zinc-100 disabled:opacity-30"
                  ${!stockMeta.inStock ? 'disabled' : ''}>
                  <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                </button>
              </div>

              <button type="button" id="pd-add-btn" class="cloth-btn-primary flex-1 h-11"
                ${!stockMeta.inStock ? 'disabled' : ''}>
                ${stockMeta.inStock ? 'Add to Bag' : 'Out of Stock'}
              </button>
            </div>
          </div>

          <div class="pt-4 border-t border-zinc-200 space-y-2 text-xs text-zinc-500">
            <p class="flex items-center gap-2"><i data-lucide="truck" class="w-4 h-4 text-zinc-700"></i> Complimentary courier delivery over $350.</p>
            <p class="flex items-center gap-2"><i data-lucide="rotate-ccw" class="w-4 h-4 text-zinc-700"></i> 14-day unworn garment return policy.</p>
          </div>
        </div>
      </div>
    `;

    if (stockMeta.inStock) {
      const valEl = document.getElementById('pd-qty-val');
      document.getElementById('pd-qty-dec').addEventListener('click', () => {
        if (qty > 1) {
          qty -= 1;
          valEl.textContent = String(qty);
        }
      });
      document.getElementById('pd-qty-inc').addEventListener('click', () => {
        if (qty < product.stock) {
          qty += 1;
          valEl.textContent = String(qty);
        } else {
          UI.showToast(`Only ${product.stock} available in stock.`);
        }
      });
      document.getElementById('pd-add-btn').addEventListener('click', () => {
        const res = Store.addToCart(product._id, qty);
        if (res.ok) {
          updateHeaderCartBadge();
          UI.showToast(res.message);
        } else {
          UI.showToast(res.error, 'error');
        }
      });
    }

    if (relatedEl) {
      const related = Store.getRelatedProducts(product, 4);
      relatedEl.innerHTML = related.map(renderProductCard).join('');
      bindQuickAddButtons(relatedEl);
    }

    UI.refreshIcons();
  }

  // ---------------- Page: Shopping Cart ----------------
  function initCartPage() {
    const { assetBase } = getDepthConfig();
    const listEl = document.getElementById('cart-items-list');
    const summaryEl = document.getElementById('cart-summary-card');

    function render() {
      const summary = Store.getCartSummary();
      updateHeaderCartBadge();

      if (!summary.items.length) {
        listEl.innerHTML = `
          <div class="border border-zinc-200 bg-zinc-50 p-12 text-center">
            <i data-lucide="shopping-bag" class="w-8 h-8 text-zinc-400 mx-auto mb-3"></i>
            <h2 class="text-base font-medium text-zinc-950">Your shopping bag is empty</h2>
            <p class="text-xs text-zinc-500 mt-1">Explore our current architectural outerwear, tailoring, and knitwear.</p>
            <a href="shop.html" class="cloth-btn-primary mt-6">Continue Shopping</a>
          </div>
        `;
        summaryEl.innerHTML = `
          <h2 class="text-xs font-medium uppercase tracking-[0.14em] text-zinc-950 pb-4 border-b border-zinc-200">Order Summary</h2>
          <div class="py-6 text-xs text-zinc-500">Add pieces to calculate subtotal and delivery.</div>
          <a href="shop.html" class="cloth-btn-secondary w-full">Browse Collection</a>
        `;
        UI.refreshIcons();
        return;
      }

      listEl.innerHTML = `
        <div class="divide-y divide-zinc-200 border-t border-b border-zinc-200">
          ${summary.items
            .map(({ product, quantity }) => {
              const lineTotal = product.price * quantity;
              return `
              <div class="py-6 flex gap-4 sm:gap-6 items-start">
                <a href="product-details.html?id=${encodeURIComponent(product._id)}"
                  class="w-24 sm:w-28 aspect-[3/4] bg-[#F4F3F0] border border-zinc-200 shrink-0 overflow-hidden">
                  <img src="${UI.resolvePath(product.img, assetBase)}" alt="${UI.escapeHtml(product.title)}"
                    class="w-full h-full object-cover" />
                </a>

                <div class="flex-1 min-w-0 flex flex-col sm:flex-row sm:justify-between gap-4">
                  <div>
                    <p class="text-[11px] uppercase tracking-[0.12em] text-zinc-400">${UI.escapeHtml(product.category)}</p>
                    <h3 class="text-sm font-medium text-zinc-950 mt-1">
                      <a href="product-details.html?id=${encodeURIComponent(product._id)}" class="hover:underline">${UI.escapeHtml(product.title)}</a>
                    </h3>
                    <p class="text-xs text-zinc-500 mt-1">Unit Price: ${UI.formatCurrency(product.price)}</p>
                  </div>

                  <div class="flex sm:flex-col items-center sm:items-end justify-between gap-3">
                    <p class="text-sm font-medium text-zinc-950">${UI.formatCurrency(lineTotal)}</p>
                    <div class="flex items-center gap-3">
                      <div class="inline-flex items-center border border-zinc-200">
                        <button type="button" data-cart-dec="${product._id}" aria-label="Decrease quantity"
                          class="w-8 h-8 flex items-center justify-center text-zinc-600 hover:bg-zinc-100">
                          <i data-lucide="minus" class="w-3 h-3"></i>
                        </button>
                        <span class="w-8 text-center text-xs">${quantity}</span>
                        <button type="button" data-cart-inc="${product._id}" aria-label="Increase quantity"
                          class="w-8 h-8 flex items-center justify-center text-zinc-600 hover:bg-zinc-100">
                          <i data-lucide="plus" class="w-3 h-3"></i>
                        </button>
                      </div>
                      <button type="button" data-cart-remove="${product._id}" aria-label="Remove item"
                        class="text-xs text-zinc-400 hover:text-rose-800 transition-colors p-1">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
        <div class="mt-6 flex items-center justify-between">
          <a href="shop.html" class="text-xs uppercase tracking-[0.12em] text-zinc-700 hover:text-zinc-950 underline underline-offset-4">
            &larr; Continue Shopping
          </a>
        </div>
      `;

      const remainingFree = Math.max(0, summary.freeShippingThreshold - summary.subtotal);
      summaryEl.innerHTML = `
        <h2 class="text-xs font-medium uppercase tracking-[0.14em] text-zinc-950 pb-4 border-b border-zinc-200">Order Summary</h2>
        <div class="py-5 space-y-3 text-sm border-b border-zinc-200">
          <div class="flex justify-between text-zinc-600">
            <span>Subtotal (${summary.itemCount} ${summary.itemCount === 1 ? 'item' : 'items'})</span>
            <span class="text-zinc-950">${UI.formatCurrency(summary.subtotal)}</span>
          </div>
          <div class="flex justify-between text-zinc-600">
            <span>Standard Shipping</span>
            <span class="text-zinc-950">${summary.shippingFee === 0 ? 'Complimentary' : UI.formatCurrency(summary.shippingFee)}</span>
          </div>
          ${
            remainingFree > 0
              ? `<p class="text-[11px] text-zinc-500 pt-1">Add ${UI.formatCurrency(remainingFree)} more for complimentary shipping.</p>`
              : `<p class="text-[11px] text-emerald-800 pt-1">Your order qualifies for complimentary shipping.</p>`
          }
        </div>
        <div class="py-5 flex justify-between items-baseline">
          <span class="text-xs uppercase tracking-[0.12em] text-zinc-600">Estimated Total</span>
          <span class="text-lg font-medium text-zinc-950">${UI.formatCurrency(summary.total)}</span>
        </div>
        <a href="checkout.html" class="cloth-btn-primary w-full">Proceed to Checkout</a>
      `;

      listEl.querySelectorAll('[data-cart-dec]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-cart-dec');
          const cur = summary.items.find((i) => i.product._id === id);
          if (cur) {
            Store.updateCartQuantity(id, cur.quantity - 1);
            render();
          }
        });
      });

      listEl.querySelectorAll('[data-cart-inc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-cart-inc');
          const cur = summary.items.find((i) => i.product._id === id);
          if (cur) {
            if (cur.quantity >= cur.product.stock) {
              UI.showToast(`Maximum available stock (${cur.product.stock}) reached.`);
              return;
            }
            Store.updateCartQuantity(id, cur.quantity + 1);
            render();
          }
        });
      });

      listEl.querySelectorAll('[data-cart-remove]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-cart-remove');
          Store.removeFromCart(id);
          UI.showToast('Item removed from bag.');
          render();
        });
      });

      UI.refreshIcons();
    }

    render();
  }

  // ---------------- Reusable Address Modal (Profile & Checkout) ----------------
  function openAddressFormModal({ customerId, existingAddress = null, onSaved }) {
    const isEdit = Boolean(existingAddress);
    const modal = UI.openModal({
      title: isEdit ? 'Edit Saved Address' : 'Add New Address',
      subtitle: 'Duplicate full addresses for the same account are automatically prevented.',
      maxWidth: 'max-w-lg',
      bodyHtml: `
        <form id="cloth-address-modal-form" class="space-y-4">
          <div>
            <label class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Address Label *</label>
            <input type="text" id="addr-label" required placeholder="e.g., Residence, Office, Studio"
              value="${isEdit ? UI.escapeHtml(existingAddress.label) : ''}" class="cloth-input" />
          </div>
          <div>
            <label class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Full Address *</label>
            <textarea id="addr-full" rows="3" required placeholder="Street, Apt/Suite, City, State, Postal Code"
              class="cloth-input">${isEdit ? UI.escapeHtml(existingAddress.fullAddress) : ''}</textarea>
          </div>
          <div>
            <label class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Delivery Phone Number (Optional)</label>
            <input type="tel" id="addr-phone" placeholder="Leave blank to use your main account phone number"
              value="${isEdit ? UI.escapeHtml(existingAddress.phone || '') : ''}" class="cloth-input" />
          </div>
          <label class="flex items-center gap-2.5 text-xs text-zinc-700 cursor-pointer pt-1">
            <input type="checkbox" id="addr-default" class="accent-zinc-950"
              ${isEdit && existingAddress.isDefault ? 'checked' : ''} />
            <span>Set as default delivery address</span>
          </label>
          <p id="addr-form-error" class="hidden text-xs text-rose-800 bg-rose-50 border border-rose-200 px-3 py-2"></p>
        </form>
      `,
      footerHtml: `
        <button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Cancel</button>
        <button type="submit" form="cloth-address-modal-form" class="cloth-btn-primary !py-2 !px-5 !text-xs">
          ${isEdit ? 'Save Changes' : 'Save Address'}
        </button>
      `,
    });

    const form = modal.querySelector('#cloth-address-modal-form');
    const errorEl = modal.querySelector('#addr-form-error');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        label: modal.querySelector('#addr-label').value,
        fullAddress: modal.querySelector('#addr-full').value,
        phone: modal.querySelector('#addr-phone').value,
        isDefault: modal.querySelector('#addr-default').checked,
      };
      const res = isEdit
        ? Store.updateAddress(customerId, existingAddress._id, payload)
        : Store.addAddress(customerId, payload);

      if (!res.ok) {
        errorEl.textContent = res.error;
        errorEl.classList.remove('hidden');
        return;
      }

      UI.closeModal();
      UI.showToast(isEdit ? 'Address updated.' : 'Address saved.');
      if (typeof onSaved === 'function') onSaved(res.address);
    });
  }

  // ---------------- Page: Checkout ----------------
  function initCheckoutPage() {
    const { assetBase } = getDepthConfig();
    const summary = Store.getCartSummary();
    const customer = Store.getActiveCustomer();
    const cfg = Store.getConfig();

    const mainContainer = document.getElementById('checkout-container');
    if (!summary.items.length) {
      mainContainer.innerHTML = `
        <div class="border border-zinc-200 bg-zinc-50 p-12 text-center max-w-xl mx-auto">
          <h1 class="text-lg font-medium text-zinc-950">Your Bag Is Empty</h1>
          <p class="text-sm text-zinc-500 mt-2">Add at least one garment before proceeding to checkout.</p>
          <a href="shop.html" class="cloth-btn-primary mt-6">Explore Collection</a>
        </div>
      `;
      return;
    }

    let selectedAddressId = null;
    if (customer && customer.addresses.length) {
      const def = customer.addresses.find((a) => a.isDefault) || customer.addresses[0];
      selectedAddressId = def._id;
    }

    const nameInput = document.getElementById('checkout-name');
    const emailInput = document.getElementById('checkout-email');
    const phoneInput = document.getElementById('checkout-phone');
    const addressesListEl = document.getElementById('checkout-addresses-list');
    const guestAddressBox = document.getElementById('checkout-guest-address');
    const addAddressBtn = document.getElementById('checkout-add-address-btn');
    const paymentContainer = document.getElementById('checkout-payment-methods');
    const itemsSummaryEl = document.getElementById('checkout-order-items');
    const totalsEl = document.getElementById('checkout-order-totals');
    const checkoutForm = document.getElementById('checkout-form');

    if (customer) {
      nameInput.value = customer.name || '';
      emailInput.value = customer.email || '';
      phoneInput.value = customer.phone || '';
    }

    function renderSavedAddresses() {
      const activeCust = Store.getActiveCustomer();
      if (!activeCust) {
        addressesListEl.innerHTML = '';
        guestAddressBox.classList.remove('hidden');
        addAddressBtn.classList.add('hidden');
        return;
      }

      guestAddressBox.classList.add('hidden');
      addAddressBtn.classList.remove('hidden');
      const addresses = activeCust.addresses || [];

      if (!addresses.length) {
        selectedAddressId = null;
        addressesListEl.innerHTML = `
          <div class="border border-dashed border-zinc-300 bg-zinc-50 p-5 text-center">
            <p class="text-xs text-zinc-600">No saved addresses yet. Add your first delivery address below.</p>
          </div>
        `;
        return;
      }

      if (!addresses.some((a) => a._id === selectedAddressId)) {
        const def = addresses.find((a) => a.isDefault) || addresses[0];
        selectedAddressId = def._id;
      }

      const mainPhone = phoneInput.value.trim() || activeCust.phone;
      addressesListEl.innerHTML = addresses
        .map((addr) => {
          const isSelected = addr._id === selectedAddressId;
          const hasOwnPhone = Boolean(addr.phone && addr.phone.trim());
          const effectivePhone = hasOwnPhone ? addr.phone : mainPhone;

          return `
          <label class="block border p-4 cursor-pointer transition-colors ${
            isSelected ? 'border-zinc-950 bg-zinc-50' : 'border-zinc-200 hover:border-zinc-400 bg-white'
          }">
            <div class="flex items-start gap-3">
              <input type="radio" name="checkout-address" value="${addr._id}" ${
                isSelected ? 'checked' : ''
              } class="mt-1 accent-zinc-950" />
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-sm font-medium text-zinc-950">${UI.escapeHtml(addr.label)}</span>
                  ${
                    addr.isDefault
                      ? '<span class="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-zinc-950 text-white">Default</span>'
                      : ''
                  }
                </div>
                <p class="text-xs text-zinc-600 mt-1">${UI.escapeHtml(addr.fullAddress)}</p>
                <p class="text-xs text-zinc-500 mt-1.5">
                  Phone: ${
                    effectivePhone
                      ? `${UI.escapeHtml(effectivePhone)}${
                          !hasOwnPhone ? ' <span class="text-zinc-400">(using main account phone)</span>' : ''
                        }`
                      : '<span class="text-amber-800">Enter main phone number above</span>'
                  }
                </p>
              </div>
            </div>
          </label>
        `;
        })
        .join('');

      addressesListEl.querySelectorAll('input[name="checkout-address"]').forEach((radio) => {
        radio.addEventListener('change', (e) => {
          selectedAddressId = e.target.value;
          renderSavedAddresses();
        });
      });
    }

    if (addAddressBtn && customer) {
      addAddressBtn.addEventListener('click', () => {
        openAddressFormModal({
          customerId: customer._id,
          onSaved: (newAddr) => {
            if (newAddr) selectedAddressId = newAddr._id;
            renderSavedAddresses();
          },
        });
      });
    }

    phoneInput.addEventListener('input', () => {
      if (customer) renderSavedAddresses();
    });

    // Payment methods
    paymentContainer.innerHTML = cfg.paymentMethods
      .map(
        (pm, idx) => `
        <label class="flex items-start gap-3 border border-zinc-200 p-4 cursor-pointer hover:border-zinc-400 transition-colors">
          <input type="radio" name="checkout-payment" value="${UI.escapeHtml(pm.label)}" ${
            idx === 0 ? 'checked' : ''
          } class="mt-0.5 accent-zinc-950" />
          <div>
            <span class="text-sm font-medium text-zinc-950 block">${UI.escapeHtml(pm.label)}</span>
            <span class="text-xs text-zinc-500">${UI.escapeHtml(pm.description)}</span>
          </div>
        </label>
      `
      )
      .join('');

    // Order Items & Summary
    itemsSummaryEl.innerHTML = summary.items
      .map(
        ({ product, quantity }) => `
        <div class="flex items-center gap-3 py-3">
          <img src="${UI.resolvePath(product.img, assetBase)}" alt="${UI.escapeHtml(product.title)}"
            class="w-14 h-16 object-cover bg-[#F4F3F0] border border-zinc-200 shrink-0" />
          <div class="flex-1 min-w-0">
            <p class="text-xs font-medium text-zinc-950 truncate">${UI.escapeHtml(product.title)}</p>
            <p class="text-[11px] text-zinc-500 mt-0.5">Qty: ${quantity} &times; ${UI.formatCurrency(product.price)}</p>
          </div>
          <span class="text-xs font-medium text-zinc-950">${UI.formatCurrency(product.price * quantity)}</span>
        </div>
      `
      )
      .join('');

    totalsEl.innerHTML = `
      <div class="flex justify-between text-xs text-zinc-600">
        <span>Subtotal</span>
        <span class="text-zinc-950">${UI.formatCurrency(summary.subtotal)}</span>
      </div>
      <div class="flex justify-between text-xs text-zinc-600">
        <span>Shipping</span>
        <span class="text-zinc-950">${summary.shippingFee === 0 ? 'Complimentary' : UI.formatCurrency(summary.shippingFee)}</span>
      </div>
      <div class="flex justify-between text-base font-medium text-zinc-950 pt-3 border-t border-zinc-200">
        <span>Total</span>
        <span>${UI.formatCurrency(summary.total)}</span>
      </div>
    `;

    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const activeCust = Store.getActiveCustomer();
      let shippingAddress = null;

      if (activeCust) {
        shippingAddress = (activeCust.addresses || []).find((a) => a._id === selectedAddressId);
        if (!shippingAddress) {
          UI.showToast('Please add and select a delivery address.', 'error');
          return;
        }
      } else {
        const guestLabel = document.getElementById('guest-addr-label').value.trim() || 'Delivery';
        const guestFull = document.getElementById('guest-addr-full').value.trim();
        const guestPhone = document.getElementById('guest-addr-phone').value.trim();
        if (!guestFull) {
          UI.showToast('Please enter a full delivery address.', 'error');
          return;
        }
        shippingAddress = { label: guestLabel, fullAddress: guestFull, phone: guestPhone };
      }

      const paymentRadio = document.querySelector('input[name="checkout-payment"]:checked');
      const res = Store.placeOrder({
        customerName: nameInput.value,
        customerEmail: emailInput.value,
        phone: phoneInput.value,
        address: shippingAddress,
        paymentMethod: paymentRadio ? paymentRadio.value : 'Cash on Delivery',
      });

      if (!res.ok) {
        UI.showToast(res.error, 'error');
        return;
      }

      window.location.href = `order-details.html?id=${encodeURIComponent(res.order._id)}&placed=1`;
    });

    renderSavedAddresses();
    UI.refreshIcons();
  }

  // ---------------- Page: Login & Register ----------------
  function initLoginPage() {
    const form = document.getElementById('login-form');
    const errorEl = document.getElementById('login-error');

    document.querySelectorAll('[data-demo-login]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('login-email').value = btn.getAttribute('data-demo-login');
        document.getElementById('login-password').value = 'demo-password';
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      if (!password) {
        errorEl.textContent = 'Please enter a password to continue.';
        errorEl.classList.remove('hidden');
        return;
      }
      const res = Store.loginDemo(email);
      if (!res.ok) {
        errorEl.textContent = res.error;
        errorEl.classList.remove('hidden');
        return;
      }
      window.location.href = 'profile.html';
    });
  }

  function initRegisterPage() {
    const form = document.getElementById('register-form');
    const errorEl = document.getElementById('register-error');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Strictly Name, Email, Password ONLY
      const res = Store.registerDemo({
        name: document.getElementById('register-name').value,
        email: document.getElementById('register-email').value,
        password: document.getElementById('register-password').value,
      });
      if (!res.ok) {
        errorEl.textContent = res.error;
        errorEl.classList.remove('hidden');
        return;
      }
      window.location.href = 'profile.html';
    });
  }

  // ---------------- Page: Customer Profile ----------------
  function initProfilePage() {
    const customer = Store.getActiveCustomer();
    const root = document.getElementById('profile-root');

    if (!customer) {
      root.innerHTML = `
        <div class="border border-zinc-200 bg-zinc-50 p-12 text-center max-w-lg mx-auto my-8">
          <h1 class="text-lg font-medium text-zinc-950">Sign In to Your CLOTH Account</h1>
          <p class="text-xs text-zinc-500 mt-2">Access your saved addresses, phone settings, and order history.</p>
          <div class="mt-6 flex justify-center gap-3">
            <a href="login.html" class="cloth-btn-primary">Sign In</a>
            <a href="register.html" class="cloth-btn-secondary">Create Account</a>
          </div>
        </div>
      `;
      return;
    }

    function renderProfile() {
      const cust = Store.getActiveCustomer();
      const orders = Store.getOrders({ customerId: cust._id });
      const addresses = cust.addresses || [];

      document.getElementById('profile-header-name').textContent = cust.name;
      document.getElementById('profile-header-email').textContent = cust.email;
      document.getElementById('profile-name').value = cust.name || '';
      document.getElementById('profile-email').value = cust.email || '';
      document.getElementById('profile-phone').value = cust.phone || '';

      const addrContainer = document.getElementById('profile-addresses-grid');
      if (!addresses.length) {
        addrContainer.innerHTML = `
          <div class="col-span-full border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
            <p class="text-xs text-zinc-600">You have not saved any delivery addresses yet.</p>
            <p class="text-[11px] text-zinc-400 mt-1">Your first saved address will automatically become your default address.</p>
          </div>
        `;
      } else {
        addrContainer.innerHTML = addresses
          .map((addr) => {
            const effectivePhone = Store.resolveAddressPhone(addr, cust);
            const isFallback = !addr.phone && Boolean(cust.phone);
            return `
            <div class="border ${addr.isDefault ? 'border-zinc-950 bg-zinc-50/70' : 'border-zinc-200 bg-white'} p-5 flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-medium text-zinc-950">${UI.escapeHtml(addr.label)}</span>
                  ${
                    addr.isDefault
                      ? '<span class="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-zinc-950 text-white">Default</span>'
                      : ''
                  }
                </div>
                <p class="text-xs text-zinc-600 mt-2 leading-relaxed">${UI.escapeHtml(addr.fullAddress)}</p>
                <p class="text-xs text-zinc-500 mt-2">
                  Phone: ${
                    effectivePhone
                      ? `${UI.escapeHtml(effectivePhone)}${isFallback ? ' <span class="text-zinc-400">(main phone)</span>' : ''}`
                      : '<span class="text-zinc-400">Not specified</span>'
                  }
                </p>
              </div>
              <div class="pt-3 border-t border-zinc-200 flex items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-3">
                  <button type="button" data-addr-edit="${addr._id}" class="text-zinc-700 hover:text-zinc-950 underline underline-offset-4">Edit</button>
                  <button type="button" data-addr-delete="${addr._id}" class="text-rose-800 hover:text-rose-950">Delete</button>
                </div>
                ${
                  !addr.isDefault
                    ? `<button type="button" data-addr-default="${addr._id}" class="text-zinc-950 font-medium hover:underline underline-offset-4">Set Default</button>`
                    : ''
                }
              </div>
            </div>
          `;
          })
          .join('');
      }

      addrContainer.querySelectorAll('[data-addr-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = addresses.find((a) => a._id === btn.getAttribute('data-addr-edit'));
          if (target) {
            openAddressFormModal({
              customerId: cust._id,
              existingAddress: target,
              onSaved: renderProfile,
            });
          }
        });
      });

      addrContainer.querySelectorAll('[data-addr-default]').forEach((btn) => {
        btn.addEventListener('click', () => {
          Store.setDefaultAddress(cust._id, btn.getAttribute('data-addr-default'));
          UI.showToast('Default delivery address updated.');
          renderProfile();
        });
      });

      addrContainer.querySelectorAll('[data-addr-delete]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-addr-delete');
          UI.openConfirmDialog({
            title: 'Remove Saved Address',
            message: 'Are you sure you want to remove this address from your profile?',
            confirmText: 'Remove Address',
            danger: true,
            onConfirm: () => {
              Store.deleteAddress(cust._id, id);
              UI.showToast('Address removed.');
              renderProfile();
            },
          });
        });
      });

      const ordersList = document.getElementById('profile-orders-list');
      if (!orders.length) {
        ordersList.innerHTML = `<p class="text-xs text-zinc-500 py-4">No orders placed under this account yet.</p>`;
      } else {
        ordersList.innerHTML = orders
          .slice(0, 4)
          .map(
            (o) => `
            <div class="py-4 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 last:border-b-0">
              <div>
                <p class="text-sm font-medium text-zinc-950">${UI.escapeHtml(o._id)}</p>
                <p class="text-xs text-zinc-500 mt-0.5">${UI.formatDate(o.date)} &middot; ${o.items.length} ${o.items.length === 1 ? 'item' : 'items'}</p>
              </div>
              <div class="flex items-center gap-4">
                ${UI.renderOrderStatusBadge(o.status)}
                <span class="text-sm font-medium text-zinc-950">${UI.formatCurrency(o.total)}</span>
                <a href="order-details.html?id=${encodeURIComponent(o._id)}" class="text-xs uppercase tracking-wider underline underline-offset-4 text-zinc-700 hover:text-zinc-950">View</a>
              </div>
            </div>
          `
          )
          .join('');
      }

      UI.refreshIcons();
    }

    document.getElementById('profile-info-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const res = Store.updateCustomerProfile(customer._id, {
        name: document.getElementById('profile-name').value,
        email: document.getElementById('profile-email').value,
        phone: document.getElementById('profile-phone').value,
      });
      if (res.ok) {
        UI.showToast('Profile information updated.');
        renderHeader('profile');
        renderProfile();
      } else {
        UI.showToast(res.error, 'error');
      }
    });

    document.getElementById('profile-add-address-btn').addEventListener('click', () => {
      openAddressFormModal({
        customerId: customer._id,
        onSaved: renderProfile,
      });
    });

    document.getElementById('profile-logout-btn').addEventListener('click', () => {
      Store.logoutDemo();
      window.location.href = 'login.html';
    });

    document.getElementById('profile-reset-demo-btn').addEventListener('click', () => {
      UI.openConfirmDialog({
        title: 'Reset Demo Session Data',
        message: 'Restore initial products, orders, addresses, and cart items to their default demo state?',
        confirmText: 'Reset Demo Data',
        onConfirm: () => {
          Store.resetDemoData();
          window.location.reload();
        },
      });
    });

    renderProfile();
  }

  // ---------------- Page: Orders History ----------------
  function initOrdersPage() {
    const customer = Store.getActiveCustomer();
    const orders = customer ? Store.getOrders({ customerId: customer._id }) : Store.getOrders();
    const tbody = document.getElementById('orders-table-body');
    const subtitle = document.getElementById('orders-page-subtitle');

    if (subtitle) {
      subtitle.textContent = customer
        ? `Showing order history for ${customer.name} (${customer.email}).`
        : 'Showing recent demo orders (sign in to filter by your personal account).';
    }

    if (!orders.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center py-12 text-xs text-zinc-500">
            No orders found. <a href="shop.html" class="underline text-zinc-950">Explore the collection</a>.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = orders
      .map(
        (o) => `
        <tr>
          <td class="font-medium text-zinc-950">${UI.escapeHtml(o._id)}</td>
          <td class="text-zinc-600">${UI.formatDate(o.date)}</td>
          <td class="text-zinc-950 font-medium">${UI.formatCurrency(o.total)}</td>
          <td>${UI.renderOrderStatusBadge(o.status)}</td>
          <td class="text-right">
            <a href="order-details.html?id=${encodeURIComponent(o._id)}"
              class="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-zinc-800 hover:text-zinc-950 underline underline-offset-4">
              View Details
            </a>
          </td>
        </tr>
      `
      )
      .join('');
  }

  // ---------------- Page: Order Details ----------------
  function initOrderDetailsPage() {
    const { assetBase } = getDepthConfig();
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const placed = params.get('placed') === '1';
    const order = id ? Store.getOrderById(id) : Store.getOrders()[0];
    const container = document.getElementById('order-details-container');

    if (!order) {
      container.innerHTML = `
        <div class="border border-zinc-200 bg-zinc-50 p-12 text-center">
          <h1 class="text-lg font-medium text-zinc-950">Order Not Found</h1>
          <a href="orders.html" class="cloth-btn-primary mt-6">Back to Orders</a>
        </div>
      `;
      return;
    }

    const statusCfg = Store.getOrderStatusConfig();
    const timelineSteps = statusCfg.defaultTimelineOrder;
    const currentIdx = timelineSteps.indexOf(order.status);

    container.innerHTML = `
      ${
        placed
          ? `<div class="mb-8 border border-emerald-200 bg-emerald-50 px-5 py-4 flex items-start gap-3">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-800 shrink-0 mt-0.5"></i>
              <div>
                <p class="text-sm font-medium text-emerald-950">Order ${UI.escapeHtml(order._id)} Recorded (Demo Session)</p>
                <p class="text-xs text-emerald-800 mt-0.5">Your order has been stored in your browser session and is visible in the Admin Dashboard.</p>
              </div>
            </div>`
          : ''
      }

      <div class="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-zinc-200">
        <div>
          <p class="text-xs uppercase tracking-[0.14em] text-zinc-500">Order Reference</p>
          <h1 class="font-editorial text-3xl text-zinc-950 mt-1">${UI.escapeHtml(order._id)}</h1>
          <p class="text-xs text-zinc-500 mt-1">Placed on ${UI.formatDate(order.date, true)} &middot; ${UI.escapeHtml(order.paymentMethod)}</p>
        </div>
        <div class="flex items-center gap-3">
          ${UI.renderOrderStatusBadge(order.status)}
        </div>
      </div>

      <!-- Configurable Status Timeline -->
      <div class="my-8 border border-zinc-200 bg-zinc-50 p-6">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
          <h2 class="text-xs font-medium uppercase tracking-[0.14em] text-zinc-950">Status Timeline</h2>
          <span class="text-[11px] text-zinc-500">${UI.escapeHtml(statusCfg.configurableNote)}</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
          ${timelineSteps
            .map((key, idx) => {
              const meta = statusCfg.labels[key] || { label: key };
              const reached = currentIdx >= 0 && idx <= currentIdx;
              const isCurrent = order.status === key;
              return `
              <div class="border p-3 ${
                isCurrent
                  ? 'border-zinc-950 bg-white'
                  : reached
                  ? 'border-zinc-300 bg-white'
                  : 'border-zinc-200 bg-zinc-100/60 opacity-65'
              }">
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-[10px] uppercase tracking-wider text-zinc-400">0${idx + 1}</span>
                  ${
                    reached
                      ? '<i data-lucide="check" class="w-3.5 h-3.5 text-zinc-950"></i>'
                      : '<span class="w-2 h-2 rounded-full bg-zinc-300"></span>'
                  }
                </div>
                <p class="text-xs font-medium text-zinc-950">${UI.escapeHtml(meta.label)}</p>
              </div>
            `;
            })
            .join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Items -->
        <div class="lg:col-span-8">
          <h2 class="text-xs font-medium uppercase tracking-[0.14em] text-zinc-950 mb-4">Ordered Pieces</h2>
          <div class="border border-zinc-200 divide-y divide-zinc-200">
            ${order.items
              .map(
                (item) => `
              <div class="p-4 flex items-center gap-4">
                <img src="${UI.resolvePath(item.img, assetBase)}" alt="${UI.escapeHtml(item.title)}"
                  class="w-16 h-20 object-cover bg-[#F4F3F0] border border-zinc-200 shrink-0" />
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-zinc-950">${UI.escapeHtml(item.title)}</p>
                  <p class="text-xs text-zinc-500 mt-1">Qty: ${item.quantity} &times; ${UI.formatCurrency(item.price)}</p>
                </div>
                <p class="text-sm font-medium text-zinc-950">${UI.formatCurrency(item.price * item.quantity)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Customer, Shipping & Total -->
        <div class="lg:col-span-4 space-y-6">
          <div class="border border-zinc-200 p-5 space-y-4">
            <h3 class="text-xs font-medium uppercase tracking-[0.14em] text-zinc-950 pb-3 border-b border-zinc-200">Customer & Delivery</h3>
            <div>
              <p class="text-[11px] uppercase tracking-wider text-zinc-400">Customer</p>
              <p class="text-sm text-zinc-950 mt-0.5">${UI.escapeHtml(order.customerName)}</p>
              <p class="text-xs text-zinc-500">${UI.escapeHtml(order.customerEmail)}</p>
              <p class="text-xs text-zinc-500">${UI.escapeHtml(order.customerPhone)}</p>
            </div>
            <div class="pt-3 border-t border-zinc-100">
              <p class="text-[11px] uppercase tracking-wider text-zinc-400">Shipping Address (${UI.escapeHtml(order.shippingAddress.label)})</p>
              <p class="text-xs text-zinc-700 mt-1 leading-relaxed">${UI.escapeHtml(order.shippingAddress.fullAddress)}</p>
              <p class="text-xs text-zinc-500 mt-1">Delivery Phone: ${UI.escapeHtml(order.shippingAddress.phone)}</p>
            </div>
          </div>

          <div class="border border-zinc-200 bg-zinc-50 p-5 space-y-2.5 text-sm">
            <div class="flex justify-between text-zinc-600">
              <span>Subtotal</span>
              <span>${UI.formatCurrency(order.subtotal)}</span>
            </div>
            <div class="flex justify-between text-zinc-600">
              <span>Shipping</span>
              <span>${order.shippingFee === 0 ? 'Complimentary' : UI.formatCurrency(order.shippingFee)}</span>
            </div>
            <div class="flex justify-between font-medium text-zinc-950 pt-3 border-t border-zinc-200 text-base">
              <span>Total</span>
              <span>${UI.formatCurrency(order.total)}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    UI.refreshIcons();
  }

  // ---------------- Page: About Us ----------------
  function initAboutPage() {
    const content = Store.getWebsiteContent().aboutUs;
    const sectionsEl = document.getElementById('about-sections');
    if (sectionsEl) {
      sectionsEl.innerHTML = content.sections
        .map(
          (sec, idx) => `
          <div class="border-t border-zinc-200 pt-6">
            <span class="text-[11px] uppercase tracking-[0.14em] text-zinc-400">0${idx + 1}</span>
            <h2 class="font-editorial text-2xl text-zinc-950 mt-1">${UI.escapeHtml(sec.heading)}</h2>
            <p class="text-sm text-zinc-600 leading-relaxed mt-3">${UI.escapeHtml(sec.body)}</p>
          </div>
        `
        )
        .join('');
    }
  }

  // ---------------- Page: Contact Us ----------------
  function initContactPage() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    const cfg = Store.getConfig();

    const emailDisplay = document.getElementById('contact-support-email');
    const studioDisplay = document.getElementById('contact-studio-address');
    if (emailDisplay) emailDisplay.textContent = cfg.supportEmail;
    if (studioDisplay) studioDisplay.textContent = cfg.studioLocation;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = Store.addContactMessage({
        senderName: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value,
      });

      if (!res.ok) {
        UI.showToast(res.error, 'error');
        return;
      }

      form.reset();
      feedback.classList.remove('hidden');
      UI.showToast('Message recorded in demo inbox.');
    });
  }

  // ---------------- Page: Policies ----------------
  function initPolicyPage() {
    const policyKey = document.body.dataset.policy;
    const policies = Store.getWebsiteContent().policies;
    const policy = policies[policyKey];
    const target = document.getElementById('policy-content-root');
    if (!policy || !target) return;

    target.innerHTML = `
      <p class="text-xs uppercase tracking-[0.14em] text-zinc-400">CLOTH Legal &amp; Client Care &middot; Updated ${UI.escapeHtml(policy.updatedAt)}</p>
      <h1 class="font-editorial text-4xl text-zinc-950 mt-2 mb-8">${UI.escapeHtml(policy.title)}</h1>
      <div class="space-y-8 border-t border-zinc-200 pt-8">
        ${policy.sections
          .map(
            (s) => `
          <section>
            <h2 class="text-sm font-medium uppercase tracking-[0.12em] text-zinc-950">${UI.escapeHtml(s.heading)}</h2>
            <p class="text-sm text-zinc-600 leading-relaxed mt-2.5">${UI.escapeHtml(s.body)}</p>
          </section>
        `
          )
          .join('')}
      </div>
    `;
  }

  // ---------------- Boot ----------------
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page || '';
    const activeNav = document.body.dataset.nav || '';

    renderHeader(activeNav);
    renderFooter();

    switch (page) {
      case 'home':
        initHomePage();
        break;
      case 'shop':
        initShopPage();
        break;
      case 'product-details':
        initProductDetailsPage();
        break;
      case 'cart':
        initCartPage();
        break;
      case 'checkout':
        initCheckoutPage();
        break;
      case 'login':
        initLoginPage();
        break;
      case 'register':
        initRegisterPage();
        break;
      case 'profile':
        initProfilePage();
        break;
      case 'orders':
        initOrdersPage();
        break;
      case 'order-details':
        initOrderDetailsPage();
        break;
      case 'about':
        initAboutPage();
        break;
      case 'contact':
        initContactPage();
        break;
      case 'policy':
        initPolicyPage();
        break;
      default:
        break;
    }

    UI.refreshIcons();
  });
})();
