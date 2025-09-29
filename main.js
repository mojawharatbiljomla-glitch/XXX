import './style.css';
import { createIcons, LayoutDashboard, Package, ListOrdered, CreditCard, Tag, FileText, Users, Settings, LogOut, ShoppingCart, AlertTriangle, Menu } from 'lucide';

// Initialize Lucide icons for the static part of the page
createIcons({
  icons: {
    LayoutDashboard,
    Package,
    ListOrdered,
    CreditCard,
    Tag,
    FileText,
    Users,
    Settings,
    LogOut,
    ShoppingCart,
    AlertTriangle,
    Menu
  }
});

// --- Page Content Templates ---
const pageContent = {
  'payment-review': `
    <header class="main-content__header">
      <h2>Payment Review</h2>
    </header>
    <div class="alert alert--warning">
      <i data-lucide="alert-triangle"></i>
      <span>Critical Security Warning</span>
    </div>
    <div class="table-container">
      <table class="payment-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Customer</th>
            <th>Shipping Info</th>
            <th>Product</th>
            <th>Card Number</th>
            <th>Expiry/CVV</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>29/09/2025<br>13:39:20</td>
            <td class="rtl-text">كريمة<br>جوي</td>
            <td class="rtl-text small-text">
              طانطان شارع محمد الخامس<br>
              زنقة تجكانت<br>
              tantan<br>
              0770203951
            </td>
            <td>Acoustic Guitar</td>
            <td>4969822516945537</td>
            <td>07/45 / 234</td>
            <td><button class="btn btn--approve">Approve</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  'overview': `
    <header class="main-content__header">
      <h2>Overview</h2>
    </header>
    <p>Dashboard overview will be displayed here.</p>
  `,
  'products': `
    <header class="main-content__header">
      <h2>Products</h2>
    </header>
    <p>Product management interface will be displayed here.</p>
  `,
  'orders': `
    <header class="main-content__header">
      <h2>All Orders</h2>
    </header>
    <p>Order history and management will be displayed here.</p>
  `,
  'discounts': `
    <header class="main-content__header">
      <h2>Discounts</h2>
    </header>
    <p>Discount code management will be displayed here.</p>
  `,
  'pages': `
    <header class="main-content__header">
      <h2>Pages</h2>
    </header>
    <p>Static page management (e.g., About Us, Contact) will be here.</p>
  `,
  'admins': `
    <header class="main-content__header">
      <h2>Admins</h2>
    </header>
    <p>Admin user management will be displayed here.</p>
  `,
  'settings': `
    <header class="main-content__header">
      <h2>Settings</h2>
    </header>
    <p>Site settings will be configured here.</p>
  `
};

const mainContent = document.querySelector('.main-content');
const sidebar = document.querySelector('.sidebar');
const sidebarNav = document.querySelector('.sidebar__nav');
const sidebarFooter = document.querySelector('.sidebar__footer');
const allSidebarLinks = document.querySelectorAll('.sidebar__nav a, .sidebar__footer a');
const logoLink = document.querySelector('.sidebar__logo-link');

function renderPage(pageName) {
  if (pageContent[pageName]) {
    mainContent.innerHTML = pageContent[pageName];
    // Re-initialize icons for any new content that was just rendered
    createIcons({ icons: { AlertTriangle } });
  } else {
    mainContent.innerHTML = `<header class="main-content__header"><h2>Page Not Found</h2></header><p>The content for this page could not be found.</p>`;
  }
}

function updateActiveLink(pageName) {
  allSidebarLinks.forEach(link => {
    const listItem = link.parentElement;
    if (link.dataset.page === pageName) {
      listItem.classList.add('sidebar__nav-item--active');
    } else {
      listItem.classList.remove('sidebar__nav-item--active');
    }
  });
}

function handleNavigation(event) {
  event.preventDefault();
  const link = event.target.closest('a');
  if (!link || !link.dataset.page) return;

  const pageName = link.dataset.page;

  if (pageName === 'logout') {
    alert('Logout functionality will be implemented once a database and authentication are connected.');
    return;
  }
  
  renderPage(pageName);
  updateActiveLink(pageName);

  // On mobile, close sidebar after navigation
  if (sidebar.classList.contains('is-open')) {
    sidebar.classList.remove('is-open');
  }
}

// --- Event Listeners ---
sidebarNav.addEventListener('click', handleNavigation);
sidebarFooter.addEventListener('click', handleNavigation);

logoLink.addEventListener('click', (event) => {
  event.preventDefault();
  alert('This will navigate to the main storefront. The storefront has not been built yet.');
});

// --- Mobile Sidebar Toggle Logic ---
const toggleBtn = document.querySelector('.sidebar__toggle');

if (toggleBtn && sidebar) {
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('is-open');
  });

  document.addEventListener('click', (event) => {
    const isClickInsideSidebar = sidebar.contains(event.target);
    const isClickOnToggle = toggleBtn.contains(event.target);
    if (!isClickInsideSidebar && !isClickOnToggle && sidebar.classList.contains('is-open')) {
      sidebar.classList.remove('is-open');
    }
  });
}

// --- Initial Application Load ---
function initializeApp() {
    const initialPage = 'payment-review';
    renderPage(initialPage);
    updateActiveLink(initialPage);
}

initializeApp();
