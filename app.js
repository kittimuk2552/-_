/**
 * Client Application Logic for "ตลาดของเหลือใช้ชุมชน" (Community Surplus Marketplace)
 * Vanilla JS SPA router, State manager, LocalStorage Database simulator, 
 * AI analysis emulator, and interactive layout handlers.
 */

// Global State
let state = {
  currentUser: null,
  activeView: 'landing',
  activeDetailId: null,
  activeChatId: null,
  selectedCategory: '',
  selectedType: '',
  searchQuery: '',
  mapActiveId: null,
  theme: 'light',
  
  // Data lists (populated from localStorage or seeded if empty)
  users: [],
  categories: [],
  products: [],
  chats: [],
  messages: [],
  favorites: [],
  notifications: []
};

// Seed Data definition matching schema.sql
const SEED_DATA = {
  users: [
    { id: 1, name: 'สมศักดิ์ แอดมินรักชุมชน', email: 'admin@community.com', role: 'admin', phone: '0812345678', address: 'เทศบาลตำบลโพธาราม อ.โพธาราม จ.ราชบุรี', lat: 13.693450, lng: 99.854230, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=60', status: 'active' },
    { id: 2, name: 'ป้าดี ครัวป้าดี', email: 'padee@restaurant.com', role: 'restaurant', phone: '0898765432', address: '123 ถนนโชคดี ตำบลโพธาราม อ.โพธาราม จ.ราชบุรี', lat: 13.694120, lng: 99.851230, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=60', status: 'active' },
    { id: 3, name: 'เจ๊หมวย หมูกระทะเกาหลี', email: 'muay@restaurant.com', role: 'restaurant', phone: '0867891234', address: '45/8 ถนนเลียบน้ำ ตำบลโพธาราม อ.โพธาราม จ.ราชบุรี', lat: 13.696340, lng: 99.856780, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=60', status: 'active' },
    { id: 4, name: 'สมชาย ชาวสวนโพธาราม', email: 'somchai@farmer.com', role: 'farmer', phone: '0854321098', address: '99 หมู่ 3 ตำบลบ้านฆ้อง อ.โพธาราม จ.ราชบุรี', lat: 13.712100, lng: 99.845100, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=60', status: 'active' },
    { id: 5, name: 'ยายเนียม เกษตรพอเพียง', email: 'neam@farmer.com', role: 'farmer', phone: '0821357924', address: '15 หมู่ 2 ตำบลคลองตาคต อ.โพธาราม จ.ราชบุรี', lat: 13.682300, lng: 99.831200, avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=60', status: 'active' },
    { id: 6, name: 'เสี่ยเจริญ ของเก่าค้างสต็อก', email: 'charoen@merchant.com', role: 'merchant', phone: '0845612379', address: '210 ถนนพานิชย์ ตำบลโพธาราม อ.โพธาราม จ.ราชบุรี', lat: 13.692300, lng: 99.853100, avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=120&auto=format&fit=crop&q=60', status: 'active' },
    { id: 7, name: 'วันดี รักโลก', email: 'wandee@citizen.com', role: 'citizen', phone: '0836541298', address: '11 ถนนมิตรภาพ ตำบลโพธาราม อ.โพธาราม จ.ราชบุรี', lat: 13.691230, lng: 99.852450, avatar: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=120&auto=format&fit=crop&q=60', status: 'active' },
    { id: 8, name: 'กิตติศักดิ์ ใจดี', email: 'kittisak@citizen.com', role: 'citizen', phone: '0879654123', address: '88/4 หมู่ 1 ตำบลท่าชุมพล อ.โพธาราม จ.ราชบุรี', lat: 13.701200, lng: 99.864500, avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&auto=format&fit=crop&q=60', status: 'active' }
  ],
  categories: [
    { id: 1, name: 'เตาหมูกระทะ', parent_category: 'หมวดร้านอาหาร', icon: 'fa-utensils' },
    { id: 2, name: 'โต๊ะและเก้าอี้ร้านอาหาร', parent_category: 'หมวดร้านอาหาร', icon: 'fa-chair' },
    { id: 3, name: 'ชามและจาน', parent_category: 'หมวดร้านอาหาร', icon: 'fa-glass-water' },
    { id: 4, name: 'ตู้แช่', parent_category: 'หมวดร้านอาหาร', icon: 'fa-snowflake' },
    { id: 5, name: 'ถังน้ำแข็ง', parent_category: 'หมวดร้านอาหาร', icon: 'fa-box' },
    { id: 6, name: 'กระถางต้นไม้', parent_category: 'หมวดเกษตร', icon: 'fa-seedling' },
    { id: 7, name: 'เมล็ดพันธุ์และต้นกล้า', parent_category: 'หมวดเกษตร', icon: 'fa-leaf' },
    { id: 8, name: 'อุปกรณ์ทำสวน', parent_category: 'หมวดเกษตร', icon: 'fa-screwdriver-wrench' },
    { id: 9, name: 'ปุ๋ยเหลือใช้', parent_category: 'หมวดเกษตร', icon: 'fa-recycle' },
    { id: 10, name: 'ตะกร้าและลังใส่ผลผลิต', parent_category: 'หมวดเกษตร', icon: 'fa-basket-shopping' },
    { id: 11, name: 'หนังสือ', parent_category: 'หมวดทั่วไป', icon: 'fa-book' },
    { id: 12, name: 'เสื้อผ้าและเครื่องแต่งกาย', parent_category: 'หมวดทั่วไป', icon: 'fa-shirt' },
    { id: 13, name: 'เฟอร์นิเจอร์', parent_category: 'หมวดทั่วไป', icon: 'fa-couch' },
    { id: 14, name: 'เครื่องใช้ไฟฟ้า', parent_category: 'หมวดทั่วไป', icon: 'fa-tv' },
    { id: 15, name: 'ของใช้ในบ้าน', parent_category: 'หมวดทั่วไป', icon: 'fa-house-user' }
  ],
  products: [
    { id: 1, title: 'เตาหมูกระทะทองเหลืองสภาพดี 10 ชุด', description: 'ปิดกิจการย่อย ต้องการระบายเตาหมูกระทะทองเหลืองอย่างหนา ขนาด 30 ซม. สภาพยังดีมาก ใช้งานได้ปกติ แถมช่องใส่ถ่านเหล็กให้ด้วย', category_id: 1, price: 150, quantity: 10, type: 'sale', swap_item_desired: null, status: 'active', user_id: 2, location_name: 'ครัวป้าดี โพธาราม', lat: 13.694120, lng: 99.851230, views: 124, waste_weight: 25.0, carbon_saved: 47.50, images: ['https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60', 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=60'] },
    { id: 2, title: 'จานเมลามีนสีขาวมือสอง 50 ใบ', description: 'ชามและจานเมลามีนสีขาวสำหรับร้านอาหาร ขนาด 8 นิ้ว มีรอยขีดข่วนจากการใช้งานบ้างแต่ไม่แตกหัก ขอคนรับสภาพได้ เหมาะสำหรับร้านเปิดใหม่ที่ต้องการประหยัดงบ', category_id: 3, price: 0, quantity: 50, type: 'giveaway', swap_item_desired: null, status: 'active', user_id: 2, location_name: 'ครัวป้าดี โพธาราม', lat: 13.694120, lng: 99.851230, views: 98, waste_weight: 10.0, carbon_saved: 19.00, images: ['https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&auto=format&fit=crop&q=60'] },
    { id: 3, title: 'ถังน้ำแข็งพลาสติกแดง 100 ลิตร', description: 'ถังน้ำแข็งพลาสติกสีแดง ขนาด 100 ลิตร สภาพ 80% หูหิ้วยังแข็งแรง มีท่อระบายน้ำทิ้งด้านล่างปกติ ไม่รั่วซึม อยากแลกกับเก้าอี้พลาสติกพนักพิง 4 ตัว', category_id: 5, price: 0, quantity: 1, type: 'swap', swap_item_desired: 'เก้าอี้พลาสติกพนักพิง 4 ตัว', status: 'active', user_id: 3, location_name: 'เจ๊หมวย หมูกระทะ', lat: 13.696340, lng: 99.856780, views: 54, waste_weight: 8.0, carbon_saved: 15.20, images: ['https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=60'] },
    { id: 4, title: 'ตู้แช่แข็งฝาทึบ Sanden ใช้งานได้ปกติ', description: 'ตู้แช่ฝาทึบ ยี่ห้อ Sanden Intercool ขนาด 7 คิว ใช้งานมา 3 ปี เครื่องยังเย็นจัด เหมาะสำหรับแช่เนื้อสัตว์หรือไอศกรีม อยากส่งต่อเพราะเปลี่ยนขนาดตู้แช่ใหญ่ขึ้น', category_id: 4, price: 3200, quantity: 1, type: 'sale', swap_item_desired: null, status: 'pending', user_id: 3, location_name: 'เจ๊หมวย หมูกระทะ', lat: 13.696340, lng: 99.856780, views: 12, waste_weight: 45.0, carbon_saved: 210.00, images: ['https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=600&auto=format&fit=crop&q=60'] },
    { id: 5, title: 'กระถางพลาสติกดำ 6 นิ้ว 100 ใบ', description: 'กระถางดำปลูกต้นไม้ขนาด 6 นิ้ว ซื้อมาเกินไม่ได้ใช้งาน สภาพใหม่เอี่ยมซ้อนกันอยู่ ขอแบ่งปันคนในชุมชนนำไปปลูกผักสวนครัว หรือเอาอะไรมาแลกก็ได้เสนอมาเลย', category_id: 6, price: 0, quantity: 100, type: 'swap', swap_item_desired: 'เมล็ดผักสวนครัว หรือ ปุ๋ยคอก', status: 'active', user_id: 4, location_name: 'สวนโพธาราม สมชาย', lat: 13.712100, lng: 99.845100, views: 86, waste_weight: 5.0, carbon_saved: 9.50, images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&auto=format&fit=crop&q=60'] },
    { id: 6, title: 'ปุ๋ยมูลโคหมักพร้อมใช้ 20 กระสอบ', description: 'ปุ๋ยขี้วัวแท้หมักชีวภาพ แห้งสนิทไม่มีกลิ่นฉุน บรรจุใส่กระสอบปุ๋ยประมาณ 15 กก. มีเยอะมากแบ่งขายราคาถูกสำหรับคนรักต้นไม้', category_id: 9, price: 30, quantity: 20, type: 'sale', swap_item_desired: null, status: 'active', user_id: 4, location_name: 'สวนโพธาราม สมชาย', lat: 13.712100, lng: 99.845100, views: 142, waste_weight: 300.0, carbon_saved: 120.00, images: ['https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=60'] },
    { id: 7, title: 'เมล็ดพันธุ์ฟักทองพื้นบ้านและน้ำเต้า', description: 'เมล็ดพันธุ์ตากแห้ง เก็บจากผลแก่จัดที่สวน อัตราการงอกสูง แจกฟรีคนละ 1 ซอง (ซองละประมาณ 30 เมล็ด) มารับเองได้เลยค่ะ หรือถ้ามีเมล็ดผักอื่นมาแลกเปลี่ยนก็ยินดี', category_id: 7, price: 0, quantity: 15, type: 'giveaway', swap_item_desired: null, status: 'active', user_id: 5, location_name: 'บ้านสวนยายเนียม', lat: 13.682300, lng: 99.831200, views: 45, waste_weight: 0.5, carbon_saved: 0.95, images: ['https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=600&auto=format&fit=crop&q=60'] },
    { id: 8, title: 'พัดลมตั้งโต๊ะค้างสต็อก 16 นิ้ว 3 ตัว', description: 'พัดลมยี่ห้อทั่วไป ขนาด 16 นิ้ว สินค้าตัวโชว์ค้างสต็อก มีฝุ่นเกาะและกล่องบุบเล็กน้อย แต่ใช้งานได้ 100% ลมแรงปกติ ขอขายราคาพิเศษช่วยเหลือชุมชน', category_id: 14, price: 290, quantity: 3, type: 'sale', swap_item_desired: null, status: 'active', user_id: 6, location_name: 'ร้านเสี่ยเจริญพานิชย์', lat: 13.692300, lng: 99.853100, views: 110, waste_weight: 12.0, carbon_saved: 48.00, images: ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&auto=format&fit=crop&q=60'] },
    { id: 9, title: 'โซฟาไม้สักเก่าคลาสสิก แลกโต๊ะทำงาน', description: 'โซฟาไม้สักยาว มีรอยตามการใช้งานตามกาลเวลา โครงสร้างแข็งแรงดีมาก ต้องการแลกกับโต๊ะทำงานไม้หรือเหล็กสภาพใช้งานได้ 1 ตัว เพื่อให้ลูกใช้ทำการเรียน', category_id: 13, price: 0, quantity: 1, type: 'swap', swap_item_desired: 'โต๊ะทำงาน 1 ตัว', status: 'active', user_id: 7, location_name: 'บ้านพักวันดี', lat: 13.691230, lng: 99.852450, views: 215, waste_weight: 35.0, carbon_saved: 85.00, images: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&auto=format&fit=crop&q=60'] },
    { id: 10, title: 'เสื้อผ้าเด็กมือสองสภาพดี 0-2 ขวบ', description: 'รวมเสื้อผ้าเด็กอ่อน บอดี้สูท เสื้อ กางเกง ประมาณ 20 ชิ้น สภาพดีมากซักทำความสะอาดแล้วอย่างดี แจกฟรีให้คุณแม่ที่จำเป็นต้องใช้เพื่อช่วยประหยัดค่าใช้จ่าย', category_id: 12, price: 0, quantity: 1, type: 'giveaway', swap_item_desired: null, status: 'active', user_id: 7, location_name: 'บ้านพักวันดี', lat: 13.691230, lng: 99.852450, views: 67, waste_weight: 3.0, carbon_saved: 12.00, images: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&auto=format&fit=crop&q=60'] }
  ],
  chats: [
    { id: 1, buyer_id: 7, seller_id: 2, product_id: 2 }
  ],
  messages: [
    { id: 1, chat_id: 1, sender_id: 7, text: 'สวัสดีค่ะป้าดี จานเมลามีนยังอยู่ไหมคะ?', image: null, timestamp: '1 ชั่วโมงที่แล้ว' },
    { id: 2, chat_id: 1, sender_id: 2, text: 'สวัสดีจ้า ยังอยู่ครบเลยจ้า มารับได้เลย', image: null, timestamp: '50 นาทีที่แล้ว' },
    { id: 3, chat_id: 1, sender_id: 7, text: 'สะดวกรับวันเสาร์ช่วงบ่ายค่ะ ป้าดีสะดวกไหมคะ?', image: null, timestamp: '10 นาทีที่แล้ว' }
  ],
  favorites: [
    { user_id: 7, product_id: 3 },
    { user_id: 7, product_id: 5 }
  ],
  notifications: [
    { id: 1, user_id: 2, title: 'มีข้อความใหม่', message: 'คุณ วันดี รักโลก ส่งข้อความหาคุณเกี่ยวกับ จานเมลามีนสีขาวมือสอง 50 ใบ', type: 'message', reference_id: 1, is_read: false, created_at: '10 นาทีที่แล้ว' },
    { id: 2, user_id: 3, title: 'มีคนสนใจสินค้า', message: 'มีผู้ใช้สนใจ ถังน้ำแข็งพลาสติกแดง 100 ลิตร ของคุณและเพิ่มลงในรายการโปรด', type: 'interest', reference_id: 3, is_read: true, created_at: '2 ชั่วโมงที่แล้ว' },
    { id: 3, user_id: 4, title: 'คำขอแลกเปลี่ยนสินค้า', message: 'คุณ กิตติศักดิ์ ใจดี ต้องการแลกเปลี่ยน กระถางพลาสติกดำ 6 นิ้ว 100 ใบ ของคุณ', type: 'swap', reference_id: 5, is_read: false, created_at: '1 วันที่แล้ว' }
  ]
};

// Initialize Database Function
function initDatabase() {
  const getOrSet = (key, def) => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify(def));
      return def;
    }
    return JSON.parse(localStorage.getItem(key));
  };

  state.users = getOrSet('comm_users', SEED_DATA.users);
  state.categories = getOrSet('comm_categories', SEED_DATA.categories);
  state.products = getOrSet('comm_products', SEED_DATA.products);
  state.chats = getOrSet('comm_chats', SEED_DATA.chats);
  state.messages = getOrSet('comm_messages', SEED_DATA.messages);
  state.favorites = getOrSet('comm_favorites', SEED_DATA.favorites);
  state.notifications = getOrSet('comm_notifications', SEED_DATA.notifications);

  // Set default logged in user (Wandee - general citizen)
  if (!state.currentUser) {
    const savedUser = localStorage.getItem('comm_current_user');
    if (savedUser) {
      state.currentUser = JSON.parse(savedUser);
    } else {
      state.currentUser = state.users.find(u => u.id === 7); // Default Wandee
      localStorage.setItem('comm_current_user', JSON.stringify(state.currentUser));
    }
  }
}

// Save to LocalStorage helper
function saveState(key) {
  switch(key) {
    case 'users': localStorage.setItem('comm_users', JSON.stringify(state.users)); break;
    case 'products': localStorage.setItem('comm_products', JSON.stringify(state.products)); break;
    case 'chats': localStorage.setItem('comm_chats', JSON.stringify(state.chats)); break;
    case 'messages': localStorage.setItem('comm_messages', JSON.stringify(state.messages)); break;
    case 'favorites': localStorage.setItem('comm_favorites', JSON.stringify(state.favorites)); break;
    case 'notifications': localStorage.setItem('comm_notifications', JSON.stringify(state.notifications)); break;
    case 'currentUser': localStorage.setItem('comm_current_user', JSON.stringify(state.currentUser)); break;
  }
}

// Helper: Haversine distance calculator
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of earth in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return parseFloat((R * c).toFixed(2));
}

// Router/Navigation handler
function navigateTo(view, param = null) {
  // Update State
  state.activeView = view;
  if (view === 'detail') state.activeDetailId = parseInt(param);
  if (view === 'chat') state.activeChatId = param ? parseInt(param) : null;
  
  // Update UI active views
  document.querySelectorAll('.view-section').forEach(el => {
    el.classList.remove('active');
  });
  
  const targetSection = document.getElementById(`${view}-section`);
  if (targetSection) {
    targetSection.classList.add('active');
  }
  
  // Highlight navigation links
  document.querySelectorAll('.desktop-nav a, .mobile-nav-item').forEach(el => {
    el.classList.remove('active');
    const targetView = el.getAttribute('data-view');
    if (targetView === view || (view === 'marketplace' && targetView === 'category')) {
      el.classList.add('active');
    }
  });

  // Top header user info refresh
  renderHeaderProfile();

  // Scroll to top
  window.scrollTo(0, 0);

  // Trigger view specific rendering
  switch(view) {
    case 'landing': renderLanding(); break;
    case 'marketplace': renderMarketplace(); break;
    case 'detail': renderDetail(state.activeDetailId); break;
    case 'add-product': renderAddProduct(); break;
    case 'chat': renderChatRoom(state.activeChatId); break;
    case 'profile': renderProfile(); break;
    case 'favorite': renderFavorites(); break;
    case 'notifications': renderNotifications(); break;
    case 'nearby-map': renderNearbyMap(); break;
    case 'admin': renderAdminDashboard(); break;
  }
}

// Render Profile Header
function renderHeaderProfile() {
  const profileContainer = document.getElementById('user-profile-widget');
  if (profileContainer && state.currentUser) {
    profileContainer.innerHTML = `
      <div class="user-profile-trigger" onclick="navigateTo('profile')">
        <img src="${state.currentUser.avatar}" alt="${state.currentUser.name}">
        <span>${state.currentUser.name.split(' ')[0]}</span>
      </div>
    `;
  }
  
  // Update Unread Notification count
  const unreadNotifs = state.notifications.filter(n => n.user_id === state.currentUser.id && !n.is_read).length;
  const badge = document.getElementById('notif-badge');
  if (badge) {
    if (unreadNotifs > 0) {
      badge.style.display = 'flex';
      badge.innerText = unreadNotifs;
    } else {
      badge.style.display = 'none';
    }
  }

  // Update Unread Chat count in navigation
  const myChatIds = state.chats
    .filter(c => c.buyer_id === state.currentUser.id || c.seller_id === state.currentUser.id)
    .map(c => c.id);
  
  // Toggle Admin Nav Button visibility
  const adminLinks = document.querySelectorAll('.admin-only-nav');
  adminLinks.forEach(link => {
    if (state.currentUser.role === 'admin') {
      link.style.display = 'flex';
    } else {
      link.style.display = 'none';
    }
  });
}

// 1. LANDING PAGE
function renderLanding() {
  // Render Stats
  const activeProducts = state.products.filter(p => p.status === 'active');
  document.getElementById('landing-stat-members').innerText = state.users.length;
  document.getElementById('landing-stat-listings').innerText = activeProducts.length;
  document.getElementById('landing-stat-sales').innerText = activeProducts.filter(p => p.type === 'sale').length;
  document.getElementById('landing-stat-giveaway').innerText = activeProducts.filter(p => p.type === 'giveaway').length;

  // Render 4 recommended products
  const recommendedList = document.getElementById('recommended-grid');
  recommendedList.innerHTML = '';
  
  // Sort by views desc
  const top4 = [...activeProducts].sort((a,b) => b.views - a.views).slice(0, 4);
  
  top4.forEach(p => {
    recommendedList.appendChild(createProductCard(p));
  });
}

// Product Card HTML Creator helper
function createProductCard(p) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.onclick = () => navigateTo('detail', p.id);
  
  const owner = state.users.find(u => u.id === p.user_id);
  const distance = calculateDistance(state.currentUser.lat, state.currentUser.lng, p.lat, p.lng);
  
  let priceText = '';
  if (p.type === 'sale') {
    priceText = `฿${p.price}`;
  } else if (p.type === 'giveaway') {
    priceText = 'แจกฟรี';
  } else {
    priceText = 'แลกเปลี่ยน';
  }

  const isFav = state.favorites.some(f => f.user_id === state.currentUser.id && f.product_id === p.id);

  card.innerHTML = `
    <div class="card-img-container">
      <div class="type-tag ${p.type}">${p.type === 'sale' ? 'ขายต่อ' : p.type === 'giveaway' ? 'แจกฟรี' : 'แลกเปลี่ยน'}</div>
      <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(event, ${p.id})">
        <i class="fa-heart ${isFav ? 'fa-solid' : 'fa-regular'}"></i>
      </button>
      <img src="${p.images[0]}" alt="${p.title}">
      ${p.carbon_saved > 0 ? `
        <div class="card-eco-label">
          <i class="fa-solid fa-leaf"></i>
          <span>ลด CO2 ${p.carbon_saved} kg</span>
        </div>
      ` : ''}
    </div>
    <div class="card-body">
      <h3 class="card-title">${p.title}</h3>
      <p class="card-desc">${p.description}</p>
      
      ${p.type === 'swap' && p.swap_item_desired ? `
        <div style="margin-top:-6px; margin-bottom:12px; font-size:11px; background:#FFF3E0; padding:4px 8px; border-radius:4px; border:1px solid #FFE082; display:flex; gap:6px; align-items:center;">
          <i class="fa-solid fa-rotate text-orange" style="color:var(--accent-color)"></i>
          <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:90%;">ต้องการแลก: <strong>${p.swap_item_desired}</strong></span>
        </div>
      ` : ''}

      <div class="card-footer">
        <span class="card-price ${p.type !== 'sale' ? 'free' : ''}">${priceText}</span>
        <div class="card-location">
          <i class="fa-solid fa-location-dot"></i>
          <span>${p.location_name} (${distance} กม.)</span>
        </div>
      </div>
    </div>
  `;
  return card;
}

// Favorite Toggle Helper
function toggleFavorite(e, prodId) {
  e.stopPropagation();
  e.preventDefault();
  
  const index = state.favorites.findIndex(f => f.user_id === state.currentUser.id && f.product_id === prodId);
  if (index === -1) {
    state.favorites.push({ user_id: state.currentUser.id, product_id: prodId });
    showToast('บันทึกสินค้าในรายการโปรดเรียบร้อย');
  } else {
    state.favorites.splice(index, 1);
    showToast('ลบออกจากรายการโปรดแล้ว');
  }
  
  saveState('favorites');
  navigateTo(state.activeView, state.activeDetailId || state.activeChatId);
}

// Show message alert toast
function showToast(msg) {
  let toast = document.getElementById('toast-alert');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-alert';
    toast.style.cssText = `
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(33, 33, 33, 0.9);
      color: white;
      padding: 10px 24px;
      border-radius: 30px;
      font-size: 13px;
      z-index: 999;
      box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      animation: fadeIn 0.3s forwards;
      pointer-events: none;
    `;
    document.body.appendChild(toast);
  }
  toast.innerText = msg;
  toast.style.display = 'block';
  
  setTimeout(() => {
    toast.style.display = 'none';
  }, 2500);
}


// 2. MARKETPLACE & CATEGORIES
function renderMarketplace() {
  const listContainer = document.getElementById('marketplace-grid');
  listContainer.innerHTML = '';
  
  // Show active filters
  document.getElementById('market-filter-cat').value = state.selectedCategory;
  document.getElementById('market-filter-type').value = state.selectedType;
  document.getElementById('market-search-input').value = state.searchQuery;

  // Filter listings
  let filtered = state.products.filter(p => p.status === 'active');
  
  if (state.selectedCategory) {
    filtered = filtered.filter(p => {
      const cat = state.categories.find(c => c.id === p.category_id);
      return cat && cat.parent_category === state.selectedCategory;
    });
  }
  
  if (state.selectedType) {
    filtered = filtered.filter(p => p.type === state.selectedType);
  }
  
  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }

  // Calculate distance & sort by nearest
  filtered = filtered.map(p => {
    const dist = calculateDistance(state.currentUser.lat, state.currentUser.lng, p.lat, p.lng);
    return { ...p, currentDistance: dist };
  });
  
  filtered.sort((a, b) => a.currentDistance - b.currentDistance);

  // Render cards
  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; margin-bottom: 1rem; color: var(--text-light);"></i>
        <p>ไม่พบสินค้าตามตัวเลือกที่ค้นหาในบริเวณนี้</p>
      </div>
    `;
  } else {
    filtered.forEach(p => {
      listContainer.appendChild(createProductCard(p));
    });
  }
}

// Filter Event Listeners setup
document.getElementById('market-search-btn').onclick = () => {
  state.searchQuery = document.getElementById('market-search-input').value;
  renderMarketplace();
};

document.getElementById('market-search-input').onkeyup = (e) => {
  if (e.key === 'Enter') {
    state.searchQuery = document.getElementById('market-search-input').value;
    renderMarketplace();
  }
};

document.getElementById('market-filter-cat').onchange = (e) => {
  state.selectedCategory = e.target.value;
  renderMarketplace();
};

document.getElementById('market-filter-type').onchange = (e) => {
  state.selectedType = e.target.value;
  renderMarketplace();
};

function selectCategoryLanding(catName) {
  state.selectedCategory = catName;
  navigateTo('marketplace');
}


// 3. PRODUCT DETAIL PAGE
function renderDetail(id) {
  const p = state.products.find(prod => prod.id === id);
  if (!p) {
    navigateTo('marketplace');
    return;
  }
  
  // Increment view
  p.views = (p.views || 0) + 1;
  saveState('products');
  
  const owner = state.users.find(u => u.id === p.user_id);
  const distance = calculateDistance(state.currentUser.lat, state.currentUser.lng, p.lat, p.lng);
  
  // Set Main Image
  const mainImg = document.getElementById('detail-main-img');
  mainImg.src = p.images[0];
  
  // Set Thumbnails
  const thumbRow = document.getElementById('detail-thumb-row');
  thumbRow.innerHTML = '';
  p.images.forEach((img, idx) => {
    const thumb = document.createElement('div');
    thumb.className = `thumbnail-item ${idx === 0 ? 'active' : ''}`;
    thumb.innerHTML = `<img src="${img}" alt="${p.title}">`;
    thumb.onclick = () => {
      mainImg.src = img;
      document.querySelectorAll('.thumbnail-item').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    };
    thumbRow.appendChild(thumb);
  });

  // Texts
  document.getElementById('detail-title').innerText = p.title;
  document.getElementById('detail-desc').innerText = p.description;
  document.getElementById('detail-quantity').innerText = p.quantity;
  document.getElementById('detail-location').innerText = `${p.location_name} (${distance} กม. จากบ้านคุณ)`;
  
  // Price/Action badges
  const priceContainer = document.getElementById('detail-price-box');
  let typeBadge = '';
  if (p.type === 'sale') {
    priceContainer.innerHTML = `<div class="product-detail-price">฿${p.price}</div>`;
    typeBadge = '<span class="type-tag sale">ขายต่อ</span>';
  } else if (p.type === 'giveaway') {
    priceContainer.innerHTML = '<div class="product-detail-price text-green" style="color:var(--primary-color)">แจกฟรี</div>';
    typeBadge = '<span class="type-tag giveaway">แจกฟรี</span>';
  } else {
    priceContainer.innerHTML = `
      <div class="product-detail-price swap">แลกเปลี่ยน</div>
      <div style="background:#FFF3E0; padding:10px; border-radius:8px; border:1px solid #FFE082; margin-bottom:1.5rem; font-size:13px;">
        <i class="fa-solid fa-rotate" style="color:var(--accent-color); margin-right:6px;"></i>
        <span>ของที่อยากได้แลกเปลี่ยน: <strong>${p.swap_item_desired}</strong></span>
      </div>
    `;
    typeBadge = '<span class="type-tag swap">แลกเปลี่ยน</span>';
  }
  document.getElementById('detail-type-badge').innerHTML = typeBadge;

  // Sustainability indicators
  const carbonImpact = document.getElementById('detail-carbon-val');
  const wasteImpact = document.getElementById('detail-waste-val');
  if (p.carbon_saved > 0) {
    document.getElementById('detail-eco-impact').style.display = 'block';
    carbonImpact.innerText = `${p.carbon_saved} กก.`;
    wasteImpact.innerText = `${p.waste_weight} กก.`;
  } else {
    document.getElementById('detail-eco-impact').style.display = 'none';
  }

  // Favorite icon state
  const isFav = state.favorites.some(f => f.user_id === state.currentUser.id && f.product_id === p.id);
  const favBtn = document.getElementById('detail-fav-btn');
  favBtn.innerHTML = `<i class="fa-heart ${isFav ? 'fa-solid' : 'fa-regular'}"></i> ${isFav ? 'ลบจากรายการโปรด' : 'บันทึกรายการโปรด'}`;
  favBtn.onclick = (e) => toggleFavorite(e, p.id);

  // Owner Card
  if (owner) {
    document.getElementById('owner-avatar').src = owner.avatar;
    document.getElementById('owner-name').innerText = owner.name;
    
    let roleThai = 'ประชาชนทั่วไป';
    if (owner.role === 'restaurant') roleThai = 'ผู้ประกอบการร้านอาหาร';
    if (owner.role === 'farmer') roleThai = 'เกษตรกร / เจ้าของฟาร์ม';
    if (owner.role === 'merchant') roleThai = 'ร้านค้าในชุมชน';
    if (owner.role === 'admin') roleThai = 'ผู้ดูแลระบบ';
    
    document.getElementById('owner-role').innerText = roleThai;
  }

  // Chat action
  const actionBtn = document.getElementById('detail-action-btn');
  if (p.user_id === state.currentUser.id) {
    actionBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> จัดการประกาศของคุณ';
    actionBtn.onclick = () => {
      navigateTo('profile');
    };
  } else {
    actionBtn.innerHTML = `<i class="fa-solid fa-comment-dots"></i> ติดต่อเจ้าของเพื่อ${p.type === 'sale' ? 'ซื้อสินค้า' : p.type === 'giveaway' ? 'รับของแจก' : 'เสนอของแลกเปลี่ยน'}`;
    actionBtn.onclick = () => startChat(p);
  }
}

// Start Chat Thread Logic
function startChat(product) {
  // Check if thread already exists
  let chat = state.chats.find(c => c.buyer_id === state.currentUser.id && c.seller_id === product.user_id && c.product_id === product.id);
  if (!chat) {
    chat = {
      id: state.chats.length + 1,
      buyer_id: state.currentUser.id,
      seller_id: product.user_id,
      product_id: product.id
    };
    state.chats.push(chat);
    saveState('chats');
    
    // Welcome message auto created
    state.messages.push({
      id: state.messages.length + 1,
      chat_id: chat.id,
      sender_id: state.currentUser.id,
      text: `สนใจสินค้า "${product.title}" ค่ะ สะดวกพูดคุยรายละเอียดไหมคะ?`,
      image: null,
      timestamp: 'เมื่อครู่'
    });
    saveState('messages');
  }
  
  navigateTo('chat', chat.id);
}


// 4. ADD PRODUCT & AI EMULATION
function renderAddProduct() {
  // Reset fields
  document.getElementById('add-prod-form').reset();
  document.getElementById('uploaded-photos-row').innerHTML = '';
  document.getElementById('ai-feedback-box').classList.remove('active');
  document.getElementById('swap-item-group').style.display = 'none';
  
  // Set default coordinates (simulate user location)
  document.getElementById('add-prod-lat').value = state.currentUser.lat;
  document.getElementById('add-prod-lng').value = state.currentUser.lng;
  document.getElementById('add-prod-loc').value = state.currentUser.address.split(' ')[0] || 'โพธาราม';
}

// Dropdown condition listener
document.getElementById('add-prod-type').onchange = (e) => {
  const swapGroup = document.getElementById('swap-item-group');
  if (e.target.value === 'swap') {
    swapGroup.style.display = 'block';
  } else {
    swapGroup.style.display = 'none';
  }
};

// Simulate AI Analyzing local file name when selected
function triggerImageUpload() {
  // Prompt user with a fast mock list of files for demonstrations
  const mockImages = [
    { name: 'pan_moogata_ทองเหลือง.jpg', url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60', title: 'เตาหมูกระทะเกาหลีเหล็กหล่อ' },
    { name: 'organic_fertilizer_ปุ๋ยขี้วัว.jpg', url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&auto=format&fit=crop&q=60', title: 'ปุ๋ยหมักชีวภาพมูลสัตว์' },
    { name: 'pot_plant_ดินเผา.jpg', url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&auto=format&fit=crop&q=60', title: 'กระถางต้นไม้ดินเผาขนาดใหญ่' },
    { name: 'old_jeans_เสื้อยืด.png', url: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&auto=format&fit=crop&q=60', title: 'เสื้อยืดมือสองสภาพดี' }
  ];

  // Pick random image
  const imgObj = mockImages[Math.floor(Math.random() * mockImages.length)];
  
  // Show image thumbnail preview
  const row = document.getElementById('uploaded-photos-row');
  const prev = document.createElement('div');
  prev.className = 'uploaded-preview-item';
  prev.innerHTML = `
    <img src="${imgObj.url}" alt="${imgObj.name}" data-url="${imgObj.url}">
    <span class="remove-upload-btn" onclick="this.parentElement.remove()"><i class="fa-solid fa-xmark"></i></span>
  `;
  row.appendChild(prev);

  // Trigger simulated AI Analysis Loading
  showToast('AI กำลังวิเคราะห์รูปภาพของคุณ...');
  const aiBox = document.getElementById('ai-feedback-box');
  aiBox.innerHTML = `
    <div style="display:flex; align-items:center; gap:12px; color:var(--text-secondary);">
      <i class="fa-solid fa-circle-notch fa-spin" style="font-size:1.5rem; color:var(--accent-color)"></i>
      <span>ระบบวิเคราะห์ภาพกำลังประมวลผลหมวดหมู่และราคาประเมิน...</span>
    </div>
  `;
  aiBox.classList.add('active');

  setTimeout(() => {
    // Fill values based on simulated analysis
    let catId = 15; // default general
    let name = imgObj.title;
    let price = 0;
    let weight = 2.0;
    let carbon = 4.2;
    let catName = 'ของใช้ในบ้าน';
    let duplicateInfo = 'ผ่านการตรวจสอบ (ไม่พบประกาศที่ซ้ำกัน)';

    if (imgObj.name.includes('pan')) {
      catId = 1;
      catName = 'เตาหมูกระทะ';
      price = 180;
      weight = 4.0;
      carbon = 7.6;
    } else if (imgObj.name.includes('fertilizer')) {
      catId = 9;
      catName = 'ปุ๋ยเหลือใช้';
      price = 35;
      weight = 15.0;
      carbon = 6.0;
    } else if (imgObj.name.includes('pot')) {
      catId = 6;
      catName = 'กระถางต้นไม้';
      price = 15;
      weight = 1.5;
      carbon = 2.8;
    } else if (imgObj.name.includes('jeans')) {
      catId = 12;
      catName = 'เสื้อผ้าและเครื่องแต่งกาย';
      price = 50;
      weight = 0.5;
      carbon = 1.9;
    }

    // Update Form Inputs
    document.getElementById('add-prod-title').value = name;
    document.getElementById('add-prod-cat').value = catId;
    document.getElementById('add-prod-price').value = price;
    
    // Set internal AI values for saving
    aiBox.setAttribute('data-weight', weight);
    aiBox.setAttribute('data-carbon', carbon);

    // Update AI Card UI
    aiBox.innerHTML = `
      <div class="ai-form-badge"><i class="fa-solid fa-robot"></i> วิเคราะห์สำเร็จโดย AI</div>
      <div class="ai-output-field">
        <span>ตรวจจับหมวดหมู่อัตโนมัติ:</span>
        <span>${catName}</span>
      </div>
      <div class="ai-output-field">
        <span>ราคาแนะนำ (จากสภาพของ):</span>
        <span class="ai-suggested-val">฿${price} (ประเมินสภาพ 80%)</span>
      </div>
      <div class="ai-output-field">
        <span>คำนวณน้ำหนักขยะที่ลดได้:</span>
        <span>${weight} กก.</span>
      </div>
      <div class="ai-output-field">
        <span>คาร์บอนฟุตพริ้นท์ที่ลดได้:</span>
        <span style="color:#2E7D32"><i class="fa-solid fa-leaf"></i> ${carbon} kg CO2e</span>
      </div>
      <div class="ai-output-field" style="border-bottom:none; margin-bottom:0;">
        <span>ตรวจจับประกาศซ้ำ:</span>
        <span style="color:#2E7D32"><i class="fa-solid fa-circle-check"></i> ${duplicateInfo}</span>
      </div>
    `;
    showToast('AI แนะนำข้อมูลและกรอกฟอร์มอัตโนมัติแล้ว!');
  }, 1500);
}

// Submit Product Logic
function handleProductSubmit(e) {
  e.preventDefault();
  
  const title = document.getElementById('add-prod-title').value;
  const description = document.getElementById('add-prod-desc').value;
  const category_id = parseInt(document.getElementById('add-prod-cat').value);
  const type = document.getElementById('add-prod-type').value;
  const price = parseFloat(document.getElementById('add-prod-price').value) || 0;
  const quantity = parseInt(document.getElementById('add-prod-qty').value) || 1;
  const swap_item = document.getElementById('add-prod-swap').value;
  const location_name = document.getElementById('add-prod-loc').value;
  const lat = parseFloat(document.getElementById('add-prod-lat').value);
  const lng = parseFloat(document.getElementById('add-prod-lng').value);
  
  // Images
  const imgElements = document.querySelectorAll('#uploaded-photos-row img');
  const images = [];
  imgElements.forEach(img => {
    images.push(img.getAttribute('data-url'));
  });
  
  if (images.length === 0) {
    images.push('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=60'); // default
  }

  // Get AI calculated sustainability values
  const aiBox = document.getElementById('ai-feedback-box');
  const weight = parseFloat(aiBox.getAttribute('data-weight')) || 1.5;
  const carbon = parseFloat(aiBox.getAttribute('data-carbon')) || 3.1;

  const newProduct = {
    id: state.products.length + 1,
    title,
    description,
    category_id,
    price: type === 'sale' ? price : 0,
    quantity,
    type,
    swap_item_desired: type === 'swap' ? swap_item : null,
    status: 'pending', // Pending approval by admin
    user_id: state.currentUser.id,
    location_name,
    lat,
    lng,
    views: 0,
    waste_weight: weight,
    carbon_saved: carbon,
    images
  };

  state.products.push(newProduct);
  saveState('products');

  // Notify Admin
  state.notifications.push({
    id: state.notifications.length + 1,
    user_id: 1, // Admin user id
    title: 'ประกาศของเหลือใช้ใหม่รอการอนุมัติ',
    message: `คุณ ${state.currentUser.name} ลงทะเบียนประกาศเรื่อง "${title}" และกำลังรออนุมัติ`,
    type: 'system',
    reference_id: newProduct.id,
    is_read: false,
    created_at: 'เมื่อครู่'
  });
  saveState('notifications');

  showToast('ส่งประกาศเรียบร้อย! กรุณารอผู้ดูแลระบบอนุมัติภายใน 24 ชม.');
  navigateTo('marketplace');
}
document.getElementById('add-prod-form').onsubmit = handleProductSubmit;


// 5. CHAT ROOM SYSTEM
function renderChatRoom(chatId = null) {
  const threadList = document.getElementById('chat-threads');
  threadList.innerHTML = '';

  const myChats = state.chats.filter(c => c.buyer_id === state.currentUser.id || c.seller_id === state.currentUser.id);
  
  if (myChats.length === 0) {
    threadList.innerHTML = '<div style="padding:2rem; text-align:center; color:var(--text-secondary);">ไม่มีรายการแชท</div>';
    document.getElementById('chat-active-panel').innerHTML = `
      <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; color:var(--text-secondary);">
        <i class="fa-regular fa-comments" style="font-size:4rem; margin-bottom:1rem; color:var(--text-light)"></i>
        <p>เลือกแชทเพื่อเริ่มพูดคุยหรือเจรจาการรับของ</p>
      </div>
    `;
    return;
  }

  // Active chat state management
  if (chatId) {
    state.activeChatId = chatId;
  } else if (myChats.length > 0) {
    state.activeChatId = myChats[0].id;
  }

  myChats.forEach(c => {
    const isBuyer = c.buyer_id === state.currentUser.id;
    const otherUser = state.users.find(u => u.id === (isBuyer ? c.seller_id : c.buyer_id));
    const product = state.products.find(p => p.id === c.product_id);
    const chatMsgs = state.messages.filter(m => m.chat_id === c.id);
    const lastMsg = chatMsgs.length > 0 ? chatMsgs[chatMsgs.length - 1] : { text: 'เริ่มการสนทนา', timestamp: '' };
    
    // Count unreads
    const unreadCount = state.notifications.filter(n => n.user_id === state.currentUser.id && n.reference_id === c.id && !n.is_read).length;

    const threadItem = document.createElement('div');
    threadItem.className = `chat-thread-item ${c.id === state.activeChatId ? 'active' : ''}`;
    threadItem.onclick = () => renderChatRoom(c.id);
    
    threadItem.innerHTML = `
      <img src="${otherUser.avatar}" alt="${otherUser.name}">
      <div class="thread-details">
        <div class="thread-row1">
          <span class="thread-name">${otherUser.name}</span>
          <span class="thread-time">${lastMsg.timestamp}</span>
        </div>
        <div class="thread-row2">
          <span class="thread-preview">${lastMsg.text}</span>
          ${unreadCount > 0 ? `<span class="thread-badge">${unreadCount}</span>` : ''}
        </div>
      </div>
    `;
    threadList.appendChild(threadItem);
  });

  // Render messaging body
  renderActiveChatBody();
}

function renderActiveChatBody() {
  const activePanel = document.getElementById('chat-active-panel');
  const chat = state.chats.find(c => c.id === state.activeChatId);
  
  if (!chat) return;

  const isBuyer = chat.buyer_id === state.currentUser.id;
  const otherUser = state.users.find(u => u.id === (isBuyer ? chat.seller_id : chat.buyer_id));
  const product = state.products.find(p => p.id === chat.product_id);

  activePanel.innerHTML = `
    <!-- Header -->
    <div class="chat-message-header">
      <img src="${otherUser.avatar}" alt="${otherUser.name}">
      <div>
        <h4 style="font-weight: 600;">${otherUser.name}</h4>
        <p style="font-size: 11px; color: var(--text-secondary);">พูดคุยเรื่อง: ${product.title} (${product.type === 'sale' ? `฿${product.price}` : product.type === 'giveaway' ? 'แจกฟรี' : 'แลกเปลี่ยน'})</p>
      </div>
    </div>
    
    <!-- Messages Body -->
    <div class="chat-body-messages" id="chat-messages-scroll">
      <!-- Loaded dynamically -->
    </div>
    
    <!-- Input bar -->
    <div class="chat-input-bar">
      <button class="chat-file-btn" onclick="sendChatImageSimulate()"><i class="fa-regular fa-image"></i></button>
      <input type="text" class="form-control chat-input-control" id="chat-text-input" placeholder="พิมพ์ข้อความที่นี่..." onkeyup="handleChatKey(event)">
      <button class="btn btn-primary btn-sm" onclick="sendChatMessage()"><i class="fa-solid fa-paper-plane"></i></button>
    </div>
  `;

  // Clear unreads for this chat reference
  state.notifications.forEach(n => {
    if (n.user_id === state.currentUser.id && n.reference_id === chat.id) {
      n.is_read = true;
    }
  });
  saveState('notifications');
  renderHeaderProfile();

  // Populate messages
  const msgContainer = document.getElementById('chat-messages-scroll');
  const filteredMessages = state.messages.filter(m => m.chat_id === chat.id);
  
  filteredMessages.forEach(m => {
    const isSentByMe = m.sender_id === state.currentUser.id;
    const bubble = document.createElement('div');
    bubble.className = `msg-bubble ${isSentByMe ? 'sent' : 'received'}`;
    bubble.innerHTML = `
      ${m.image ? `<img src="${m.image}" class="msg-image" alt="upload">` : ''}
      <div>${m.text}</div>
      <span class="msg-time">${m.timestamp}</span>
    `;
    msgContainer.appendChild(bubble);
  });

  // Scroll to bottom
  msgContainer.scrollTop = msgContainer.scrollHeight;
}

function handleChatKey(e) {
  if (e.key === 'Enter') {
    sendChatMessage();
  }
}

function sendChatMessage() {
  const input = document.getElementById('chat-text-input');
  const text = input.value.trim();
  if (!text) return;
  
  const chat = state.chats.find(c => c.id === state.activeChatId);
  const newMsg = {
    id: state.messages.length + 1,
    chat_id: chat.id,
    sender_id: state.currentUser.id,
    text: text,
    image: null,
    timestamp: 'เมื่อครู่'
  };

  state.messages.push(newMsg);
  saveState('messages');
  input.value = '';
  
  // Re-render
  renderActiveChatBody();

  // Simulated Automatic Seller Response for demonstration
  const receiverId = chat.buyer_id === state.currentUser.id ? chat.seller_id : chat.buyer_id;
  const otherUser = state.users.find(u => u.id === receiverId);
  
  setTimeout(() => {
    let replyText = 'ขอบคุณที่ทักมานะคะ สะดวกนัดรับของที่ร้านได้ตลอดเวลาทำการเลยค่ะ';
    if (text.includes('เท่าไหร่') || text.includes('ราคา')) {
      replyText = 'ราคาตามที่แจ้งเลยค่า ลดให้ได้นิดหน่อย สนใจแวะมาดูของจริงก่อนได้ค่ะ';
    } else if (text.includes('แลก') || text.includes('ขอแลก')) {
      replyText = 'สนใจแลกเปลี่ยนค่ะ สามารถนำของที่จะแลกมาที่สวนเพื่อประเมินได้เลยนะคะ';
    } else if (text.includes('ว่าง') || text.includes('สะดวก')) {
      replyText = 'สะดวกเกือบทุกวันช่วงบ่ายค่ะ ทักมาบอกก่อนเดินทางมาสัก 30 นาทีนะคะ';
    }

    state.messages.push({
      id: state.messages.length + 1,
      chat_id: chat.id,
      sender_id: receiverId,
      text: replyText,
      image: null,
      timestamp: 'เมื่อครู่'
    });
    saveState('messages');
    
    // Play sound or pop up notifications
    state.notifications.push({
      id: state.notifications.length + 1,
      user_id: state.currentUser.id,
      title: `ข้อความใหม่จากคุณ ${otherUser.name}`,
      message: replyText,
      type: 'message',
      reference_id: chat.id,
      is_read: false,
      created_at: 'เมื่อครู่'
    });
    saveState('notifications');

    if (state.activeView === 'chat' && state.activeChatId === chat.id) {
      renderActiveChatBody();
    }
  }, 1800);
}

// Simulate sending image in chat
function sendChatImageSimulate() {
  const mockImages = [
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=200',
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200'
  ];
  const url = mockImages[Math.floor(Math.random() * mockImages.length)];
  const chat = state.chats.find(c => c.id === state.activeChatId);
  
  state.messages.push({
    id: state.messages.length + 1,
    chat_id: chat.id,
    sender_id: state.currentUser.id,
    text: 'ส่งรูปภาพพิจารณาสภาพสินค้าเพิ่มเติมค่ะ',
    image: url,
    timestamp: 'เมื่อครู่'
  });
  saveState('messages');
  renderActiveChatBody();
  showToast('ส่งรูปภาพสภาพสินค้าสำเร็จ!');
}


// 6. MAP SEARCH & VIEW
let mapObj;
let mapMarkers = [];

function renderNearbyMap() {
  const sidebar = document.getElementById('map-sidebar');
  sidebar.innerHTML = '';

  const activeProducts = state.products.filter(p => p.status === 'active');
  
  // Render Sidebar Cards
  activeProducts.forEach(p => {
    const dist = calculateDistance(state.currentUser.lat, state.currentUser.lng, p.lat, p.lng);
    const card = document.createElement('div');
    card.className = `map-sidebar-card ${p.id === state.mapActiveId ? 'active' : ''}`;
    card.onclick = () => selectMapPin(p);
    
    card.innerHTML = `
      <img src="${p.images[0]}" alt="${p.title}">
      <div class="map-sidebar-details">
        <h4 class="map-sidebar-title">${p.title}</h4>
        <p class="map-sidebar-desc">${p.location_name}</p>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:4px;">
          <span style="font-size:11px; font-weight:700; color:var(--primary-color)">${p.type === 'sale' ? `฿${p.price}` : p.type === 'giveaway' ? 'แจกฟรี' : 'แลกเปลี่ยน'}</span>
          <span style="font-size:10px; color:var(--text-secondary);"><i class="fa-solid fa-location-dot"></i> ${dist} กม.</span>
        </div>
      </div>
    `;
    sidebar.appendChild(card);
  });

  // Delay Leaflet init slightly to ensure container is fully rendered and visible in DOM
  setTimeout(() => {
    const mapContainer = document.getElementById('map-view-container');
    if (!mapContainer) return;

    // Clear out grid pattern inner div if present
    const pattern = mapContainer.querySelector('.map-grid-pattern');
    if (pattern) pattern.remove();

    if (!mapObj) {
      // Center on Photharam district, Ratchaburi (13.693450, 99.854230)
      mapObj = L.map('map-view-container').setView([13.693450, 99.854230], 14);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(mapObj);
    } else {
      mapObj.invalidateSize();
    }

    // Clear existing markers
    mapMarkers.forEach(m => mapObj.removeLayer(m));
    mapMarkers = [];

    // Add user home marker (green house icon)
    const homeIcon = L.divIcon({
      className: 'map-home-icon',
      html: `<div style="background:var(--primary-color); width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; border:2px solid white; box-shadow:var(--shadow-md);"><i class="fa-solid fa-house" style="font-size:14px;"></i></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    });
    const homeMarker = L.marker([state.currentUser.lat, state.currentUser.lng], { icon: homeIcon })
      .addTo(mapObj)
      .bindPopup(`<b>บ้านของคุณ (${state.currentUser.name})</b>`);
    mapMarkers.push(homeMarker);

    // Add product markers
    activeProducts.forEach(p => {
      let priceTextHtml = '';
      if (p.type === 'sale') priceTextHtml = `฿${p.price}`;
      else if (p.type === 'giveaway') priceTextHtml = 'ฟรี';
      else priceTextHtml = 'แลก';

      const isActive = p.id === state.mapActiveId;

      const pinIcon = L.divIcon({
        className: `map-item-pin-leaf ${isActive ? 'active' : ''}`,
        html: `
          <div style="background:${isActive ? 'var(--accent-color)' : 'var(--card-bg)'}; color:${isActive ? 'white' : 'var(--text-primary)'}; border: 2px solid ${isActive ? 'var(--accent-dark)' : 'var(--primary-color)'}; padding: 4px 8px; border-radius: 12px; font-size: 11px; font-weight: bold; box-shadow: var(--shadow-sm); display: flex; align-items: center; gap: 4px; white-space: nowrap; position: relative;">
            <i class="fa-solid fa-tag" style="color:${isActive ? 'white' : 'var(--accent-color)'};"></i>
            <span>${priceTextHtml}</span>
            <div style="position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%); border-width: 5px 5px 0; border-style: solid; border-color: ${isActive ? 'var(--accent-dark)' : 'var(--primary-color)'} transparent; width: 0; height: 0;"></div>
          </div>
        `,
        iconSize: [60, 26],
        iconAnchor: [30, 26]
      });

      const marker = L.marker([p.lat, p.lng], { icon: pinIcon }).addTo(mapObj);
      
      marker.on('click', () => {
        selectMapPin(p);
      });

      marker.bindPopup(`
        <div style="font-family: 'Sarabun', sans-serif; min-width: 140px;">
          <h4 style="margin: 0 0 4px 0; font-size: 12px; font-weight: 700;">${p.title}</h4>
          <p style="margin: 0 0 6px 0; font-size: 10px; color: var(--text-secondary);"><i class="fa-solid fa-location-dot"></i> ${p.location_name}</p>
          <button class="btn btn-primary btn-sm" style="padding: 2px 8px; font-size: 10px; height: auto; width: 100%;" onclick="navigateTo('detail', ${p.id})">ดูรายละเอียด</button>
        </div>
      `);
      
      mapMarkers.push(marker);

      if (isActive) {
        mapObj.panTo([p.lat, p.lng]);
        marker.openPopup();
      }
    });
  }, 200);
}

function selectMapPin(product) {
  state.mapActiveId = product.id;
  renderNearbyMap();
  
  showToast(`ปักหมุด: ${product.location_name}`);
  
  // Highlight in sidebar
  const sidebar = document.getElementById('map-sidebar');
  const cards = sidebar.querySelectorAll('.map-sidebar-card');
  cards.forEach(card => {
    if (card.querySelector('.map-sidebar-title').innerText === product.title) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      card.classList.add('active');
    } else {
      card.classList.remove('active');
    }
  });
}


// 7. USER PROFILE
function renderProfile() {
  const profileDetails = document.getElementById('profile-user-card');
  
  let roleThai = 'ประชาชนทั่วไป';
  if (state.currentUser.role === 'restaurant') roleThai = 'ร้านอาหาร / ภัตตาคาร';
  if (state.currentUser.role === 'farmer') roleThai = 'เกษตรกร / เจ้าของฟาร์ม';
  if (state.currentUser.role === 'merchant') roleThai = 'ร้านค้า / ธุรกิจชุมชน';
  if (state.currentUser.role === 'admin') roleThai = 'ผู้ดูแลระบบสูงสุด';

  profileDetails.innerHTML = `
    <div style="display:flex; align-items:center; gap:20px; margin-bottom:1.5rem;">
      <img src="${state.currentUser.avatar}" alt="Avatar" style="width:80px; height:80px; border-radius:50%; object-fit:cover; border:2px solid var(--primary-color)">
      <div>
        <h3 style="font-size:1.35rem; font-weight:700;">${state.currentUser.name}</h3>
        <span style="background:rgba(46, 125, 50, 0.08); color:var(--primary-color); padding:4px 10px; border-radius:4px; font-size:11px; font-weight:600;">${roleThai}</span>
      </div>
    </div>
    
    <div style="font-size:13px; color:var(--text-secondary); display:flex; flex-direction:column; gap:8px; border-top:1px solid var(--border-color); padding-top:1rem;">
      <div><i class="fa-solid fa-envelope" style="width:20px;"></i> <strong>อีเมล:</strong> ${state.currentUser.email}</div>
      <div><i class="fa-solid fa-phone" style="width:20px;"></i> <strong>เบอร์โทรศัพท์:</strong> ${state.currentUser.phone}</div>
      <div><i class="fa-solid fa-map-location-dot" style="width:20px;"></i> <strong>ที่อยู่:</strong> ${state.currentUser.address}</div>
    </div>
  `;

  // Render My Listings
  const myListingsGrid = document.getElementById('my-listings-grid');
  myListingsGrid.innerHTML = '';
  
  const myListings = state.products.filter(p => p.user_id === state.currentUser.id && p.status !== 'deleted');
  
  if (myListings.length === 0) {
    myListingsGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-secondary);">
        <p>ยังไม่มีรายการที่คุณลงทะเบียนประกาศ</p>
      </div>
    `;
  } else {
    myListings.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      
      let statusBadge = '';
      if (p.status === 'active') statusBadge = '<span style="background:#E8F5E9; color:#2E7D32; padding:2px 8px; border-radius:4px; font-size:10px;">เผยแพร่แล้ว</span>';
      if (p.status === 'pending') statusBadge = '<span style="background:#FFF3E0; color:#EF6C00; padding:2px 8px; border-radius:4px; font-size:10px;">รอผู้ดูแลอนุมัติ</span>';
      if (p.status === 'rejected') statusBadge = '<span style="background:#FFEBEE; color:#C62828; padding:2px 8px; border-radius:4px; font-size:10px;">ปฏิเสธประกาศ</span>';
      if (p.status === 'sold') statusBadge = '<span style="background:#ECEFF1; color:#37474F; padding:2px 8px; border-radius:4px; font-size:10px;">ขายแล้ว</span>';

      card.innerHTML = `
        <div class="card-img-container">
          <img src="${p.images[0]}" alt="${p.title}">
        </div>
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span style="font-size:11px; text-transform:uppercase; color:var(--text-secondary)">${p.type === 'sale' ? 'ขายต่อ' : p.type === 'giveaway' ? 'แจกฟรี' : 'แลกเปลี่ยน'}</span>
            ${statusBadge}
          </div>
          <h3 class="card-title">${p.title}</h3>
          <div style="display:flex; gap:10px; margin-top:12px;">
            <button class="btn btn-secondary btn-sm" onclick="editProductPrompt(${p.id})" style="flex:1;">แก้ไข</button>
            <button class="btn btn-outline btn-sm" onclick="deleteProductConfirm(${p.id})" style="color:red; border-color:red; flex:1;">ลบ</button>
          </div>
        </div>
      `;
      myListingsGrid.appendChild(card);
    });
  }
}

// Edit listing mockup
function editProductPrompt(id) {
  const p = state.products.find(prod => prod.id === id);
  if (!p) return;
  const newTitle = prompt('แก้ไขชื่อสินค้า:', p.title);
  if (newTitle) {
    p.title = newTitle;
    saveState('products');
    renderProfile();
    showToast('แก้ไขข้อมูลประกาศสำเร็จ');
  }
}

// Delete product confirm
function deleteProductConfirm(id) {
  if (confirm('คุณแน่ใจว่าต้องการลบประกาศนี้ถาวร?')) {
    const idx = state.products.findIndex(p => p.id === id);
    if (idx !== -1) {
      state.products[idx].status = 'deleted';
      saveState('products');
      renderProfile();
      showToast('ลบรายการประกาศเรียบร้อยแล้ว');
    }
  }
}


// 8. FAVORITES
function renderFavorites() {
  const container = document.getElementById('favorites-grid');
  container.innerHTML = '';
  
  const myFavs = state.favorites.filter(f => f.user_id === state.currentUser.id);
  
  if (myFavs.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
        <i class="fa-regular fa-heart" style="font-size: 3rem; margin-bottom: 1rem; color: var(--text-light)"></i>
        <p>ยังไม่มีสินค้าที่คุณบันทึกรายการโปรด</p>
      </div>
    `;
  } else {
    myFavs.forEach(f => {
      const p = state.products.find(prod => prod.id === f.product_id && prod.status === 'active');
      if (p) {
        container.appendChild(createProductCard(p));
      }
    });
  }
}


// 9. NOTIFICATIONS
function renderNotifications() {
  const container = document.getElementById('notifications-list');
  container.innerHTML = '';
  
  const myNotifs = state.notifications.filter(n => n.user_id === state.currentUser.id);
  
  if (myNotifs.length === 0) {
    container.innerHTML = '<div style="padding:2rem; text-align:center; color:var(--text-secondary)">ไม่มีการแจ้งเตือนใหม่</div>';
    return;
  }
  
  // Sort reverse
  const sorted = [...myNotifs].reverse();

  sorted.forEach(n => {
    const notifItem = document.createElement('div');
    notifItem.className = `notification-item ${n.is_read ? '' : 'unread'}`;
    notifItem.onclick = () => {
      n.is_read = true;
      saveState('notifications');
      
      // Navigate to chat if notification matches
      if (n.type === 'message') {
        navigateTo('chat', n.reference_id);
      } else if (n.type === 'system' || n.type === 'swap') {
        navigateTo('detail', n.reference_id);
      } else {
        renderNotifications();
      }
    };
    
    let iconClass = 'fa-bell';
    if (n.type === 'message') iconClass = 'fa-comment-dots';
    if (n.type === 'interest') iconClass = 'fa-heart';
    if (n.type === 'swap') iconClass = 'fa-rotate';

    notifItem.innerHTML = `
      <div class="notif-icon"><i class="fa-solid ${iconClass}"></i></div>
      <div class="notif-details">
        <h4>${n.title}</h4>
        <p>${n.message}</p>
        <span>${n.created_at}</span>
      </div>
    `;
    container.appendChild(notifItem);
  });
}


// 10. ADMIN DASHBOARD SUMMARY & AUDITS
function renderAdminDashboard() {
  const activeProducts = state.products.filter(p => p.status !== 'deleted');
  
  // 1. Stats Counter
  document.getElementById('admin-count-members').innerText = state.users.length;
  document.getElementById('admin-count-listings').innerText = activeProducts.length;
  document.getElementById('admin-count-sales').innerText = activeProducts.filter(p => p.type === 'sale' && p.status === 'active').length;
  document.getElementById('admin-count-giveaways').innerText = activeProducts.filter(p => p.type === 'giveaway' && p.status === 'active').length;
  document.getElementById('admin-count-swaps').innerText = activeProducts.filter(p => p.type === 'swap' && p.status === 'active').length;
  document.getElementById('admin-count-pending').innerText = activeProducts.filter(p => p.status === 'pending').length;

  // 2. Load Pending Approvals
  const pendingTbody = document.getElementById('admin-pending-approvals');
  pendingTbody.innerHTML = '';
  
  const pendings = activeProducts.filter(p => p.status === 'pending');
  if (pendings.length === 0) {
    pendingTbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-secondary);">ไม่มีประกาศรอนุมัติในขณะนี้</td></tr>';
  } else {
    pendings.forEach(p => {
      const owner = state.users.find(u => u.id === p.user_id);
      const row = document.createElement('tr');
      
      let priceText = '';
      if (p.type === 'sale') priceText = `฿${p.price}`;
      else if (p.type === 'giveaway') priceText = 'แจกฟรี';
      else priceText = 'แลกเปลี่ยน';

      row.innerHTML = `
        <td><strong>${p.title}</strong></td>
        <td>${owner ? owner.name : 'ไม่พบผู้ใช้'}</td>
        <td><span class="type-tag ${p.type}" style="position:static; padding:2px 8px; font-size:10px;">${p.type === 'sale' ? 'ขาย' : p.type === 'giveaway' ? 'แจก' : 'แลก'}</span></td>
        <td>${priceText}</td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="adminApproveListing(${p.id})" style="background:#2E7D32; padding:3px 8px;"><i class="fa-solid fa-check"></i></button>
          <button class="btn btn-outline btn-sm" onclick="adminRejectListing(${p.id})" style="color:red; border-color:red; padding:3px 8px;"><i class="fa-solid fa-xmark"></i></button>
        </td>
      `;
      pendingTbody.appendChild(row);
    });
  }

  // 3. User Management
  const usersTbody = document.getElementById('admin-users-list');
  usersTbody.innerHTML = '';
  state.users.forEach(u => {
    const row = document.createElement('tr');
    
    let roleThai = 'ประชาชน';
    if (u.role === 'restaurant') roleThai = 'ร้านอาหาร';
    if (u.role === 'farmer') roleThai = 'เกษตรกร';
    if (u.role === 'merchant') roleThai = 'ร้านค้า';
    if (u.role === 'admin') roleThai = 'ผู้ดูแล';

    row.innerHTML = `
      <td>
        <div class="admin-user-cell">
          <img src="${u.avatar}" alt="user">
          <div>
            <strong>${u.name}</strong><br>
            <span style="font-size:10px; color:var(--text-secondary)">${u.email}</span>
          </div>
        </div>
      </td>
      <td>${roleThai}</td>
      <td><span style="background:${u.status === 'active' ? '#E8F5E9; color:#2E7D32' : '#FFEBEE; color:#C62828'}; padding:2px 6px; border-radius:4px; font-size:11px;">${u.status === 'active' ? 'ปกติ' : 'ระงับการใช้งาน'}</span></td>
      <td>
        ${u.role !== 'admin' ? `
          <button class="btn btn-outline btn-sm" onclick="adminToggleUserStatus(${u.id})" style="padding:2px 6px; font-size:11px;">
            ${u.status === 'active' ? 'ระงับบัญชี' : 'ปลดระงับ'}
          </button>
        ` : '-'}
      </td>
    `;
    usersTbody.appendChild(row);
  });

  // 4. Sustainability/Waste Savings calculations (AI Reports)
  // Sum weights from active and completed items
  let totalWasteKg = 0;
  let totalCarbonKg = 0;
  
  // Calculate completed waste metrics (100% of seed items plus newly approved transaction weight)
  state.products.forEach(p => {
    if (p.status === 'active' || p.status === 'sold') {
      totalWasteKg += p.waste_weight;
      totalCarbonKg += p.carbon_saved;
    }
  });

  document.getElementById('eco-total-waste-saved').innerText = `${totalWasteKg.toFixed(1)} กก.`;
  document.getElementById('eco-total-co2-saved').innerText = `${totalCarbonKg.toFixed(1)} กก. CO2`;
  
  // Update progress meters visually
  const wastePercent = Math.min((totalWasteKg / 1000) * 100, 100); // Target 1 Ton
  const co2Percent = Math.min((totalCarbonKg / 2000) * 100, 100);   // Target 2 Tons CO2
  
  document.getElementById('eco-progress-waste').style.width = `${wastePercent}%`;
  document.getElementById('eco-progress-waste-lbl').innerText = `${wastePercent.toFixed(1)}% ของเป้าหมาย 1,000 กก.`;
  
  document.getElementById('eco-progress-co2').style.width = `${co2Percent}%`;
  document.getElementById('eco-progress-co2-lbl').innerText = `${co2Percent.toFixed(1)}% ของเป้าหมาย 2,000 กก. CO2`;
}

