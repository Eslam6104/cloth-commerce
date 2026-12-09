/**
 * CLOTH — Admin Dashboard Controller
 * Implements unified sidebar navigation, Operations Center (Home), and all 8 management modules.
 */

(function () {
  const Store = window.ClothStore;
  const UI = window.ClothUI;
  const ASSET_BASE = '../';

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', icon: 'layout-dashboard', href: 'index.html' },
    { id: 'products', label: 'Products', icon: 'shirt', href: 'products.html' },
    { id: 'categories', label: 'Categories', icon: 'layers', href: 'categories.html' },
    { id: 'orders', label: 'Orders', icon: 'shopping-bag', href: 'orders.html' },
    { id: 'customers', label: 'Customers', icon: 'users', href: 'customers.html' },
    { id: 'testimonials', label: 'Testimonials', icon: 'message-square-quote', href: 'testimonials.html' },
    { id: 'messages', label: 'Contact Messages', icon: 'mail', href: 'messages.html' },
    { id: 'website-content', label: 'Website Content & Policies', icon: 'file-text', href: 'website-content.html' },
    { id: 'settings', label: 'Settings', icon: 'settings', href: 'settings.html' },
  ];

  function renderAdminShell(activeId, pageTitle) {
    const sidebarMount = document.getElementById('admin-sidebar-mount');
    const topbarMount = document.getElementById('admin-topbar-mount');
    const metrics = Store.getStoreMetrics();

    const badgeCounts = {
      orders: metrics.newOrdersCount,
      testimonials: metrics.pendingTestimonialsCount,
      messages: metrics.unreadMessagesCount,
    };

    const renderNavLinks = () =>
      NAV_ITEMS.map((item) => {
        const isActive = item.id === activeId;
        const count = badgeCounts[item.id] || 0;
        return `
          <a href="${item.href}"
            class="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs tracking-wide transition-colors border-l-2 ${
              isActive
                ? 'border-zinc-950 bg-zinc-100 text-zinc-950 font-medium'
                : 'border-transparent text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50'
            }">
            <span class="flex items-center gap-3 min-w-0">
              <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
              <span class="truncate">${UI.escapeHtml(item.label)}</span>
            </span>
            ${
              count > 0
                ? `<span class="px-1.5 py-0.5 text-[10px] font-medium bg-zinc-950 text-white rounded-sm">${count}</span>`
                : ''
            }
          </a>
        `;
      }).join('');

    if (sidebarMount) {
      sidebarMount.innerHTML = `
        <!-- Desktop Fixed Sidebar -->
        <aside class="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-zinc-200 z-30">
          <div class="h-16 px-6 flex items-center justify-between border-b border-zinc-200">
            <a href="index.html" class="flex items-center gap-2">
              <span class="text-base font-semibold tracking-[0.34em] uppercase text-zinc-950">CLOTH</span>
            </a>
            <span class="text-[10px] uppercase tracking-widest text-zinc-400 border border-zinc-200 px-1.5 py-0.5">Admin</span>
          </div>
          <nav class="flex-1 py-5 px-3 space-y-1 overflow-y-auto" aria-label="Admin Navigation">
            ${renderNavLinks()}
          </nav>
          <div class="p-4 border-t border-zinc-200 bg-zinc-50">
            <a href="../storefront/index.html"
              class="flex items-center justify-between text-xs text-zinc-700 hover:text-zinc-950 py-1.5">
              <span>View Storefront</span>
              <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
            </a>
          </div>
        </aside>

        <!-- Mobile Sidebar Drawer -->
        <div id="admin-mobile-drawer" class="fixed inset-0 z-50 hidden lg:hidden">
          <div id="admin-mobile-backdrop" class="fixed inset-0 bg-black/40"></div>
          <aside class="relative w-72 max-w-[85vw] h-full bg-white border-r border-zinc-200 flex flex-col">
            <div class="h-16 px-5 flex items-center justify-between border-b border-zinc-200">
              <span class="text-base font-semibold tracking-[0.34em] uppercase text-zinc-950">CLOTH</span>
              <button type="button" id="admin-mobile-close" aria-label="Close sidebar" class="p-1 text-zinc-500 hover:text-zinc-950">
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>
            <nav class="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
              ${renderNavLinks()}
            </nav>
            <div class="p-4 border-t border-zinc-200 bg-zinc-50">
              <a href="../storefront/index.html" class="flex items-center justify-between text-xs text-zinc-700 hover:text-zinc-950">
                <span>View Storefront</span>
                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          </aside>
        </div>
      `;
    }

    if (topbarMount) {
      topbarMount.innerHTML = `
        <header class="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-sm border-b border-zinc-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <button type="button" id="admin-mobile-open" aria-label="Open sidebar"
              class="lg:hidden p-2 -ml-2 text-zinc-700 hover:text-zinc-950">
              <i data-lucide="menu" class="w-5 h-5"></i>
            </button>
            <div>
              <h1 class="text-sm sm:text-base font-medium tracking-tight text-zinc-950">${UI.escapeHtml(pageTitle)}</h1>
            </div>
          </div>

          <div class="flex items-center gap-3 sm:gap-4">
            <span class="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-zinc-500 bg-zinc-100 border border-zinc-200 px-2.5 py-1">
              <span class="w-1.5 h-1.5 rounded-full bg-zinc-700"></span>
              Demo Mode
            </span>
            <a href="../storefront/index.html"
              class="text-xs uppercase tracking-wider text-zinc-700 hover:text-zinc-950 underline underline-offset-4">
              Storefront
            </a>
          </div>
        </header>
      `;
    }

    const drawer = document.getElementById('admin-mobile-drawer');
    const openBtn = document.getElementById('admin-mobile-open');
    const closeBtn = document.getElementById('admin-mobile-close');
    const backdrop = document.getElementById('admin-mobile-backdrop');

    if (openBtn && drawer) {
      openBtn.addEventListener('click', () => {
        drawer.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    }
    const closeDrawer = () => {
      if (drawer) drawer.classList.add('hidden');
      document.body.style.overflow = '';
    };
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    UI.refreshIcons();
  }

  // Shared Order Details Modal (used on Home & Orders page)
  function openOrderDetailsModal(orderId) {
    const order = Store.getOrderById(orderId);
    if (!order) return;

    const perms = Store.getPermissions();
    const statusCfg = Store.getOrderStatusConfig();

    UI.openModal({
      title: `Order ${order._id}`,
      subtitle: `Placed on ${UI.formatDate(order.date, true)} · ${order.paymentMethod}`,
      maxWidth: 'max-w-2xl',
      bodyHtml: `
        <div class="space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200">
            <div class="flex items-center gap-2.5">
              <span class="text-xs uppercase tracking-wider text-zinc-500">Current Status:</span>
              ${UI.renderOrderStatusBadge(order.status)}
            </div>
            ${
              !perms.canManageOrderStatus
                ? `<span class="text-[11px] text-zinc-500 bg-zinc-100 border border-zinc-200 px-2.5 py-1">Status workflow awaits backend configuration</span>`
                : ''
            }
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div class="border border-zinc-200 p-4">
              <p class="text-[11px] uppercase tracking-wider text-zinc-400 mb-2">Customer Information</p>
              <p class="text-sm font-medium text-zinc-950">${UI.escapeHtml(order.customerName)}</p>
              <p class="text-xs text-zinc-600 mt-0.5">${UI.escapeHtml(order.customerEmail)}</p>
              <p class="text-xs text-zinc-600 mt-0.5">${UI.escapeHtml(order.customerPhone)}</p>
            </div>
            <div class="border border-zinc-200 p-4">
              <p class="text-[11px] uppercase tracking-wider text-zinc-400 mb-2">Shipping Address (${UI.escapeHtml(order.shippingAddress.label)})</p>
              <p class="text-xs text-zinc-700 leading-relaxed">${UI.escapeHtml(order.shippingAddress.fullAddress)}</p>
              <p class="text-xs text-zinc-500 mt-1.5">Phone: ${UI.escapeHtml(order.shippingAddress.phone)}</p>
            </div>
          </div>

          <div>
            <p class="text-[11px] uppercase tracking-wider text-zinc-400 mb-2.5">Order Items</p>
            <div class="border border-zinc-200 divide-y divide-zinc-200">
              ${order.items
                .map(
                  (item) => `
                <div class="p-3.5 flex items-center gap-3.5">
                  <img src="${UI.resolvePath(item.img, ASSET_BASE)}" alt="${UI.escapeHtml(item.title)}"
                    class="w-12 h-14 object-cover bg-[#F4F3F0] border border-zinc-200 shrink-0" />
                  <div class="flex-1 min-w-0">
                    <p class="text-xs font-medium text-zinc-950">${UI.escapeHtml(item.title)}</p>
                    <p class="text-[11px] text-zinc-500 mt-0.5">Qty: ${item.quantity} &times; ${UI.formatCurrency(item.price)}</p>
                  </div>
                  <span class="text-xs font-medium text-zinc-950">${UI.formatCurrency(item.price * item.quantity)}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="border border-zinc-200 bg-zinc-50 p-4 space-y-2 text-xs">
            <div class="flex justify-between text-zinc-600">
              <span>Subtotal</span>
              <span>${UI.formatCurrency(order.subtotal)}</span>
            </div>
            <div class="flex justify-between text-zinc-600">
              <span>Shipping Fee</span>
              <span>${order.shippingFee === 0 ? 'Complimentary' : UI.formatCurrency(order.shippingFee)}</span>
            </div>
            <div class="flex justify-between text-sm font-medium text-zinc-950 pt-2 border-t border-zinc-200">
              <span>Order Total</span>
              <span>${UI.formatCurrency(order.total)}</span>
            </div>
          </div>
          <p class="text-[11px] text-zinc-400">${UI.escapeHtml(statusCfg.configurableNote)}</p>
        </div>
      `,
      footerHtml: `<button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Close</button>`,
    });
  }

  // ---------------- Page 1: Home — Operations Center ----------------
  function initAdminHome() {
    const metrics = Store.getStoreMetrics();
    const orders = Store.getOrders().slice(0, 5);
    const testimonials = Store.getTestimonials().slice(0, 3);
    const messages = Store.getContactMessages().slice(0, 3);
    const bestSellers = Store.getProducts({ includeDeleted: false })
      .filter((p) => p.isBestSeller)
      .slice(0, 4);

    // A. Pending Actions (3 prominent cards)
    const pendingEl = document.getElementById('home-pending-actions');
    if (pendingEl) {
      const cards = [
        {
          title: 'New Orders',
          count: metrics.newOrdersCount,
          desc: 'Newly received orders awaiting store review.',
          cta: 'View Orders',
          href: 'orders.html?status=new',
          icon: 'shopping-bag',
        },
        {
          title: 'Pending Testimonials',
          count: metrics.pendingTestimonialsCount,
          desc: 'Client product reviews waiting for approval or rejection.',
          cta: 'Review Testimonials',
          href: 'testimonials.html?status=pending',
          icon: 'message-square-quote',
        },
        {
          title: 'Pending Contact Messages',
          count: metrics.unreadMessagesCount,
          desc: 'Unread customer inquiries in the store inbox.',
          cta: 'View Messages',
          href: 'messages.html?filter=unread',
          icon: 'mail',
        },
      ];

      pendingEl.innerHTML = cards
        .map(
          (c) => `
          <div class="border border-zinc-900 bg-white p-6 flex flex-col justify-between gap-5 shadow-[0_1px_0_0_rgba(17,17,17,0.04)]">
            <div class="flex items-start justify-between gap-4">
              <div>
                <p class="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500">${UI.escapeHtml(c.title)}</p>
                <p class="font-editorial text-4xl sm:text-5xl text-zinc-950 mt-2">${c.count}</p>
              </div>
              <div class="w-10 h-10 border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-900">
                <i data-lucide="${c.icon}" class="w-4 h-4"></i>
              </div>
            </div>
            <p class="text-xs text-zinc-600 leading-relaxed">${UI.escapeHtml(c.desc)}</p>
            <div>
              <a href="${c.href}" class="cloth-btn-primary w-full !py-2.5 !text-[11px]">
                ${UI.escapeHtml(c.cta)}
                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          </div>
        `
        )
        .join('');
    }

    // C. Store Statistics
    const statsEl = document.getElementById('home-store-stats');
    if (statsEl) {
      const stats = [
        { label: 'Total Orders', value: metrics.totalOrders },
        { label: 'Total Customers', value: metrics.totalCustomers },
        { label: 'Total Products', value: metrics.totalProducts },
        { label: 'Total Revenue', value: UI.formatCurrency(metrics.totalRevenue) },
      ];
      statsEl.innerHTML = stats
        .map(
          (s) => `
          <div class="border border-zinc-200 bg-white p-5">
            <p class="text-[11px] uppercase tracking-[0.14em] text-zinc-400">${UI.escapeHtml(s.label)}</p>
            <p class="text-2xl font-medium text-zinc-950 mt-2">${UI.escapeHtml(s.value)}</p>
          </div>
        `
        )
        .join('');
    }

    // B. Recent Orders Table
    const recentOrdersBody = document.getElementById('home-recent-orders-body');
    if (recentOrdersBody) {
      recentOrdersBody.innerHTML = orders
        .map(
          (o) => `
          <tr>
            <td class="font-medium text-zinc-950">${UI.escapeHtml(o._id)}</td>
            <td class="text-zinc-700">${UI.escapeHtml(o.customerName)}</td>
            <td class="text-zinc-500">${UI.formatDate(o.date)}</td>
            <td class="font-medium text-zinc-950">${UI.formatCurrency(o.total)}</td>
            <td>${UI.renderOrderStatusBadge(o.status)}</td>
            <td class="text-right">
              <button type="button" data-view-order="${UI.escapeHtml(o._id)}"
                class="text-xs uppercase tracking-wider text-zinc-700 hover:text-zinc-950 underline underline-offset-4">
                View Details
              </button>
            </td>
          </tr>
        `
        )
        .join('');

      recentOrdersBody.querySelectorAll('[data-view-order]').forEach((btn) => {
        btn.addEventListener('click', () => openOrderDetailsModal(btn.getAttribute('data-view-order')));
      });
    }

    // D. Recent Activity Summaries
    const latestTestEl = document.getElementById('home-activity-testimonials');
    if (latestTestEl) {
      latestTestEl.innerHTML = testimonials
        .map(
          (t) => `
          <div class="py-3 border-b border-zinc-100 last:border-b-0 flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="text-xs font-medium text-zinc-950 truncate">${UI.escapeHtml(t.customerName)} &middot; ${t.rating}/5</p>
              <p class="text-xs text-zinc-500 truncate mt-0.5">${UI.escapeHtml(t.content)}</p>
            </div>
            <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 border shrink-0 ${
              t.status === 'pending'
                ? 'border-amber-200 bg-amber-50 text-amber-900'
                : t.status === 'approved'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-rose-200 bg-rose-50 text-rose-900'
            }">${UI.escapeHtml(t.status)}</span>
          </div>
        `
        )
        .join('');
    }

    const latestMsgEl = document.getElementById('home-activity-messages');
    if (latestMsgEl) {
      latestMsgEl.innerHTML = messages
        .map(
          (m) => `
          <div class="py-3 border-b border-zinc-100 last:border-b-0 flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="text-xs font-medium text-zinc-950 truncate">${UI.escapeHtml(m.senderName)}</p>
              <p class="text-xs text-zinc-500 truncate mt-0.5">${UI.escapeHtml(m.subject)}</p>
            </div>
            <span class="text-[10px] uppercase tracking-wider px-2 py-0.5 border shrink-0 ${
              !m.isRead
                ? 'border-zinc-950 bg-zinc-950 text-white'
                : 'border-zinc-200 bg-zinc-50 text-zinc-500'
            }">${m.isRead ? 'Read' : 'Unread'}</span>
          </div>
        `
        )
        .join('');
    }

    const bestEl = document.getElementById('home-activity-bestsellers');
    if (bestEl) {
      bestEl.innerHTML = bestSellers
        .map(
          (p) => `
          <div class="py-2.5 border-b border-zinc-100 last:border-b-0 flex items-center gap-3">
            <img src="${UI.resolvePath(p.img, ASSET_BASE)}" alt="${UI.escapeHtml(p.title)}"
              class="w-10 h-12 object-cover bg-[#F4F3F0] border border-zinc-200 shrink-0" />
            <div class="flex-1 min-w-0">
              <p class="text-xs font-medium text-zinc-950 truncate">${UI.escapeHtml(p.title)}</p>
              <p class="text-[11px] text-zinc-500">${UI.escapeHtml(p.category)} &middot; ${p.stock} in stock</p>
            </div>
            <span class="text-xs font-medium text-zinc-950">${UI.formatCurrency(p.price)}</span>
          </div>
        `
        )
        .join('');
    }

    UI.refreshIcons();
  }

  // ---------------- Page 2: Products Management ----------------
  const STUDIO_IMAGE_PRESETS = [
    { label: 'Double-Breasted Wool Overcoat', path: 'assets/images/prod-overcoat.jpg' },
    { label: 'Structured Ivory Blazer', path: 'assets/images/prod-blazer.jpg' },
    { label: 'Oatmeal Cashmere Crewneck', path: 'assets/images/prod-cashmere-knit.jpg' },
    { label: 'Wide-Leg Wool Trousers', path: 'assets/images/prod-trousers.jpg' },
    { label: 'Minimal Poplin Overshirt', path: 'assets/images/prod-overshirt.jpg' },
    { label: 'Sand Gabardine Trench', path: 'assets/images/prod-trench.jpg' },
    { label: 'Heather Merino Cardigan', path: 'assets/images/prod-merino-cardigan.jpg' },
    { label: 'Matte Calfskin Tote', path: 'assets/images/prod-tote.jpg' },
    { label: 'Gallery Tailored Coat', path: 'assets/images/banner-atelier.jpg' },
    { label: 'Fine-Gauge Ivory Turtleneck', path: 'assets/images/prod-turtleneck.jpg' },
    { label: 'Brushed Alpaca Knit Wrap', path: 'assets/images/prod-scarf.jpg' },
  ];

  function slugify(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  function openProductFormModal({ existingProduct = null, onSaved }) {
    const isEdit = Boolean(existingProduct);
    const categories = Store.getCategories();
    const initialCat = isEdit ? existingProduct.category : (categories[0] ? categories[0].name : 'Uncategorized');
    const initialImg = isEdit ? existingProduct.img : STUDIO_IMAGE_PRESETS[0].path;

    const modal = UI.openModal({
      title: isEdit ? 'Edit Product' : 'Add New Product',
      subtitle: 'Single-image edition without size or color variants. Updates reflect immediately on the storefront.',
      maxWidth: 'max-w-2xl',
      bodyHtml: `
        <form id="admin-product-form" class="space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <!-- Image Preview & Selector -->
            <div class="sm:col-span-4 space-y-2.5">
              <div class="aspect-[3/4] bg-[#F4F3F0] border border-zinc-200 overflow-hidden">
                <img id="pf-img-preview" src="${UI.resolvePath(initialImg, ASSET_BASE)}" alt="Product preview"
                  class="w-full h-full object-cover" />
              </div>
              <div>
                <label for="pf-img-preset" class="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Studio Image Preset</label>
                <select id="pf-img-preset" class="cloth-input !text-xs !py-1.5">
                  ${STUDIO_IMAGE_PRESETS.map(
                    (p) =>
                      `<option value="${UI.escapeHtml(p.path)}" ${
                        p.path === initialImg ? 'selected' : ''
                      }>${UI.escapeHtml(p.label)}</option>`
                  ).join('')}
                  <option value="custom" ${
                    !STUDIO_IMAGE_PRESETS.some((p) => p.path === initialImg) ? 'selected' : ''
                  }>Custom Path / URL</option>
                </select>
              </div>
              <div>
                <label for="pf-img-url" class="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Image Path (img)</label>
                <input type="text" id="pf-img-url" required value="${UI.escapeHtml(initialImg)}" class="cloth-input !text-xs !py-1.5" />
              </div>
            </div>

            <!-- Core Product Fields -->
            <div class="sm:col-span-8 space-y-4">
              <div>
                <label for="pf-title" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Product Title *</label>
                <input type="text" id="pf-title" required placeholder="e.g., Architectural Melton Coat"
                  value="${isEdit ? UI.escapeHtml(existingProduct.title) : ''}" class="cloth-input" />
              </div>

              <div>
                <label for="pf-desc" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Description *</label>
                <textarea id="pf-desc" rows="3" required placeholder="Fabric composition, cut, and finishing details..."
                  class="cloth-input">${isEdit ? UI.escapeHtml(existingProduct.description) : ''}</textarea>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label for="pf-category" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Category *</label>
                  <select id="pf-category" class="cloth-input">
                    ${
                      !categories.some((c) => c.name === initialCat)
                        ? `<option value="${UI.escapeHtml(initialCat)}" selected>${UI.escapeHtml(initialCat)}</option>`
                        : ''
                    }
                    ${categories
                      .map(
                        (c) =>
                          `<option value="${UI.escapeHtml(c.name)}" ${
                            c.name === initialCat ? 'selected' : ''
                          }>${UI.escapeHtml(c.name)}</option>`
                      )
                      .join('')}
                  </select>
                </div>
                <div>
                  <label for="pf-subcategory" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Subcategory</label>
                  <select id="pf-subcategory" class="cloth-input"></select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3.5">
                <div>
                  <label for="pf-price" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Price (USD) *</label>
                  <input type="number" id="pf-price" required min="0" step="1"
                    value="${isEdit ? existingProduct.price : ''}" placeholder="320" class="cloth-input" />
                </div>
                <div>
                  <label for="pf-stock" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Stock Quantity *</label>
                  <input type="number" id="pf-stock" required min="0" step="1"
                    value="${isEdit ? existingProduct.stock : '10'}" class="cloth-input" />
                </div>
              </div>

              <!-- Merchandising Flags: Best Seller & New Arrival -->
              <div class="border border-zinc-200 bg-zinc-50 p-4 space-y-2.5">
                <p class="text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-700">Merchandising Flags (Manual)</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label class="flex items-start gap-2.5 cursor-pointer bg-white border border-zinc-200 p-3">
                    <input type="checkbox" id="pf-bestseller" class="mt-0.5 accent-zinc-950"
                      ${isEdit && existingProduct.isBestSeller ? 'checked' : ''} />
                    <span>
                      <span class="block text-xs font-medium text-zinc-950">Best Seller</span>
                      <span class="block text-[11px] text-zinc-500">Feature in Best Sellers on Homepage &amp; Shop</span>
                    </span>
                  </label>
                  <label class="flex items-start gap-2.5 cursor-pointer bg-white border border-zinc-200 p-3">
                    <input type="checkbox" id="pf-newarrival" class="mt-0.5 accent-zinc-950"
                      ${isEdit && existingProduct.isNewArrival ? 'checked' : ''} />
                    <span>
                      <span class="block text-xs font-medium text-zinc-950">New Arrival</span>
                      <span class="block text-[11px] text-zinc-500">Highlight in Seasonal New Arrivals</span>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <p id="pf-error" class="hidden text-xs text-rose-800 bg-rose-50 border border-rose-200 px-3 py-2"></p>
        </form>
      `,
      footerHtml: `
        <button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Cancel</button>
        <button type="submit" form="admin-product-form" class="cloth-btn-primary !py-2 !px-5 !text-xs">
          ${isEdit ? 'Save Changes' : 'Create Product'}
        </button>
      `,
    });

    const catEl = modal.querySelector('#pf-category');
    const subEl = modal.querySelector('#pf-subcategory');
    const presetEl = modal.querySelector('#pf-img-preset');
    const imgUrlEl = modal.querySelector('#pf-img-url');
    const previewEl = modal.querySelector('#pf-img-preview');

    function syncSubcategories(selectedSub = '') {
      const cat = categories.find((c) => c.name === catEl.value);
      const subs = cat && cat.subcategories && cat.subcategories.length ? cat.subcategories : [];
      subEl.innerHTML = [
        `<option value="">${subs.length ? 'None' : 'No subcategories'}</option>`,
        ...subs.map(
          (subcategory) =>
            `<option value="${UI.escapeHtml(subcategory.title)}" ${
              subcategory.title === selectedSub ? 'selected' : ''
            }>${UI.escapeHtml(subcategory.title)}</option>`
        ),
      ].join('');
    }

    syncSubcategories(isEdit ? existingProduct.subcategory : '');
    catEl.addEventListener('change', () => syncSubcategories());

    presetEl.addEventListener('change', () => {
      if (presetEl.value !== 'custom') {
        imgUrlEl.value = presetEl.value;
        previewEl.src = UI.resolvePath(presetEl.value, ASSET_BASE);
      }
    });

    imgUrlEl.addEventListener('input', () => {
      previewEl.src = UI.resolvePath(imgUrlEl.value.trim(), ASSET_BASE);
    });

    modal.querySelector('#admin-product-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        title: modal.querySelector('#pf-title').value,
        description: modal.querySelector('#pf-desc').value,
        category: catEl.value,
        subcategory: subEl.value,
        price: modal.querySelector('#pf-price').value,
        stock: modal.querySelector('#pf-stock').value,
        img: imgUrlEl.value,
        isBestSeller: modal.querySelector('#pf-bestseller').checked,
        isNewArrival: modal.querySelector('#pf-newarrival').checked,
      };

      const res = isEdit
        ? Store.updateProduct(existingProduct._id, payload)
        : Store.createProduct(payload);

      if (!res.ok) {
        const err = modal.querySelector('#pf-error');
        err.textContent = res.error;
        err.classList.remove('hidden');
        return;
      }

      UI.closeModal();
      UI.showToast(isEdit ? `"${res.product.title}" updated.` : `"${res.product.title}" created.`);
      if (typeof onSaved === 'function') onSaved(res.product);
    });
  }

  function initAdminProducts() {
    const perms = Store.getPermissions();
    const categories = Store.getCategories();
    const headerActionsEl = document.getElementById('admin-products-header-actions');
    const permBanner = document.getElementById('products-permission-banner');
    const quickTabsEl = document.getElementById('admin-products-quick-tabs');

    if (headerActionsEl && perms.canCreateProduct) {
      headerActionsEl.innerHTML = `
        <button type="button" id="admin-add-product-btn" class="cloth-btn-primary !py-2 !px-4 !text-xs">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Product
        </button>
      `;
    }

    if (permBanner) {
      if (!perms.canCreateProduct && !perms.canEditProduct) {
        permBanner.innerHTML = `
          <div class="border border-zinc-200 bg-zinc-50 px-4 py-3 flex items-start gap-3 text-xs text-zinc-600">
            <i data-lucide="shield-alert" class="w-4 h-4 text-zinc-700 shrink-0 mt-0.5"></i>
            <div>
              <span class="font-medium text-zinc-950">Read-Only Catalog View:</span>
              Product creation, editing, and archiving controls are omitted until backend permissions authorize those actions.
            </div>
          </div>
        `;
      } else {
        permBanner.innerHTML = `
          <div class="border border-zinc-200 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600">
            <div class="flex items-start gap-2.5">
              <i data-lucide="sparkles" class="w-4 h-4 text-zinc-800 shrink-0 mt-0.5"></i>
              <span>
                <strong class="text-zinc-950">Live Catalog &amp; Best Seller Controls:</strong>
                Click any product's <strong>Best Seller</strong> or <strong>New Arrival</strong> pill to feature or remove it on the Storefront immediately. Archiving performs a soft delete to preserve order history.
              </span>
            </div>
            <a href="../storefront/index.html#home-best-sellers" target="_blank" rel="noopener noreferrer"
              class="text-[11px] uppercase tracking-wider text-zinc-950 underline underline-offset-4 shrink-0">
              Preview Storefront
            </a>
          </div>
        `;
      }
    }

    const catSelect = document.getElementById('admin-prod-category');
    catSelect.innerHTML = [
      `<option value="all">All Categories</option>`,
      ...categories.map((c) => `<option value="${UI.escapeHtml(c.name)}">${UI.escapeHtml(c.name)}</option>`),
    ].join('');

    const params = new URLSearchParams(window.location.search);
    const state = {
      q: '',
      category: 'all',
      availability: params.get('availability') || 'active',
      flag: params.get('flag') || 'all',
      sort: 'newest',
      page: 1,
      perPage: 6,
    };

    const searchInput = document.getElementById('admin-prod-search');
    const availSelect = document.getElementById('admin-prod-availability');
    const flagSelect = document.getElementById('admin-prod-flag');
    const sortSelect = document.getElementById('admin-prod-sort');
    const tbody = document.getElementById('admin-products-body');
    const paginationEl = document.getElementById('admin-products-pagination');
    const countEl = document.getElementById('admin-products-count');

    availSelect.value = state.availability;
    flagSelect.value = state.flag;

    searchInput.addEventListener('input', (e) => {
      state.q = e.target.value;
      state.page = 1;
      render();
    });
    catSelect.addEventListener('change', (e) => {
      state.category = e.target.value;
      state.page = 1;
      render();
    });
    availSelect.addEventListener('change', (e) => {
      state.availability = e.target.value;
      state.page = 1;
      render();
    });
    flagSelect.addEventListener('change', (e) => {
      state.flag = e.target.value;
      state.page = 1;
      render();
    });
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      state.page = 1;
      render();
    });

    const addBtn = document.getElementById('admin-add-product-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        openProductFormModal({
          onSaved: () => {
            state.availability = 'active';
            availSelect.value = 'active';
            state.page = 1;
            render();
          },
        });
      });
    }

    function renderQuickTabs(allProducts) {
      if (!quickTabsEl) return;
      const activeCount = allProducts.filter((p) => !p.isDeleted).length;
      const bestCount = allProducts.filter((p) => !p.isDeleted && p.isBestSeller).length;
      const newCount = allProducts.filter((p) => !p.isDeleted && p.isNewArrival).length;
      const archivedCount = allProducts.filter((p) => p.isDeleted).length;

      const tabs = [
        { id: 'all_active', label: `All Active (${activeCount})`, avail: 'active', flag: 'all' },
        { id: 'bestsellers', label: `Best Sellers (${bestCount})`, avail: 'active', flag: 'bestseller' },
        { id: 'new_arrivals', label: `New Arrivals (${newCount})`, avail: 'active', flag: 'new' },
        { id: 'archived', label: `Archived (${archivedCount})`, avail: 'archived', flag: 'all' },
      ];

      quickTabsEl.innerHTML = tabs
        .map((t) => {
          const isCurrent = state.availability === t.avail && state.flag === t.flag;
          return `
          <button type="button" data-quick-tab="${t.id}"
            class="px-4 py-2.5 text-xs uppercase tracking-[0.1em] border-b-2 transition-colors ${
              isCurrent
                ? 'border-zinc-950 text-zinc-950 font-medium'
                : 'border-transparent text-zinc-500 hover:text-zinc-950'
            }">
            ${UI.escapeHtml(t.label)}
          </button>
        `;
        })
        .join('');

      quickTabsEl.querySelectorAll('[data-quick-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tab = tabs.find((t) => t.id === btn.getAttribute('data-quick-tab'));
          if (!tab) return;
          state.availability = tab.avail;
          state.flag = tab.flag;
          availSelect.value = tab.avail;
          flagSelect.value = tab.flag;
          state.page = 1;
          render();
        });
      });
    }

    function render() {
      const allProducts = Store.getProducts({ includeDeleted: true });
      renderQuickTabs(allProducts);

      const q = state.q.trim().toLowerCase();
      let list = allProducts.filter((p) => {
        if (q && !p.title.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
        if (state.category !== 'all' && p.category !== state.category) return false;
        if (state.availability === 'active' && p.isDeleted) return false;
        if (state.availability === 'in_stock' && (p.isDeleted || p.stock <= 0)) return false;
        if (state.availability === 'out_of_stock' && (p.isDeleted || p.stock > 0)) return false;
        if (state.availability === 'archived' && !p.isDeleted) return false;
        if (state.flag === 'bestseller' && !p.isBestSeller) return false;
        if (state.flag === 'new' && !p.isNewArrival) return false;
        return true;
      });

      if (state.sort === 'price_asc') list.sort((a, b) => a.price - b.price);
      else if (state.sort === 'price_desc') list.sort((a, b) => b.price - a.price);
      else if (state.sort === 'stock_asc') list.sort((a, b) => a.stock - b.stock);
      else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      const totalPages = Math.max(1, Math.ceil(list.length / state.perPage));
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * state.perPage;
      const pageItems = list.slice(start, start + state.perPage);

      countEl.textContent = `${list.length} ${list.length === 1 ? 'product' : 'products'}`;

      if (!pageItems.length) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center py-12 text-xs text-zinc-500">No products match the current filters.</td></tr>`;
      } else {
        tbody.innerHTML = pageItems
          .map((p) => {
            const stockMeta = UI.getStockMeta(p);
            const canToggle = perms.canEditProduct && !p.isDeleted;

            return `
            <tr class="${p.isDeleted ? 'opacity-70 bg-zinc-50/70' : ''}">
              <td>
                <div class="flex items-center gap-3.5 min-w-[230px]">
                  <img src="${UI.resolvePath(p.img, ASSET_BASE)}" alt="${UI.escapeHtml(p.title)}"
                    class="w-12 h-14 object-cover bg-[#F4F3F0] border border-zinc-200 shrink-0" />
                  <div class="min-w-0 max-w-xs">
                    <p class="text-sm font-medium text-zinc-950 truncate">${UI.escapeHtml(p.title)}</p>
                    <p class="text-xs text-zinc-500 truncate mt-0.5">${UI.escapeHtml(p.description)}</p>
                  </div>
                </div>
              </td>
              <td class="text-zinc-700">${UI.escapeHtml(p.category)}</td>
              <td class="font-medium text-zinc-950">${UI.formatCurrency(p.price)}</td>
              <td class="text-zinc-700">${p.stock}</td>
              <td>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] border ${stockMeta.badgeClass}">
                  <span class="w-1.5 h-1.5 rounded-full ${stockMeta.dotClass}"></span>
                  ${UI.escapeHtml(stockMeta.label)}
                </span>
              </td>
              <td>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" data-toggle-flag="isBestSeller" data-prod-id="${p._id}"
                    ${!canToggle ? 'disabled' : ''}
                    title="${canToggle ? 'Toggle Best Seller status' : 'Unavailable while archived'}"
                    class="px-2 py-0.5 text-[10px] uppercase tracking-wider border transition-colors ${
                      p.isBestSeller
                        ? 'bg-zinc-950 text-white border-zinc-950 hover:bg-zinc-800'
                        : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-900 hover:text-zinc-950'
                    } disabled:opacity-50 disabled:pointer-events-none">
                    ${p.isBestSeller ? '★ Best Seller' : '+ Best Seller'}
                  </button>

                  <button type="button" data-toggle-flag="isNewArrival" data-prod-id="${p._id}"
                    ${!canToggle ? 'disabled' : ''}
                    title="${canToggle ? 'Toggle New Arrival status' : 'Unavailable while archived'}"
                    class="px-2 py-0.5 text-[10px] uppercase tracking-wider border transition-colors ${
                      p.isNewArrival
                        ? 'bg-stone-200 text-zinc-950 border-stone-400 font-medium'
                        : 'bg-white text-zinc-500 border-zinc-200 hover:border-zinc-900 hover:text-zinc-950'
                    } disabled:opacity-50 disabled:pointer-events-none">
                    ${p.isNewArrival ? 'New Arrival' : '+ New'}
                  </button>
                </div>
              </td>
              <td class="text-right">
                <div class="inline-flex items-center justify-end gap-3">
                  <button type="button" data-prod-view="${p._id}"
                    class="text-xs uppercase tracking-wider text-zinc-500 hover:text-zinc-950">
                    Inspect
                  </button>
                  ${
                    perms.canEditProduct && !p.isDeleted
                      ? `<button type="button" data-prod-edit="${p._id}"
                          class="text-xs uppercase tracking-wider text-zinc-900 hover:underline underline-offset-4 font-medium">
                          Edit
                        </button>`
                      : ''
                  }
                  ${
                    perms.canArchiveProduct && !p.isDeleted
                      ? `<button type="button" data-prod-archive="${p._id}"
                          class="text-xs uppercase tracking-wider text-rose-800 hover:text-rose-950">
                          Archive
                        </button>`
                      : ''
                  }
                  ${
                    perms.canArchiveProduct && p.isDeleted
                      ? `<button type="button" data-prod-restore="${p._id}"
                          class="text-xs uppercase tracking-wider text-emerald-800 hover:text-emerald-950 font-medium">
                          Restore
                        </button>`
                      : ''
                  }
                </div>
              </td>
            </tr>
          `;
          })
          .join('');

        // Toggle Best Seller / New Arrival directly
        tbody.querySelectorAll('[data-toggle-flag]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-prod-id');
            const flag = btn.getAttribute('data-toggle-flag');
            const res = Store.toggleProductFlag(id, flag);
            if (!res.ok) {
              UI.showToast(res.error, 'error');
              return;
            }
            const label = flag === 'isBestSeller' ? 'Best Seller' : 'New Arrival';
            UI.showToast(
              res.product[flag]
                ? `"${res.product.title}" added to ${label}.`
                : `"${res.product.title}" removed from ${label}.`
            );
            render();
          });
        });

        // Edit product
        tbody.querySelectorAll('[data-prod-edit]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const prod = Store.getProductById(btn.getAttribute('data-prod-edit'), { includeDeleted: true });
            if (prod) openProductFormModal({ existingProduct: prod, onSaved: render });
          });
        });

        // Archive (Soft Delete)
        tbody.querySelectorAll('[data-prod-archive]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const prod = Store.getProductById(btn.getAttribute('data-prod-archive'), { includeDeleted: true });
            if (!prod) return;
            UI.openConfirmDialog({
              title: 'Archive Product (Soft Delete)',
              message: `Archive "${prod.title}"? It will be hidden from the customer storefront while preserving historical order records.`,
              confirmText: 'Archive Product',
              danger: true,
              onConfirm: () => {
                const res = Store.archiveProduct(prod._id);
                if (res.ok) {
                  UI.showToast(`"${prod.title}" moved to Archived.`);
                  render();
                } else {
                  UI.showToast(res.error, 'error');
                }
              },
            });
          });
        });

        // Restore Archived Product
        tbody.querySelectorAll('[data-prod-restore]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const prod = Store.getProductById(btn.getAttribute('data-prod-restore'), { includeDeleted: true });
            if (!prod) return;
            const res = Store.restoreProduct(prod._id);
            if (res.ok) {
              UI.showToast(`"${prod.title}" restored to active catalog.`);
              render();
            } else {
              UI.showToast(res.error, 'error');
            }
          });
        });

        // Inspect Product
        tbody.querySelectorAll('[data-prod-view]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const prod = Store.getProductById(btn.getAttribute('data-prod-view'), { includeDeleted: true });
            if (!prod) return;
            const sm = UI.getStockMeta(prod);
            UI.openModal({
              title: prod.title,
              subtitle: `${prod.category} · ${prod.subcategory}`,
              bodyHtml: `
                <div class="flex flex-col sm:flex-row gap-5">
                  <img src="${UI.resolvePath(prod.img, ASSET_BASE)}" alt="${UI.escapeHtml(prod.title)}"
                    class="w-32 aspect-[3/4] object-cover bg-[#F4F3F0] border border-zinc-200 shrink-0" />
                  <div class="space-y-3 text-xs">
                    <p class="text-sm font-medium text-zinc-950">${UI.formatCurrency(prod.price)}</p>
                    <p class="text-zinc-600 leading-relaxed">${UI.escapeHtml(prod.description)}</p>
                    <div class="pt-2 flex flex-wrap gap-2">
                      <span class="px-2 py-0.5 border ${sm.badgeClass}">${UI.escapeHtml(sm.label)} (${prod.stock} units)</span>
                      ${prod.isBestSeller ? '<span class="px-2 py-0.5 bg-zinc-950 text-white">Best Seller</span>' : ''}
                      ${prod.isNewArrival ? '<span class="px-2 py-0.5 border border-zinc-300">New Arrival</span>' : ''}
                    </div>
                  </div>
                </div>
              `,
              footerHtml: `<button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Close</button>`,
            });
          });
        });
      }

      UI.renderPagination(paginationEl, {
        currentPage: state.page,
        totalPages,
        onPageChange: (next) => {
          state.page = next;
          render();
        },
      });

      UI.refreshIcons();
    }

    render();
  }

  // ---------------- Page 3: Categories Management ----------------
  function openCategoryFormModal({ existingCategory = null, onSaved }) {
    const isEdit = Boolean(existingCategory);
    const initialImg = isEdit ? existingCategory.img : STUDIO_IMAGE_PRESETS[0].path;
    let draftSubs = isEdit
      ? (existingCategory.subcategories || []).map((subcategory) => ({ ...subcategory }))
      : [];
    let editingDraftIndex = null;

    const modal = UI.openModal({
      title: isEdit ? `Edit Category — ${existingCategory.name}` : 'Add Main Category',
      subtitle: 'Subcategories are nested inside their main category. Removing a main category clears all its subcategories.',
      maxWidth: 'max-w-2xl',
      bodyHtml: `
        <form id="admin-category-form" class="space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            <div class="sm:col-span-4 space-y-2.5">
              <div class="aspect-[4/5] bg-[#F4F3F0] border border-zinc-200 overflow-hidden">
                <img id="cf-img-preview" src="${UI.resolvePath(initialImg, ASSET_BASE)}" alt="Category preview"
                  class="w-full h-full object-cover" />
              </div>
              <div>
                <label for="cf-img-preset" class="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Image Preset</label>
                <select id="cf-img-preset" class="cloth-input !text-xs !py-1.5">
                  ${STUDIO_IMAGE_PRESETS.map(
                    (p) =>
                      `<option value="${UI.escapeHtml(p.path)}" ${
                        p.path === initialImg ? 'selected' : ''
                      }>${UI.escapeHtml(p.label)}</option>`
                  ).join('')}
                  <option value="custom" ${
                    !STUDIO_IMAGE_PRESETS.some((p) => p.path === initialImg) ? 'selected' : ''
                  }>Custom Path / URL</option>
                </select>
              </div>
              <div>
                <label for="cf-img-url" class="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Image Path</label>
                <input type="text" id="cf-img-url" required value="${UI.escapeHtml(initialImg)}" class="cloth-input !text-xs !py-1.5" />
              </div>
            </div>

            <div class="sm:col-span-8 space-y-4">
              <div>
                <label for="cf-name" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Main Category Name *</label>
                <input type="text" id="cf-name" required placeholder="e.g., Footwear, Denim"
                  value="${isEdit ? UI.escapeHtml(existingCategory.name) : ''}" class="cloth-input" />
              </div>

              <div>
                <label for="cf-desc" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Description</label>
                <textarea id="cf-desc" rows="3" placeholder="Describe the garments in this main category..."
                  class="cloth-input">${isEdit ? UI.escapeHtml(existingCategory.description) : ''}</textarea>
              </div>

              <!-- Nested Subcategories Editor -->
              <div class="border border-zinc-200 bg-zinc-50 p-4 space-y-3">
                <div class="flex items-center justify-between">
                  <p class="text-[11px] font-medium uppercase tracking-[0.12em] text-zinc-700">Subcategories inside this Category</p>
                  <span id="cf-sub-count" class="text-[11px] text-zinc-500">0</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label for="cf-sub-title" class="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Subcategory title *</label>
                    <input type="text" id="cf-sub-title" placeholder="e.g., Trench Coats"
                      class="cloth-input !bg-white !py-1.5 !text-xs" />
                  </div>
                  <div>
                    <label for="cf-sub-slug" class="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Slug *</label>
                    <input type="text" id="cf-sub-slug" placeholder="trench-coats"
                      class="cloth-input !bg-white !py-1.5 !text-xs" />
                  </div>
                  <div class="sm:col-span-2">
                    <label for="cf-sub-img" class="block text-[10px] uppercase tracking-wider text-zinc-500 mb-1">Image path / URL (optional)</label>
                    <input type="text" id="cf-sub-img" placeholder="assets/images/prod-trench.jpg"
                      class="cloth-input !bg-white !py-1.5 !text-xs" />
                  </div>
                </div>
                <div class="flex justify-end gap-2">
                  <button type="button" id="cf-sub-cancel-edit" class="hidden cloth-btn-secondary !py-1.5 !px-3 !text-xs !bg-white">Cancel edit</button>
                  <button type="button" id="cf-sub-add-btn" class="cloth-btn-secondary !py-1.5 !px-3 !text-xs !bg-white">
                    Add subcategory
                  </button>
                </div>
                <div id="cf-sub-list" class="flex flex-wrap gap-2"></div>
              </div>
            </div>
          </div>

          <p id="cf-error" class="hidden text-xs text-rose-800 bg-rose-50 border border-rose-200 px-3 py-2"></p>
        </form>
      `,
      footerHtml: `
        <button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Cancel</button>
        <button type="submit" form="admin-category-form" class="cloth-btn-primary !py-2 !px-5 !text-xs">
          ${isEdit ? 'Save Category' : 'Create Category'}
        </button>
      `,
    });

    const presetEl = modal.querySelector('#cf-img-preset');
    const imgUrlEl = modal.querySelector('#cf-img-url');
    const previewEl = modal.querySelector('#cf-img-preview');
    const subTitleInput = modal.querySelector('#cf-sub-title');
    const subSlugInput = modal.querySelector('#cf-sub-slug');
    const subImgInput = modal.querySelector('#cf-sub-img');
    const subAddBtn = modal.querySelector('#cf-sub-add-btn');
    const subCancelEditBtn = modal.querySelector('#cf-sub-cancel-edit');
    const subListEl = modal.querySelector('#cf-sub-list');
    const subCountEl = modal.querySelector('#cf-sub-count');

    presetEl.addEventListener('change', () => {
      if (presetEl.value !== 'custom') {
        imgUrlEl.value = presetEl.value;
        previewEl.src = UI.resolvePath(presetEl.value, ASSET_BASE);
      }
    });
    imgUrlEl.addEventListener('input', () => {
      previewEl.src = UI.resolvePath(imgUrlEl.value.trim(), ASSET_BASE);
    });

    function renderSubDrafts() {
      subCountEl.textContent = `${draftSubs.length}`;
      if (!draftSubs.length) {
        subListEl.innerHTML = `<span class="text-xs text-zinc-400">No subcategories added yet.</span>`;
        return;
      }
      subListEl.innerHTML = draftSubs
        .map(
          (subcategory, idx) => `
        <span class="inline-flex items-center gap-2 px-2.5 py-1.5 text-xs bg-white border border-zinc-200 text-zinc-800">
          ${
            subcategory.img
              ? `<img src="${UI.resolvePath(subcategory.img, ASSET_BASE)}" alt="" class="w-8 h-8 object-cover bg-zinc-100" />`
              : `<span class="w-8 h-8 inline-flex items-center justify-center bg-zinc-100 text-zinc-400" aria-hidden="true"><i data-lucide="image" class="w-3.5 h-3.5"></i></span>`
          }
          <span class="min-w-0">
            <span class="block font-medium">${UI.escapeHtml(subcategory.title)}</span>
            <span class="block text-[10px] text-zinc-500">${UI.escapeHtml(subcategory.slug)}</span>
          </span>
          <button type="button" data-draft-sub-edit="${idx}" aria-label="Edit ${UI.escapeHtml(subcategory.title)}"
            class="text-zinc-400 hover:text-zinc-950">
            <i data-lucide="pencil" class="w-3 h-3"></i>
          </button>
          <button type="button" data-draft-sub-remove="${idx}" aria-label="Remove ${UI.escapeHtml(subcategory.title)}"
            class="text-zinc-400 hover:text-rose-800">
            <i data-lucide="x" class="w-3 h-3"></i>
          </button>
        </span>
      `
        )
        .join('');

      subListEl.querySelectorAll('[data-draft-sub-remove]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-draft-sub-remove'));
          draftSubs.splice(idx, 1);
          if (editingDraftIndex === idx) resetSubDraftForm();
          else if (editingDraftIndex !== null && idx < editingDraftIndex) editingDraftIndex -= 1;
          renderSubDrafts();
        });
      });

      subListEl.querySelectorAll('[data-draft-sub-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          editingDraftIndex = Number(btn.getAttribute('data-draft-sub-edit'));
          const subcategory = draftSubs[editingDraftIndex];
          subTitleInput.value = subcategory.title;
          subSlugInput.value = subcategory.slug;
          subSlugInput.dataset.manual = 'false';
          subImgInput.value = subcategory.img || '';
          subAddBtn.textContent = 'Save subcategory';
          subCancelEditBtn.classList.remove('hidden');
          subTitleInput.focus();
        });
      });

      UI.refreshIcons(subListEl);
    }

    function addDraftSub() {
      const title = subTitleInput.value.trim();
      const slug = slugify(subSlugInput.value || title);
      const img = subImgInput.value.trim();
      if (!title) {
        UI.showToast('Subcategory title is required.', 'error');
        return;
      }
      if (!slug) {
        UI.showToast('Subcategory slug is required.', 'error');
        return;
      }

      const duplicate = draftSubs.some((subcategory, idx) =>
        idx !== editingDraftIndex &&
        (subcategory.title.toLowerCase() === title.toLowerCase() || subcategory.slug === slug)
      );
      if (duplicate) {
        UI.showToast('Subcategory title and slug must be unique within this main category.', 'error');
        return;
      }

      const next = { title, slug, img };
      if (editingDraftIndex === null) draftSubs.push(next);
      else {
        next._id = draftSubs[editingDraftIndex]._id;
        draftSubs[editingDraftIndex] = next;
      }

      resetSubDraftForm();
      renderSubDrafts();
    }

    function resetSubDraftForm() {
      editingDraftIndex = null;
      subTitleInput.value = '';
      subSlugInput.value = '';
      subSlugInput.dataset.manual = 'false';
      subImgInput.value = '';
      subAddBtn.textContent = 'Add subcategory';
      subCancelEditBtn.classList.add('hidden');
    }

    subTitleInput.addEventListener('input', () => {
      if (subSlugInput.dataset.manual !== 'true') {
        subSlugInput.value = slugify(subTitleInput.value);
      }
    });
    subSlugInput.addEventListener('input', () => {
      subSlugInput.dataset.manual = 'true';
    });
    subAddBtn.addEventListener('click', addDraftSub);
    subCancelEditBtn.addEventListener('click', resetSubDraftForm);

    renderSubDrafts();

    modal.querySelector('#admin-category-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        name: modal.querySelector('#cf-name').value,
        description: modal.querySelector('#cf-desc').value,
        img: imgUrlEl.value,
        subcategories: draftSubs,
      };

      const res = isEdit
        ? Store.updateCategory(existingCategory._id, payload)
        : Store.createCategory(payload);

      if (!res.ok) {
        const err = modal.querySelector('#cf-error');
        err.textContent = res.error;
        err.classList.remove('hidden');
        return;
      }

      UI.closeModal();
      UI.showToast(isEdit ? `Category "${res.category.name}" updated.` : `Category "${res.category.name}" created.`);
      if (typeof onSaved === 'function') onSaved(res.category);
    });
  }

  function openSubcategoryFormModal({ category, existingSubcategory = null, onSaved }) {
    const isEdit = Boolean(existingSubcategory);
    const initialImg = isEdit ? existingSubcategory.img || '' : '';
    const modal = UI.openModal({
      title: isEdit ? 'Edit Subcategory' : 'Add Subcategory',
      subtitle: `Nested under ${category.name}. Image is optional.`,
      maxWidth: 'max-w-xl',
      bodyHtml: `
        <form id="admin-subcategory-form" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="sf-title" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Title *</label>
              <input type="text" id="sf-title" required value="${isEdit ? UI.escapeHtml(existingSubcategory.title) : ''}"
                placeholder="e.g., Trench Coats" class="cloth-input" />
            </div>
            <div>
              <label for="sf-slug" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Slug *</label>
              <input type="text" id="sf-slug" required value="${isEdit ? UI.escapeHtml(existingSubcategory.slug) : ''}"
                placeholder="trench-coats" class="cloth-input" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <div>
              <label for="sf-img-preset" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Image preset</label>
              <select id="sf-img-preset" class="cloth-input">
                <option value="">No image</option>
                ${STUDIO_IMAGE_PRESETS.map(
                  (preset) =>
                    `<option value="${UI.escapeHtml(preset.path)}" ${
                      preset.path === initialImg ? 'selected' : ''
                    }>${UI.escapeHtml(preset.label)}</option>`
                ).join('')}
                <option value="custom" ${
                  initialImg && !STUDIO_IMAGE_PRESETS.some((preset) => preset.path === initialImg) ? 'selected' : ''
                }>Custom path / URL</option>
              </select>
            </div>
            <div>
              <label for="sf-img" class="block text-xs uppercase tracking-wider text-zinc-600 mb-1.5">Image path / URL (optional)</label>
              <input type="text" id="sf-img" value="${UI.escapeHtml(initialImg)}" placeholder="assets/images/prod-trench.jpg"
                class="cloth-input" />
            </div>
          </div>
          <div id="sf-img-preview-wrap" class="${initialImg ? '' : 'hidden'} border border-zinc-200 bg-zinc-50 p-2">
            <img id="sf-img-preview" src="${UI.resolvePath(initialImg, ASSET_BASE)}" alt="Subcategory image preview"
              class="h-28 w-24 object-cover" />
          </div>
          <p id="sf-error" class="hidden text-xs text-rose-800 bg-rose-50 border border-rose-200 px-3 py-2"></p>
        </form>
      `,
      footerHtml: `
        <button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Cancel</button>
        <button type="submit" form="admin-subcategory-form" class="cloth-btn-primary !py-2 !px-5 !text-xs">
          ${isEdit ? 'Save Subcategory' : 'Create Subcategory'}
        </button>
      `,
    });

    const titleInput = modal.querySelector('#sf-title');
    const slugInput = modal.querySelector('#sf-slug');
    const imagePreset = modal.querySelector('#sf-img-preset');
    const imageInput = modal.querySelector('#sf-img');
    const imagePreviewWrap = modal.querySelector('#sf-img-preview-wrap');
    const imagePreview = modal.querySelector('#sf-img-preview');

    titleInput.addEventListener('input', () => {
      if (slugInput.dataset.manual !== 'true') slugInput.value = slugify(titleInput.value);
    });
    slugInput.addEventListener('input', () => {
      slugInput.dataset.manual = 'true';
    });
    imagePreset.addEventListener('change', () => {
      if (imagePreset.value !== 'custom') imageInput.value = imagePreset.value;
      imagePreviewWrap.classList.toggle('hidden', !imageInput.value.trim());
      imagePreview.src = UI.resolvePath(imageInput.value.trim(), ASSET_BASE);
    });
    imageInput.addEventListener('input', () => {
      imagePreset.value = STUDIO_IMAGE_PRESETS.some((preset) => preset.path === imageInput.value.trim())
        ? imageInput.value.trim()
        : imageInput.value.trim()
          ? 'custom'
          : '';
      imagePreviewWrap.classList.toggle('hidden', !imageInput.value.trim());
      imagePreview.src = UI.resolvePath(imageInput.value.trim(), ASSET_BASE);
    });

    modal.querySelector('#admin-subcategory-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const payload = {
        title: titleInput.value.trim(),
        slug: slugify(slugInput.value || titleInput.value),
        img: imageInput.value.trim(),
      };
      const result = isEdit
        ? Store.updateSubcategory(category._id, existingSubcategory._id, payload)
        : Store.addSubcategory(category._id, payload);

      if (!result.ok) {
        const error = modal.querySelector('#sf-error');
        error.textContent = result.error;
        error.classList.remove('hidden');
        return;
      }

      UI.closeModal();
      UI.showToast(isEdit ? 'Subcategory updated.' : 'Subcategory added.');
      if (typeof onSaved === 'function') onSaved();
    });
  }

  function initAdminCategories() {
    const perms = Store.getPermissions();
    const headerActions = document.getElementById('admin-categories-header-actions');
    const infoBanner = document.getElementById('categories-info-banner');
    const searchInput = document.getElementById('admin-cat-search');
    const subFilter = document.getElementById('admin-cat-sub-filter');
    const grid = document.getElementById('admin-categories-grid');

    if (headerActions && perms.canManageCategories) {
      headerActions.innerHTML = `
        <button type="button" id="admin-add-category-btn" class="cloth-btn-primary !py-2 !px-4 !text-xs">
          <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Category
        </button>
      `;
      document.getElementById('admin-add-category-btn').addEventListener('click', () => {
        openCategoryFormModal({ onSaved: render });
      });
    }

    if (infoBanner) {
      infoBanner.innerHTML = `
        <div class="border border-zinc-200 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600">
          <div class="flex items-start gap-2.5">
            <i data-lucide="folder-tree" class="w-4 h-4 text-zinc-800 shrink-0 mt-0.5"></i>
            <span>
              <strong class="text-zinc-950">Nested Category Structure:</strong>
              Subcategories live inside their main category. Removing a main category automatically clears all of its subcategories and updates Storefront navigation &amp; Shop filters.
            </span>
          </div>
          <a href="../storefront/shop.html" target="_blank" rel="noopener noreferrer"
            class="text-[11px] uppercase tracking-wider text-zinc-950 underline underline-offset-4 shrink-0">
            View Shop Filters
          </a>
        </div>
      `;
    }

    function syncSubFilterOptions(categories) {
      const prev = subFilter.value || 'all';
      const allSubs = categories.flatMap((category) =>
        (category.subcategories || []).map((subcategory) => ({
          value: `${category.slug}::${subcategory.slug}`,
          label: `${category.name} / ${subcategory.title}`,
        }))
      );
      subFilter.innerHTML = [
        `<option value="all">All Subcategories</option>`,
        ...allSubs.map((subcategory) =>
          `<option value="${UI.escapeHtml(subcategory.value)}" ${
            prev === subcategory.value ? 'selected' : ''
          }>${UI.escapeHtml(subcategory.label)}</option>`
        ),
      ].join('');
    }

    function render() {
      const categories = Store.getCategoryStats();
      syncSubFilterOptions(categories);

      const q = searchInput.value.trim().toLowerCase();
      const sub = subFilter.value;

      const filtered = categories.filter((c) => {
        if (q) {
          const hit =
            c.name.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q) ||
            (c.subcategories || []).some((subcategory) =>
              subcategory.title.toLowerCase().includes(q)
            );
          if (!hit) return false;
        }
        if (
          sub !== 'all' &&
          !(c.subcategories || []).some(
            (subcategory) => `${c.slug}::${subcategory.slug}` === sub
          )
        ) return false;
        return true;
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="col-span-full border border-zinc-200 bg-zinc-50 p-12 text-center text-xs text-zinc-500">No categories match your filter.</div>`;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (cat) => `
          <div class="border border-zinc-200 bg-white flex flex-col sm:flex-row overflow-hidden">
            <div class="sm:w-44 aspect-[4/3] sm:aspect-auto bg-[#F4F3F0] shrink-0">
              <img src="${UI.resolvePath(cat.img, ASSET_BASE)}" alt="${UI.escapeHtml(cat.name)}"
                class="w-full h-full object-cover" />
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <h2 class="text-base font-medium uppercase tracking-[0.12em] text-zinc-950">${UI.escapeHtml(cat.name)}</h2>
                    <p class="text-[11px] text-zinc-400 mt-0.5">${cat.productCount} products &middot; ${cat.totalStock} units</p>
                  </div>
                  ${
                    perms.canManageCategories
                      ? `<div class="flex items-center gap-3 shrink-0">
                          <button type="button" data-cat-edit="${cat._id}"
                            class="text-xs uppercase tracking-wider text-zinc-900 hover:underline underline-offset-4 font-medium">
                            Edit
                          </button>
                          <button type="button" data-cat-delete="${cat._id}"
                            class="text-xs uppercase tracking-wider text-rose-800 hover:text-rose-950">
                            Remove
                          </button>
                        </div>`
                      : ''
                  }
                </div>
                <p class="text-xs text-zinc-600 mt-2.5 leading-relaxed">${UI.escapeHtml(cat.description)}</p>
              </div>

              <!-- Subcategories Nested Inside Main Category -->
              <div class="pt-3.5 border-t border-zinc-100 space-y-2.5">
                <div class="flex items-center justify-between">
                  <p class="text-[10px] uppercase tracking-wider text-zinc-400">
                    Subcategories (${(cat.subcategories || []).length})
                  </p>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  ${
                    !(cat.subcategories || []).length
                      ? `<span class="text-xs text-zinc-400">No subcategories</span>`
                      : cat.subcategories
                          .map(
                            (subcategory) => `
                          <span class="inline-flex items-center gap-2 px-2.5 py-1.5 text-xs border border-zinc-200 bg-zinc-50 text-zinc-800">
                            ${
                              subcategory.img
                                ? `<img src="${UI.resolvePath(subcategory.img, ASSET_BASE)}" alt="" class="w-7 h-7 object-cover bg-white" />`
                                : `<span class="w-7 h-7 inline-flex items-center justify-center bg-white text-zinc-400" aria-hidden="true"><i data-lucide="image" class="w-3 h-3"></i></span>`
                            }
                            <span class="min-w-0">
                              <span class="block font-medium">${UI.escapeHtml(subcategory.title)}</span>
                              <span class="block text-[10px] text-zinc-500">${UI.escapeHtml(subcategory.slug)}</span>
                            </span>
                            ${
                              perms.canManageCategories
                                ? `<button type="button" data-sub-edit="${cat._id}" data-sub-id="${subcategory._id}"
                                    aria-label="Edit ${UI.escapeHtml(subcategory.title)}" class="text-zinc-400 hover:text-zinc-950">
                                    <i data-lucide="pencil" class="w-3 h-3"></i>
                                  </button>
                                  <button type="button" data-sub-delete="${cat._id}" data-sub-id="${subcategory._id}"
                                    aria-label="Remove ${UI.escapeHtml(subcategory.title)}" class="text-zinc-400 hover:text-rose-800">
                                    <i data-lucide="x" class="w-3 h-3"></i>
                                  </button>`
                                : ''
                            }
                          </span>
                        `
                          )
                          .join('')
                  }
                </div>

                ${
                  perms.canManageCategories
                    ? `<button type="button" data-sub-add="${cat._id}"
                        class="cloth-btn-secondary !py-1.5 !px-3 !text-[11px] self-start">+ Add subcategory</button>`
                    : ''
                }
              </div>
            </div>
          </div>
        `
        )
        .join('');

      // Edit Main Category
      grid.querySelectorAll('[data-cat-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = categories.find((c) => c._id === btn.getAttribute('data-cat-edit'));
          if (target) openCategoryFormModal({ existingCategory: target, onSaved: render });
        });
      });

      // Remove Main Category (clears nested subcategories)
      grid.querySelectorAll('[data-cat-delete]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = categories.find((c) => c._id === btn.getAttribute('data-cat-delete'));
          if (!target) return;
          const subCount = (target.subcategories || []).length;
          UI.openConfirmDialog({
            title: `Remove "${target.name}"?`,
            message: `Removing this main category will immediately clear all ${subCount} nested subcategor${
              subCount === 1 ? 'y' : 'ies'
            }${subCount ? ` (${target.subcategories.map((subcategory) => subcategory.title).join(', ')})` : ''} and mark any assigned products as Uncategorized.`,
            confirmText: 'Remove Category & Clear Subcategories',
            danger: true,
            onConfirm: () => {
              const res = Store.deleteCategory(target._id);
              if (res.ok) {
                UI.showToast(
                  `Removed "${res.removedName}" and cleared ${res.clearedSubsCount} subcategor${
                    res.clearedSubsCount === 1 ? 'y' : 'ies'
                  }.`
                );
                render();
              } else {
                UI.showToast(res.error, 'error');
              }
            },
          });
        });
      });

      grid.querySelectorAll('[data-sub-add]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const category = categories.find((item) => item._id === btn.getAttribute('data-sub-add'));
          if (category) openSubcategoryFormModal({ category, onSaved: render });
        });
      });

      grid.querySelectorAll('[data-sub-edit]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const category = categories.find((item) => item._id === btn.getAttribute('data-sub-edit'));
          const subcategory = category && category.subcategories.find(
            (item) => item._id === btn.getAttribute('data-sub-id')
          );
          if (category && subcategory) {
            openSubcategoryFormModal({ category, existingSubcategory: subcategory, onSaved: render });
          }
        });
      });

      // Inline Remove Subcategory
      grid.querySelectorAll('[data-sub-delete]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const catId = btn.getAttribute('data-sub-delete');
          const subcategoryId = btn.getAttribute('data-sub-id');
          const category = categories.find((item) => item._id === catId);
          const subcategory = category && category.subcategories.find(
            (item) => item._id === subcategoryId
          );
          if (!category || !subcategory) return;
          UI.openConfirmDialog({
            title: `Remove Subcategory "${subcategory.title}"?`,
            message: 'This subcategory will be removed from its parent category and cleared from any products using it.',
            confirmText: 'Remove Subcategory',
            danger: true,
            onConfirm: () => {
              const res = Store.removeSubcategory(catId, subcategoryId);
              if (res.ok) {
                UI.showToast(`Subcategory "${subcategory.title}" removed.`);
                render();
              } else {
                UI.showToast(res.error, 'error');
              }
            },
          });
        });
      });

      UI.refreshIcons(grid);
    }

    searchInput.addEventListener('input', render);
    subFilter.addEventListener('change', render);
    render();
    UI.refreshIcons();
  }

  // ---------------- Page 4: Orders Management ----------------
  function initAdminOrders() {
    const params = new URLSearchParams(window.location.search);
    const initialStatus = params.get('status') || 'all';
    const statusCfg = Store.getOrderStatusConfig();
    const perms = Store.getPermissions();

    const workflowNote = document.getElementById('orders-workflow-note');
    if (workflowNote && !perms.canManageOrderStatus) {
      workflowNote.innerHTML = `
        <div class="border border-zinc-200 bg-zinc-50 px-4 py-3 flex items-start gap-3 text-xs text-zinc-600">
          <i data-lucide="info" class="w-4 h-4 text-zinc-700 shrink-0 mt-0.5"></i>
          <div>
            <span class="font-medium text-zinc-950">Configurable Status Display:</span>
            ${UI.escapeHtml(statusCfg.configurableNote)} Status transitions are disabled until the backend workflow is finalized.
          </div>
        </div>
      `;
    }

    const statusSelect = document.getElementById('admin-orders-status');
    statusSelect.innerHTML = [
      `<option value="all">All Statuses</option>`,
      ...Object.entries(statusCfg.labels).map(
        ([k, v]) => `<option value="${k}" ${initialStatus === k ? 'selected' : ''}>${UI.escapeHtml(v.label)}</option>`
      ),
    ].join('');

    const searchInput = document.getElementById('admin-orders-search');
    const tbody = document.getElementById('admin-orders-body');

    function render() {
      const q = searchInput.value.trim().toLowerCase();
      const status = statusSelect.value;
      const list = Store.getOrders().filter((o) => {
        if (status !== 'all' && o.status !== status) return false;
        if (q && !o._id.toLowerCase().includes(q) && !o.customerName.toLowerCase().includes(q)) return false;
        return true;
      });

      if (!list.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-12 text-xs text-zinc-500">No orders match your filter.</td></tr>`;
        return;
      }

      tbody.innerHTML = list
        .map(
          (o) => `
          <tr>
            <td class="font-medium text-zinc-950">${UI.escapeHtml(o._id)}</td>
            <td>
              <p class="text-sm text-zinc-950">${UI.escapeHtml(o.customerName)}</p>
              <p class="text-xs text-zinc-400">${UI.escapeHtml(o.customerEmail)}</p>
            </td>
            <td class="text-zinc-600">${UI.formatDate(o.date)}</td>
            <td class="font-medium text-zinc-950">${UI.formatCurrency(o.total)}</td>
            <td>${UI.renderOrderStatusBadge(o.status)}</td>
            <td class="text-right">
              <button type="button" data-order-details="${UI.escapeHtml(o._id)}"
                class="text-xs uppercase tracking-wider text-zinc-800 hover:text-zinc-950 underline underline-offset-4">
                Order Details
              </button>
            </td>
          </tr>
        `
        )
        .join('');

      tbody.querySelectorAll('[data-order-details]').forEach((btn) => {
        btn.addEventListener('click', () => openOrderDetailsModal(btn.getAttribute('data-order-details')));
      });
    }

    searchInput.addEventListener('input', render);
    statusSelect.addEventListener('change', render);
    render();
    UI.refreshIcons();
  }

  // ---------------- Page 5: Customers Management ----------------
  function initAdminCustomers() {
    const customers = Store.getCustomers();
    const searchInput = document.getElementById('admin-customers-search');
    const tbody = document.getElementById('admin-customers-body');

    function openCustomerModal(customerId) {
      const cust = Store.getCustomerById(customerId);
      if (!cust) return;
      const orders = Store.getOrders({ customerId: cust._id });
      const addresses = cust.addresses || [];

      UI.openModal({
        title: cust.name,
        subtitle: `Registered ${UI.formatDate(cust.registeredAt)} · ${cust.email}`,
        maxWidth: 'max-w-2xl',
        bodyHtml: `
          <div class="space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-zinc-200 p-4 text-xs">
              <div>
                <p class="text-[10px] uppercase tracking-wider text-zinc-400">Email</p>
                <p class="text-zinc-950 mt-1">${UI.escapeHtml(cust.email)}</p>
              </div>
              <div>
                <p class="text-[10px] uppercase tracking-wider text-zinc-400">Main Phone</p>
                <p class="text-zinc-950 mt-1">${cust.phone ? UI.escapeHtml(cust.phone) : 'Not provided'}</p>
              </div>
              <div>
                <p class="text-[10px] uppercase tracking-wider text-zinc-400">Total Orders</p>
                <p class="text-zinc-950 mt-1">${orders.length}</p>
              </div>
            </div>

            <div>
              <h4 class="text-[11px] uppercase tracking-wider text-zinc-500 mb-2.5">Saved Addresses (${addresses.length})</h4>
              ${
                !addresses.length
                  ? `<p class="text-xs text-zinc-500 border border-dashed border-zinc-300 p-4">No saved addresses recorded.</p>`
                  : `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      ${addresses
                        .map((a) => {
                          const effPhone = Store.resolveAddressPhone(a, cust);
                          return `
                          <div class="border ${a.isDefault ? 'border-zinc-950 bg-zinc-50' : 'border-zinc-200'} p-3.5 text-xs">
                            <div class="flex items-center justify-between gap-2">
                              <span class="font-medium text-zinc-950">${UI.escapeHtml(a.label)}</span>
                              ${a.isDefault ? '<span class="px-1.5 py-0.5 text-[10px] uppercase bg-zinc-950 text-white">Default</span>' : ''}
                            </div>
                            <p class="text-zinc-600 mt-1.5 leading-relaxed">${UI.escapeHtml(a.fullAddress)}</p>
                            <p class="text-zinc-500 mt-1.5">Phone: ${effPhone ? UI.escapeHtml(effPhone) : '—'}</p>
                          </div>
                        `;
                        })
                        .join('')}
                    </div>`
              }
            </div>

            <div>
              <h4 class="text-[11px] uppercase tracking-wider text-zinc-500 mb-2.5">Order History</h4>
              ${
                !orders.length
                  ? `<p class="text-xs text-zinc-500 border border-zinc-200 p-4">No orders placed yet.</p>`
                  : `<div class="border border-zinc-200 divide-y divide-zinc-200">
                      ${orders
                        .map(
                          (o) => `
                        <div class="p-3 flex items-center justify-between gap-3 text-xs">
                          <div>
                            <span class="font-medium text-zinc-950">${UI.escapeHtml(o._id)}</span>
                            <span class="text-zinc-400 ml-2">${UI.formatDate(o.date)}</span>
                          </div>
                          <div class="flex items-center gap-3">
                            ${UI.renderOrderStatusBadge(o.status)}
                            <span class="font-medium text-zinc-950">${UI.formatCurrency(o.total)}</span>
                          </div>
                        </div>
                      `
                        )
                        .join('')}
                    </div>`
              }
            </div>
          </div>
        `,
        footerHtml: `<button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Close</button>`,
      });
    }

    function render() {
      const q = searchInput.value.trim().toLowerCase();
      const filtered = customers.filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          (c.phone || '').toLowerCase().includes(q)
        );
      });

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center py-12 text-xs text-zinc-500">No customers match your search.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered
        .map(
          (c) => `
          <tr>
            <td class="font-medium text-zinc-950">${UI.escapeHtml(c.name)}</td>
            <td class="text-zinc-600">${UI.escapeHtml(c.email)}</td>
            <td class="text-zinc-600">${c.phone ? UI.escapeHtml(c.phone) : '<span class="text-zinc-400">—</span>'}</td>
            <td class="text-zinc-500">${UI.formatDate(c.registeredAt)}</td>
            <td class="text-zinc-700">${(c.addresses || []).length} saved</td>
            <td class="text-right">
              <button type="button" data-cust-view="${c._id}"
                class="text-xs uppercase tracking-wider text-zinc-800 hover:text-zinc-950 underline underline-offset-4">
                View Details
              </button>
            </td>
          </tr>
        `
        )
        .join('');

      tbody.querySelectorAll('[data-cust-view]').forEach((btn) => {
        btn.addEventListener('click', () => openCustomerModal(btn.getAttribute('data-cust-view')));
      });
    }

    searchInput.addEventListener('input', render);
    render();
  }

  // ---------------- Page 6: Testimonials Management ----------------
  function initAdminTestimonials() {
    const params = new URLSearchParams(window.location.search);
    let currentTab = params.get('status') || 'pending';
    if (!['pending', 'approved', 'rejected'].includes(currentTab)) currentTab = 'pending';

    const tabsEl = document.getElementById('testimonials-tabs');
    const listEl = document.getElementById('testimonials-list');

    function render() {
      const all = Store.getTestimonials();
      const counts = {
        pending: all.filter((t) => t.status === 'pending').length,
        approved: all.filter((t) => t.status === 'approved').length,
        rejected: all.filter((t) => t.status === 'rejected').length,
      };

      tabsEl.innerHTML = ['pending', 'approved', 'rejected']
        .map((tab) => {
          const active = tab === currentTab;
          return `
          <button type="button" data-test-tab="${tab}"
            class="px-4 py-2.5 text-xs uppercase tracking-[0.12em] border-b-2 transition-colors ${
              active
                ? 'border-zinc-950 text-zinc-950 font-medium'
                : 'border-transparent text-zinc-500 hover:text-zinc-950'
            }">
            ${tab} (${counts[tab]})
          </button>
        `;
        })
        .join('');

      tabsEl.querySelectorAll('[data-test-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentTab = btn.getAttribute('data-test-tab');
          render();
        });
      });

      const items = all.filter((t) => t.status === currentTab);
      if (!items.length) {
        listEl.innerHTML = `<div class="border border-zinc-200 bg-zinc-50 p-12 text-center text-xs text-zinc-500">No ${currentTab} testimonials at this time.</div>`;
        return;
      }

      listEl.innerHTML = items
        .map((t) => {
          const badgeClass =
            t.status === 'pending'
              ? 'border-amber-200 bg-amber-50 text-amber-900'
              : t.status === 'approved'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-900';

          return `
          <article class="border border-zinc-200 bg-white p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div class="space-y-2 max-w-2xl">
              <div class="flex flex-wrap items-center gap-3">
                <span class="text-sm font-medium text-zinc-950">${UI.escapeHtml(t.customerName)}</span>
                <span class="text-xs text-zinc-400">&middot; ${UI.escapeHtml(t.productTitle)}</span>
                <span class="px-2 py-0.5 text-[10px] uppercase tracking-wider border ${badgeClass}">${UI.escapeHtml(t.status)}</span>
              </div>
              <div class="flex items-center gap-1 text-zinc-950">
                ${'<i data-lucide="star" class="w-3.5 h-3.5 fill-zinc-950"></i>'.repeat(t.rating)}
                <span class="text-xs text-zinc-400 ml-2">${UI.formatDate(t.submittedAt)}</span>
              </div>
              <p class="text-sm text-zinc-700 leading-relaxed">"${UI.escapeHtml(t.content)}"</p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button type="button" data-test-view="${t._id}" class="cloth-btn-secondary !py-2 !px-3.5 !text-[11px]">
                View Details
              </button>
              ${
                t.status !== 'approved'
                  ? `<button type="button" data-test-approve="${t._id}" class="cloth-btn-primary !py-2 !px-3.5 !text-[11px]">Approve</button>`
                  : ''
              }
              ${
                t.status !== 'rejected'
                  ? `<button type="button" data-test-reject="${t._id}"
                      class="px-3.5 py-2 text-[11px] uppercase tracking-wider border border-rose-200 text-rose-900 hover:bg-rose-50 transition-colors">
                      Reject
                    </button>`
                  : ''
              }
            </div>
          </article>
        `;
        })
        .join('');

      listEl.querySelectorAll('[data-test-approve]').forEach((btn) => {
        btn.addEventListener('click', () => {
          Store.updateTestimonialStatus(btn.getAttribute('data-test-approve'), 'approved');
          UI.showToast('Testimonial approved.');
          renderAdminShell('testimonials', 'Testimonials');
          render();
        });
      });

      listEl.querySelectorAll('[data-test-reject]').forEach((btn) => {
        btn.addEventListener('click', () => {
          Store.updateTestimonialStatus(btn.getAttribute('data-test-reject'), 'rejected');
          UI.showToast('Testimonial rejected.');
          renderAdminShell('testimonials', 'Testimonials');
          render();
        });
      });

      listEl.querySelectorAll('[data-test-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = all.find((x) => x._id === btn.getAttribute('data-test-view'));
          if (!item) return;
          UI.openModal({
            title: 'Testimonial Details',
            subtitle: `Submitted ${UI.formatDate(item.submittedAt, true)}`,
            bodyHtml: `
              <div class="space-y-4 text-xs">
                <div class="grid grid-cols-2 gap-4 border border-zinc-200 p-4">
                  <div>
                    <p class="text-zinc-400 uppercase tracking-wider text-[10px]">Customer</p>
                    <p class="text-zinc-950 font-medium mt-1">${UI.escapeHtml(item.customerName)}</p>
                    <p class="text-zinc-500">${UI.escapeHtml(item.customerEmail)}</p>
                  </div>
                  <div>
                    <p class="text-zinc-400 uppercase tracking-wider text-[10px]">Product &amp; Rating</p>
                    <p class="text-zinc-950 font-medium mt-1">${UI.escapeHtml(item.productTitle)}</p>
                    <p class="text-zinc-600">${item.rating} / 5 stars</p>
                  </div>
                </div>
                <div class="border border-zinc-200 p-4">
                  <p class="text-zinc-400 uppercase tracking-wider text-[10px] mb-2">Review Content</p>
                  <p class="text-sm text-zinc-800 leading-relaxed">"${UI.escapeHtml(item.content)}"</p>
                </div>
              </div>
            `,
            footerHtml: `<button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Close</button>`,
          });
        });
      });

      UI.refreshIcons();
    }

    render();
  }

  // ---------------- Page 7: Contact Messages Inbox ----------------
  function initAdminMessages() {
    const params = new URLSearchParams(window.location.search);
    let currentFilter = params.get('filter') || 'unread';
    if (!['unread', 'read', 'all'].includes(currentFilter)) currentFilter = 'unread';

    const perms = Store.getPermissions();
    const tabsEl = document.getElementById('messages-tabs');
    const listEl = document.getElementById('messages-list');
    const replyNotice = document.getElementById('messages-reply-notice');

    if (replyNotice && !perms.canReplyMessages) {
      replyNotice.innerHTML = `
        <div class="border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-600 flex items-start gap-2.5">
          <i data-lucide="info" class="w-4 h-4 text-zinc-700 shrink-0 mt-0.5"></i>
          <span>Inbox supports reading and read/unread triage. Outbound reply dispatch is omitted until connected to a backend mail service.</span>
        </div>
      `;
    }

    function render() {
      const all = Store.getContactMessages({ filter: 'all' });
      const unreadCount = all.filter((m) => !m.isRead).length;
      const readCount = all.filter((m) => m.isRead).length;

      tabsEl.innerHTML = [
        { id: 'unread', label: `Unread (${unreadCount})` },
        { id: 'read', label: `Read (${readCount})` },
        { id: 'all', label: `All (${all.length})` },
      ]
        .map((t) => {
          const active = t.id === currentFilter;
          return `
          <button type="button" data-msg-tab="${t.id}"
            class="px-4 py-2.5 text-xs uppercase tracking-[0.12em] border-b-2 transition-colors ${
              active
                ? 'border-zinc-950 text-zinc-950 font-medium'
                : 'border-transparent text-zinc-500 hover:text-zinc-950'
            }">
            ${t.label}
          </button>
        `;
        })
        .join('');

      tabsEl.querySelectorAll('[data-msg-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          currentFilter = btn.getAttribute('data-msg-tab');
          render();
        });
      });

      const items = Store.getContactMessages({ filter: currentFilter });
      if (!items.length) {
        listEl.innerHTML = `<div class="border border-zinc-200 bg-zinc-50 p-12 text-center text-xs text-zinc-500">No messages in this view.</div>`;
        return;
      }

      listEl.innerHTML = items
        .map(
          (m) => `
          <article class="border ${!m.isRead ? 'border-zinc-900 bg-white' : 'border-zinc-200 bg-zinc-50/50'} p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div class="space-y-1.5 min-w-0 max-w-2xl">
              <div class="flex flex-wrap items-center gap-2.5">
                ${
                  !m.isRead
                    ? '<span class="px-2 py-0.5 text-[10px] uppercase tracking-wider bg-zinc-950 text-white">Unread</span>'
                    : '<span class="px-2 py-0.5 text-[10px] uppercase tracking-wider border border-zinc-200 text-zinc-500">Read</span>'
                }
                <h3 class="text-sm font-medium text-zinc-950">${UI.escapeHtml(m.subject)}</h3>
              </div>
              <p class="text-xs text-zinc-500">
                From <span class="text-zinc-900">${UI.escapeHtml(m.senderName)}</span> (${UI.escapeHtml(m.email)}) &middot; ${UI.formatDate(m.submittedAt, true)}
              </p>
              <p class="text-sm text-zinc-700 line-clamp-2 pt-1">${UI.escapeHtml(m.message)}</p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button type="button" data-msg-view="${m._id}" class="cloth-btn-primary !py-2 !px-3.5 !text-[11px]">
                View Message
              </button>
              <button type="button" data-msg-toggle="${m._id}" data-next-read="${!m.isRead}"
                class="cloth-btn-secondary !py-2 !px-3.5 !text-[11px]">
                ${m.isRead ? 'Mark Unread' : 'Mark as Read'}
              </button>
            </div>
          </article>
        `
        )
        .join('');

      listEl.querySelectorAll('[data-msg-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-msg-toggle');
          const nextRead = btn.getAttribute('data-next-read') === 'true';
          Store.toggleMessageRead(id, nextRead);
          UI.showToast(nextRead ? 'Message marked as read.' : 'Message marked as unread.');
          renderAdminShell('messages', 'Contact Messages');
          render();
        });
      });

      listEl.querySelectorAll('[data-msg-view]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const msg = all.find((x) => x._id === btn.getAttribute('data-msg-view'));
          if (!msg) return;
          if (!msg.isRead) {
            Store.toggleMessageRead(msg._id, true);
            renderAdminShell('messages', 'Contact Messages');
            render();
          }
          UI.openModal({
            title: msg.subject,
            subtitle: `From ${msg.senderName} (${msg.email}) · ${UI.formatDate(msg.submittedAt, true)}`,
            bodyHtml: `
              <div class="border border-zinc-200 bg-zinc-50 p-5 text-sm text-zinc-800 leading-relaxed whitespace-pre-line">
                ${UI.escapeHtml(msg.message)}
              </div>
            `,
            footerHtml: `<button type="button" data-cloth-modal-close class="cloth-btn-secondary !py-2 !px-4 !text-xs">Close</button>`,
          });
        });
      });

      UI.refreshIcons();
    }

    render();
  }

  // ---------------- Page 8: Website Content & Policies ----------------
  function initAdminWebsiteContent() {
    const content = Store.getWebsiteContent();
    const sections = [
      { id: 'about', label: 'About Us', data: content.aboutUs, liveUrl: '../storefront/about.html' },
      { id: 'privacy', label: 'Privacy Policy', data: content.policies.privacy, liveUrl: '../storefront/policies/privacy.html' },
      { id: 'terms', label: 'Terms and Conditions', data: content.policies.terms, liveUrl: '../storefront/policies/terms.html' },
      { id: 'shipping', label: 'Shipping Policy', data: content.policies.shipping, liveUrl: '../storefront/policies/shipping.html' },
      { id: 'returns', label: 'Returns and Refund Policy', data: content.policies.returns, liveUrl: '../storefront/policies/returns.html' },
    ];

    let activeId = 'about';
    const tabsEl = document.getElementById('content-tabs');
    const panelEl = document.getElementById('content-panel');

    function render() {
      tabsEl.innerHTML = sections
        .map((s) => {
          const active = s.id === activeId;
          return `
          <button type="button" data-content-tab="${s.id}"
            class="px-4 py-2.5 text-xs uppercase tracking-[0.1em] border-b-2 whitespace-nowrap transition-colors ${
              active
                ? 'border-zinc-950 text-zinc-950 font-medium'
                : 'border-transparent text-zinc-500 hover:text-zinc-950'
            }">
            ${UI.escapeHtml(s.label)}
          </button>
        `;
        })
        .join('');

      tabsEl.querySelectorAll('[data-content-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeId = btn.getAttribute('data-content-tab');
          render();
        });
      });

      const current = sections.find((s) => s.id === activeId);
      panelEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-zinc-200">
          <div>
            <h2 class="font-editorial text-2xl text-zinc-950">${UI.escapeHtml(current.data.title)}</h2>
            <p class="text-xs text-zinc-500 mt-1">Last updated: ${UI.escapeHtml(current.data.updatedAt)}</p>
          </div>
          <a href="${current.liveUrl}" target="_blank" rel="noopener noreferrer"
            class="cloth-btn-secondary !py-2 !px-4 !text-xs">
            View Live Page
            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>

        <div class="space-y-6 pt-6">
          ${current.data.sections
            .map(
              (sec) => `
            <div class="border border-zinc-200 bg-zinc-50/50 p-5">
              <h3 class="text-xs font-medium uppercase tracking-[0.12em] text-zinc-950">${UI.escapeHtml(sec.heading)}</h3>
              <p class="text-sm text-zinc-700 leading-relaxed mt-2">${UI.escapeHtml(sec.body)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      `;

      UI.refreshIcons();
    }

    render();
  }

  // ---------------- Page 9: Settings ----------------
  function initAdminSettings() {
    const cfg = Store.getConfig();
    const perms = Store.getPermissions();
    const statusCfg = Store.getOrderStatusConfig();

    const identityEl = document.getElementById('settings-store-identity');
    const statusesEl = document.getElementById('settings-order-statuses');
    const permsEl = document.getElementById('settings-permissions');
    const resetBtn = document.getElementById('settings-reset-demo-btn');

    if (identityEl) {
      identityEl.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
          <div>
            <p class="text-[11px] uppercase tracking-wider text-zinc-400">Brand Name</p>
            <p class="text-zinc-950 font-medium mt-1">${UI.escapeHtml(cfg.brandName)}</p>
          </div>
          <div>
            <p class="text-[11px] uppercase tracking-wider text-zinc-400">Currency &amp; Locale</p>
            <p class="text-zinc-950 mt-1">${UI.escapeHtml(cfg.currency)} (${UI.escapeHtml(cfg.currencySymbol)}) &middot; ${UI.escapeHtml(cfg.locale)}</p>
          </div>
          <div>
            <p class="text-[11px] uppercase tracking-wider text-zinc-400">Support Email</p>
            <p class="text-zinc-950 mt-1">${UI.escapeHtml(cfg.supportEmail)}</p>
          </div>
          <div>
            <p class="text-[11px] uppercase tracking-wider text-zinc-400">Shipping Rules</p>
            <p class="text-zinc-950 mt-1">${UI.formatCurrency(cfg.standardShippingFee)} flat (Free over ${UI.formatCurrency(cfg.shippingThresholdFree)})</p>
          </div>
          <div class="sm:col-span-2">
            <p class="text-[11px] uppercase tracking-wider text-zinc-400">Studio Location</p>
            <p class="text-zinc-700 mt-1">${UI.escapeHtml(cfg.studioLocation)}</p>
          </div>
        </div>
      `;
    }

    if (statusesEl) {
      statusesEl.innerHTML = `
        <p class="text-xs text-zinc-500 mb-4">${UI.escapeHtml(statusCfg.configurableNote)}</p>
        <div class="flex flex-wrap gap-2.5">
          ${Object.keys(statusCfg.labels)
            .map((key) => UI.renderOrderStatusBadge(key))
            .join('')}
        </div>
      `;
    }

    if (permsEl) {
      const rows = [
        { label: 'Create Products', enabled: perms.canCreateProduct },
        { label: 'Edit Products', enabled: perms.canEditProduct },
        { label: 'Archive / Soft-Delete Products', enabled: perms.canArchiveProduct },
        { label: 'Order Status Workflow Transitions', enabled: perms.canManageOrderStatus },
        { label: 'Outbound Email Replies', enabled: perms.canReplyMessages },
      ];
      permsEl.innerHTML = rows
        .map(
          (r) => `
          <div class="py-3 border-b border-zinc-200 last:border-b-0 flex items-center justify-between text-xs">
            <span class="text-zinc-800">${UI.escapeHtml(r.label)}</span>
            <span class="px-2.5 py-0.5 uppercase tracking-wider border ${
              r.enabled
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-zinc-200 bg-zinc-100 text-zinc-600'
            }">${r.enabled ? 'Authorized' : 'Backend Pending'}</span>
          </div>
        `
        )
        .join('');
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        UI.openConfirmDialog({
          title: 'Reset Demo Store Data',
          message: 'Restore all demo orders, testimonials, messages, customers, and products to their original state?',
          confirmText: 'Reset Demo Data',
          onConfirm: () => {
            Store.resetDemoData();
            window.location.reload();
          },
        });
      });
    }
  }

  // ---------------- Boot ----------------
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.adminPage || 'home';
    const title = document.body.dataset.adminTitle || 'Home';

    renderAdminShell(page, title);

    switch (page) {
      case 'home':
        initAdminHome();
        break;
      case 'products':
        initAdminProducts();
        break;
      case 'categories':
        initAdminCategories();
        break;
      case 'orders':
        initAdminOrders();
        break;
      case 'customers':
        initAdminCustomers();
        break;
      case 'testimonials':
        initAdminTestimonials();
        break;
      case 'messages':
        initAdminMessages();
        break;
      case 'website-content':
        initAdminWebsiteContent();
        break;
      case 'settings':
        initAdminSettings();
        break;
      default:
        break;
    }

    UI.refreshIcons();
  });
})();