function adminApproveListing(id) {
  const p = state.products.find(prod => prod.id === id);
  if (!p) return;
  p.status = 'active';
  saveState('products');
  
  // Notify Owner
  state.notifications.push({
    id: state.notifications.length + 1,
    user_id: p.user_id,
    title: 'ประกาศได้รับการอนุมัติแล้ว',
    message: `ประกาศ "${p.title}" ของคุณผ่านการตรวจสอบและเผยแพร่ลงหน้าร้านค้าเรียบร้อยแล้ว`,
    type: 'system',
    reference_id: p.id,
    is_read: false,
    created_at: 'เมื่อครู่'
  });
  saveState('notifications');
  
  showToast('อนุมัติประกาศเรียบร้อย!');
  renderAdminDashboard();
}

function adminRejectListing(id) {
  const p = state.products.find(prod => prod.id === id);
  if (!p) return;
  p.status = 'rejected';
  saveState('products');
  
  // Notify Owner
  state.notifications.push({
    id: state.notifications.length + 1,
    user_id: p.user_id,
    title: 'ประกาศถูกปฏิเสธการเผยแพร่',
    message: `ประกาศ "${p.title}" ของคุณไม่สามารถเผยแพร่ได้เนื่องจากผิดนโยบายความปลอดภัยของชุมชน`,
    type: 'system',
    reference_id: p.id,
    is_read: false,
    created_at: 'เมื่อครู่'
  });
  saveState('notifications');
  
  showToast('ปฏิเสธประกาศสำเร็จ');
  renderAdminDashboard();
}

function adminToggleUserStatus(id) {
  const u = state.users.find(usr => usr.id === id);
  if (!u) return;
  
  u.status = u.status === 'active' ? 'suspended' : 'active';
  saveState('users');
  
  showToast(u.status === 'active' ? `ปลดระงับบัญชีคุณ ${u.name} แล้ว` : `ระงับการใช้งานบัญชีคุณ ${u.name} สำเร็จ`);
  renderAdminDashboard();
}


// --- AUTHENTICATION FLOWS ---
function changeUserRole(role) {
  // Find a user of selected role
  const found = state.users.find(u => u.role === role && u.status === 'active');
  if (found) {
    state.currentUser = found;
    saveState('currentUser');
    showToast(`สลับโหมดผู้ใช้งานเป็น: ${found.name} (${role})`);
    
    // Refresh header & current active views
    renderHeaderProfile();
    navigateTo(state.activeView, state.activeDetailId);
  } else {
    showToast('ไม่พบบัญชีทดสอบสำหรับสิทธิ์นี้');
  }
}

// User Manual Signout
function handleSignOut() {
  if (confirm('คุณต้องการออกจากระบบสิทธิ์การทดสอบปัจจุบัน?')) {
    // Revert to general citizen Wandee
    state.currentUser = state.users.find(u => u.id === 7);
    saveState('currentUser');
    showToast('ออกจากระบบเรียบร้อย กลับคืนสู่สิทธิ์ผู้ใช้อ้างอิง');
    navigateTo('landing');
  }
}

// Theme switcher
function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.innerHTML = state.theme === 'light' ? '<i class="fa-regular fa-moon"></i>' : '<i class="fa-regular fa-sun"></i>';
  }
  showToast(`เปลี่ยนเป็นโหมด ${state.theme === 'light' ? 'สว่าง' : 'มืด'}`);
}


// --- WINDOW INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
  initDatabase();
  renderHeaderProfile();
  
  // Handle default landing page route
  navigateTo('landing');
  
  // Set theme default listener
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.onclick = toggleTheme;
  }
});
