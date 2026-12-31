(() => {
  'use strict';

  /**
   * CONFIGURACIÓN DEL NEGOCIO
   * Reemplazá el valor de whatsappNumber por el número real con código de país y área,
   * sin signos +, ni espacios ni guiones (ejemplo Argentina: '5491112345678').
   */
  const CONFIG = {
    businessName: 'Pizza Batz',
    whatsappNumber: '[REEMPLAZAR POR NÚMERO DE WHATSAPP]',
    address: 'Martín Rodríguez 2720, Lomas de Zamora',
    instagramHandle: '@pizzabatz',
    storageKey: 'pizzabatz_cart_v1',
    prefsKey: 'pizzabatz_prefs_v1'
  };

  /**
   * CATÁLOGO DE PRODUCTOS (PRECIOS REALES)
   */
  const PIZZAS = [
    {
      id: 'pizza-muzzarella',
      name: 'Muzzarella',
      shortHint: 'Salsa casera, muzza, orégano y aceitunas',
      price: 14000,
      badge: { text: 'Clásica', tone: 'warm' },
      desc: 'Salsa de tomate casera, abundante muzzarella derretida, orégano y aceitunas verdes.'
    },
    {
      id: 'pizza-muzza-huevo',
      name: 'Muzza y Huevo',
      shortHint: 'Muzzarella fundida y huevo duro picado',
      price: 16000,
      desc: 'Salsa de tomate, muzzarella fundida a la piedra y huevo duro picado con un toque de orégano.'
    },
    {
      id: 'pizza-fugazza',
      name: 'Fugazza',
      shortHint: 'Cebolla blanca dorada, muzza y pimienta',
      price: 16000,
      desc: 'Cebolla blanca bien dorada a la piedra, muzzarella y un toque de pimienta negra.'
    },
    {
      id: 'pizza-jamon',
      name: 'Jamón',
      shortHint: 'Salsa, muzzarella y jamón cocido natural',
      price: 17000,
      desc: 'Salsa de tomate, muzzarella y generosas fetas de jamón cocido natural.'
    },
    {
      id: 'pizza-napolitana',
      name: 'Napolitana',
      shortHint: 'Rodajas de tomate fresco, ajo y provenzal',
      price: 17000,
      badge: { text: 'Favorita', tone: 'green' },
      desc: 'Salsa de tomate, muzzarella, rodajas de tomate fresco, ajo picado y provenzal.'
    },
    {
      id: 'pizza-calabresa',
      name: 'Calabresa',
      shortHint: 'Muzzarella y rodajas de longaniza calabresa',
      price: 17000,
      desc: 'Salsa de tomate, muzzarella y rodajas de longaniza calabresa bien sabrosa.'
    },
    {
      id: 'pizza-jamon-morron',
      name: 'Jamón y Morrón',
      shortHint: 'Jamón cocido, morrón asado y aceitunas',
      price: 18000,
      featured: true,
      badge: { text: 'Más pedida', tone: 'red' },
      desc: 'Salsa de tomate, muzzarella, jamón cocido, tiras de morrón asado y aceitunas verdes.'
    },
    {
      id: 'pizza-napolitana-2',
      name: 'Napolitana 2.0',
      shortHint: 'Tomates cherry, parmesano y albahaca',
      price: 18000,
      badge: { text: 'Especial', tone: 'green' },
      desc: 'Salsa de tomate, muzzarella, tomates cherry, queso parmesano gratinado y albahaca fresca.'
    },
    {
      id: 'pizza-cuatro-quesos',
      name: 'Cuatro Quesos',
      shortHint: 'Muzza, roquefort, parmesano y provolone',
      price: 20000,
      desc: 'Combinación intensa de muzzarella, roquefort, parmesano y provolone fundidos a la piedra.'
    },
    {
      id: 'pizza-mixtas',
      name: 'Mixtas',
      price: 20000,
      isMixta: true,
      badge: { text: '2 Mitades', tone: 'warm' },
      desc: 'Armá tu pizza eligiendo dos mitades a gusto de nuestra carta a la piedra y vela en vivo antes de agregarla.'
    }
  ];

  const SINGLE_PIZZAS = PIZZAS.filter((p) => !p.isMixta);

  const EMPANADAS = [
    {
      id: 'emp-docena',
      name: 'Docena de Empanadas',
      shortName: 'Docena',
      price: 30000,
      featured: true,
      badge: { text: 'Mejor precio', tone: 'green' },
      note: '12 unidades · Ahorrás $6.000',
      desc: '12 empanadas artesanales con repulgue a mano. Elegí cocción y aclará los gustos en el pedido.'
    },
    {
      id: 'emp-media-docena',
      name: 'Media Docena de Empanadas',
      shortName: 'Media Docena',
      price: 16000,
      note: '6 unidades · Ahorrás $2.000',
      desc: '6 empanadas artesanales ideales para arrancar o acompañar tu pizza a la piedra.'
    },
    {
      id: 'emp-unidad',
      name: 'Empanada por Unidad',
      shortName: 'Unidad (c/u)',
      price: 3000,
      note: 'Precio por unidad',
      desc: 'Sumá las unidades que quieras para completar la cena. Fritas o al horno.'
    }
  ];

  /**
   * RECETAS VECTORIALES PARA EL ARMADOR VISUAL DE PIZZA MIXTA
   * Cada gusto genera sus ingredientes sobre el disco (se recorta por mitad izq/der).
   */
  const PIZZA_RECIPES = {
    'pizza-muzzarella': () => `
      <circle cx="140" cy="140" r="105" fill="#F8DE8B"/>
      <circle cx="95" cy="95" r="24" fill="#FCE8A6" opacity="0.72"/>
      <circle cx="185" cy="175" r="26" fill="#FCE8A6" opacity="0.7"/>
      <circle cx="190" cy="98" r="20" fill="#F4CF6A" opacity="0.55"/>
      <circle cx="92" cy="184" r="22" fill="#F4CF6A" opacity="0.55"/>
      <g fill="#5B7E2B" stroke="#2F4A12" stroke-width="1.5">
        <circle cx="88" cy="108" r="8"/><circle cx="105" cy="178" r="7.5"/>
        <circle cx="188" cy="106" r="8"/><circle cx="182" cy="176" r="7.5"/>
      </g>
      <g fill="#D32F2F">
        <circle cx="88" cy="108" r="3"/><circle cx="105" cy="178" r="2.8"/>
        <circle cx="188" cy="106" r="3"/><circle cx="182" cy="176" r="2.8"/>
      </g>
      <g fill="#3E5C1E" opacity="0.75">
        <circle cx="72" cy="142" r="2"/><circle cx="115" cy="82" r="2"/><circle cx="112" cy="140" r="1.8"/>
        <circle cx="168" cy="82" r="2"/><circle cx="204" cy="142" r="2"/><circle cx="164" cy="204" r="2"/>
        <circle cx="78" cy="196" r="1.8"/><circle cx="202" cy="192" r="1.8"/>
      </g>
    `,
    'pizza-muzza-huevo': () => `
      <circle cx="140" cy="140" r="105" fill="#F8DE8B"/>
      <g>
        <circle cx="90" cy="98" r="15" fill="#FFFDF6" stroke="#E0D3B8" stroke-width="1.2"/>
        <circle cx="90" cy="98" r="7.5" fill="#F5B700"/>
        <circle cx="78" cy="154" r="14" fill="#FFFDF6" stroke="#E0D3B8" stroke-width="1.2"/>
        <circle cx="78" cy="154" r="7" fill="#F5B700"/>
        <circle cx="112" cy="196" r="13.5" fill="#FFFDF6" stroke="#E0D3B8" stroke-width="1.2"/>
        <circle cx="112" cy="196" r="6.8" fill="#F5B700"/>
        <circle cx="188" cy="98" r="15" fill="#FFFDF6" stroke="#E0D3B8" stroke-width="1.2"/>
        <circle cx="188" cy="98" r="7.5" fill="#F5B700"/>
        <circle cx="200" cy="156" r="14" fill="#FFFDF6" stroke="#E0D3B8" stroke-width="1.2"/>
        <circle cx="200" cy="156" r="7" fill="#F5B700"/>
        <circle cx="168" cy="196" r="13.5" fill="#FFFDF6" stroke="#E0D3B8" stroke-width="1.2"/>
        <circle cx="168" cy="196" r="6.8" fill="#F5B700"/>
      </g>
      <g fill="#4A6B22" opacity="0.72">
        <circle cx="112" cy="134" r="2"/><circle cx="168" cy="136" r="2"/><circle cx="88" cy="186" r="2"/><circle cx="192" cy="188" r="2"/>
      </g>
    `,
    'pizza-fugazza': () => `
      <circle cx="140" cy="140" r="105" fill="#F4DC9A"/>
      <g fill="none" stroke="#FFFDF8" stroke-width="4.5" stroke-linecap="round" opacity="0.92">
        <path d="M72 88 Q98 76 118 98"/>
        <path d="M58 134 Q88 120 116 144"/>
        <path d="M70 182 Q98 166 122 192"/>
        <path d="M96 64 Q112 96 92 124"/>
        <path d="M162 96 Q188 76 212 96"/>
        <path d="M164 142 Q196 122 222 146"/>
        <path d="M160 190 Q188 172 214 194"/>
        <path d="M186 66 Q172 96 196 124"/>
      </g>
      <g fill="none" stroke="#C98A3A" stroke-width="2" stroke-linecap="round" opacity="0.65">
        <path d="M78 106 Q104 100 120 118"/>
        <path d="M166 118 Q192 104 214 116"/>
        <path d="M84 166 Q108 158 124 176"/>
        <path d="M168 170 Q192 160 212 174"/>
      </g>
      <g fill="#2E2620" opacity="0.68">
        <circle cx="90" cy="118" r="1.6"/><circle cx="104" cy="158" r="1.6"/><circle cx="184" cy="118" r="1.6"/><circle cx="192" cy="162" r="1.6"/>
      </g>
    `,
    'pizza-jamon': () => `
      <circle cx="140" cy="140" r="105" fill="#F8DE8B"/>
      <g fill="#E58D95" stroke="#B95F68" stroke-width="1.3">
        <path d="M72 88 Q96 76 116 96 L104 124 Q82 120 68 108 Z"/>
        <path d="M62 148 Q88 138 112 156 L104 188 Q78 186 64 168 Z"/>
        <path d="M98 188 Q116 184 128 202 L114 224 Q94 216 90 198 Z"/>
        <path d="M164 94 Q188 76 212 92 L206 122 Q184 122 168 108 Z"/>
        <path d="M168 150 Q196 138 220 158 L208 188 Q182 186 166 168 Z"/>
        <path d="M156 196 Q178 186 196 204 L182 224 Q162 218 154 202 Z"/>
      </g>
    `,
    'pizza-napolitana': () => `
      <circle cx="140" cy="140" r="105" fill="#F8DE8B"/>
      <g>
        <circle cx="92" cy="96" r="19" fill="#D32F2F" stroke="#9B1C1C" stroke-width="1.5"/>
        <circle cx="92" cy="96" r="12" fill="#E9534B" opacity="0.65"/>
        <circle cx="80" cy="158" r="18" fill="#D32F2F" stroke="#9B1C1C" stroke-width="1.5"/>
        <circle cx="80" cy="158" r="11" fill="#E9534B" opacity="0.65"/>
        <circle cx="114" cy="204" r="16" fill="#D32F2F" stroke="#9B1C1C" stroke-width="1.5"/>
        <circle cx="188" cy="96" r="19" fill="#D32F2F" stroke="#9B1C1C" stroke-width="1.5"/>
        <circle cx="188" cy="96" r="12" fill="#E9534B" opacity="0.65"/>
        <circle cx="198" cy="158" r="18" fill="#D32F2F" stroke="#9B1C1C" stroke-width="1.5"/>
        <circle cx="198" cy="158" r="11" fill="#E9534B" opacity="0.65"/>
        <circle cx="166" cy="204" r="16" fill="#D32F2F" stroke="#9B1C1C" stroke-width="1.5"/>
      </g>
      <g fill="#2E7D32">
        <circle cx="94" cy="95" r="3.2"/><circle cx="78" cy="156" r="3"/><circle cx="114" cy="134" r="3"/>
        <circle cx="188" cy="95" r="3.2"/><circle cx="196" cy="158" r="3"/><circle cx="164" cy="136" r="3"/>
      </g>
      <g fill="#FFF9E6">
        <circle cx="88" cy="100" r="2"/><circle cx="84" cy="162" r="2"/><circle cx="192" cy="100" r="2"/><circle cx="202" cy="162" r="2"/>
      </g>
    `,
    'pizza-calabresa': () => `
      <circle cx="140" cy="140" r="105" fill="#F8DE8B"/>
      <g fill="#A92A22" stroke="#701812" stroke-width="1.6">
        <circle cx="86" cy="96" r="15"/><circle cx="116" cy="128" r="14"/>
        <circle cx="74" cy="156" r="15"/><circle cx="108" cy="192" r="14.5"/>
        <circle cx="192" cy="96" r="15"/><circle cx="166" cy="128" r="14"/>
        <circle cx="204" cy="156" r="15"/><circle cx="172" cy="192" r="14.5"/>
      </g>
      <g fill="#F4C7A6" opacity="0.72">
        <circle cx="82" cy="92" r="2.2"/><circle cx="91" cy="100" r="1.8"/><circle cx="114" cy="124" r="2"/>
        <circle cx="70" cy="153" r="2.2"/><circle cx="105" cy="189" r="2"/>
        <circle cx="188" cy="92" r="2.2"/><circle cx="196" cy="99" r="1.8"/><circle cx="164" cy="125" r="2"/>
        <circle cx="200" cy="153" r="2.2"/><circle cx="169" cy="189" r="2"/>
      </g>
    `,
    'pizza-jamon-morron': () => `
      <circle cx="140" cy="140" r="105" fill="#F8DE8B"/>
      <g fill="#E58D95" stroke="#B95F68" stroke-width="1.2">
        <rect x="68" y="84" width="38" height="24" rx="8" transform="rotate(-18 87 96)"/>
        <rect x="64" y="150" width="40" height="24" rx="8" transform="rotate(14 84 162)"/>
        <rect x="172" y="84" width="38" height="24" rx="8" transform="rotate(16 191 96)"/>
        <rect x="174" y="150" width="40" height="24" rx="8" transform="rotate(-14 194 162)"/>
      </g>
      <g fill="none" stroke="#C62828" stroke-width="7.5" stroke-linecap="round">
        <path d="M74 114 Q102 120 118 106"/>
        <path d="M78 192 Q104 184 122 204"/>
        <path d="M162 108 Q186 122 210 112"/>
        <path d="M160 198 Q186 184 206 196"/>
      </g>
      <g fill="#5B7E2B" stroke="#2F4A12" stroke-width="1.4">
        <circle cx="106" cy="142" r="6.5"/><circle cx="174" cy="142" r="6.5"/>
      </g>
    `,
    'pizza-napolitana-2': () => `
      <circle cx="140" cy="140" r="105" fill="#F8DE8B"/>
      <g fill="#F2CA66" opacity="0.65">
        <circle cx="94" cy="126" r="24"/><circle cx="186" cy="128" r="24"/>
      </g>
      <g fill="#D32F2F" stroke="#9B1C1C" stroke-width="1.3">
        <circle cx="82" cy="96" r="10"/><circle cx="114" cy="112" r="9.5"/><circle cx="76" cy="156" r="10"/><circle cx="112" cy="192" r="9.5"/>
        <circle cx="196" cy="96" r="10"/><circle cx="166" cy="112" r="9.5"/><circle cx="202" cy="156" r="10"/><circle cx="168" cy="192" r="9.5"/>
      </g>
      <g fill="#2E7D32" stroke="#1B4D1E" stroke-width="1.2">
        <ellipse cx="96" cy="144" rx="11" ry="6" transform="rotate(-28 96 144)"/>
        <ellipse cx="94" cy="184" rx="10" ry="5.5" transform="rotate(24 94 184)"/>
        <ellipse cx="184" cy="144" rx="11" ry="6" transform="rotate(28 184 144)"/>
        <ellipse cx="186" cy="184" rx="10" ry="5.5" transform="rotate(-24 186 184)"/>
      </g>
    `,
    'pizza-cuatro-quesos': () => `
      <circle cx="140" cy="140" r="105" fill="#FCE59B"/>
      <g fill="#E9B84A" opacity="0.82">
        <circle cx="92" cy="102" r="22"/><circle cx="110" cy="178" r="20"/>
        <circle cx="188" cy="104" r="22"/><circle cx="174" cy="178" r="20"/>
      </g>
      <g fill="#FFF8DD" opacity="0.9">
        <ellipse cx="78" cy="148" rx="18" ry="12" transform="rotate(-20 78 148)"/>
        <ellipse cx="200" cy="148" rx="18" ry="12" transform="rotate(20 200 148)"/>
      </g>
      <g fill="#5C7A82" opacity="0.85">
        <circle cx="96" cy="96" r="5"/><circle cx="104" cy="106" r="3.5"/><circle cx="80" cy="150" r="4.5"/><circle cx="112" cy="182" r="4.5"/>
        <circle cx="186" cy="98" r="5"/><circle cx="178" cy="108" r="3.5"/><circle cx="198" cy="150" r="4.5"/><circle cx="170" cy="182" r="4.5"/>
      </g>
    `
  };

  /**
   * HORARIOS REALES EN ARGENTINA (Jueves a Domingos desde las 20:00 hs hasta las 00:59)
   * Corrige el bug previo de madrugada:
   * - Noche abierta: Jue(4), Vie(5), Sáb(6), Dom(0) con hora >= 20
   * - Madrugada abierta: Vie(5), Sáb(6), Dom(0), Lun(1) con hora < 1
   */
  function getStoreStatus() {
    try {
      const nowAr = new Date(
        new Date().toLocaleString('en-US', { timeZone: 'America/Argentina/Buenos_Aires' })
      );
      const day = nowAr.getDay(); // 0=Dom, 1=Lun, 2=Mar, 3=Mié, 4=Jue, 5=Vie, 6=Sáb
      const hour = nowAr.getHours();

      const isEveningOpen = (day === 0 || day >= 4) && hour >= 20;
      const isLateNightOpen = (day === 5 || day === 6 || day === 0 || day === 1) && hour < 1;

      if (isEveningOpen || isLateNightOpen) {
        return {
          open: true,
          heroText: 'Horno prendido ahora · Delivery sin cargo en Lomas',
          noticeText: ''
        };
      }

      const opensToday = day === 0 || day >= 4;
      const nextDayLabel = opensToday ? 'hoy' : 'el jueves';
      return {
        open: false,
        heroText: `Abrimos ${nextDayLabel} a las 20:00 hs · Delivery sin cargo en Lomas`,
        noticeText: `Ahora estamos cerrados (abrimos ${nextDayLabel} a las 20:00 hs). Podés armar tu pedido ahora y dejarlo listo.`
      };
    } catch {
      return {
        open: true,
        heroText: 'Jue a Dom desde las 20 hs · Delivery sin cargo en Lomas',
        noticeText: ''
      };
    }
  }

  /**
   * ESTADO DE LA APLICACIÓN
   */
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let selectedCooking = 'Al horno';
  let cart = loadCart();
  let prefs = loadPrefs();
  let mixtaState = {
    leftId: 'pizza-muzzarella',
    rightId: 'pizza-calabresa',
    activeHalf: 'left'
  };

  /**
   * REFERENCIAS DOM
   */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const headerOrderBtn = document.getElementById('header-order-btn');
  const headerCartCount = document.getElementById('header-cart-count');

  const liveOvenBadge = document.getElementById('live-oven-badge');
  const liveOvenStatus = document.getElementById('live-oven-status');

  const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanels = {
    pizzas: document.getElementById('panel-pizzas'),
    empanadas: document.getElementById('panel-empanadas')
  };
  const switchToEmpanadasBtn = document.getElementById('switch-to-empanadas');
  const openMixtaBannerBtn = document.getElementById('open-mixta-banner-btn');
  const cookingButtons = Array.from(document.querySelectorAll('.cooking-option'));

  const pizzasGrid = document.getElementById('pizzas-grid');
  const empanadasGrid = document.getElementById('empanadas-grid');

  const floatingCartBar = document.getElementById('floating-cart-bar');
  const openCartBarBtn = document.getElementById('open-cart-bar-btn');
  const barCartCount = document.getElementById('bar-cart-count');
  const barCartTotal = document.getElementById('bar-cart-total');

  // Mixta Builder Dialog
  const mixtaDialog = document.getElementById('mixta-dialog');
  const mixtaLeftGroup = document.getElementById('mixta-left-group');
  const mixtaRightGroup = document.getElementById('mixta-right-group');
  const mixtaLeftName = document.getElementById('mixta-left-name');
  const mixtaRightName = document.getElementById('mixta-right-name');
  const mixtaSwapBtn = document.getElementById('mixta-swap-btn');
  const mixtaHalfTabs = Array.from(document.querySelectorAll('.mixta-half-tab'));
  const mixtaPresetBtns = Array.from(document.querySelectorAll('.mixta-preset-btn'));
  const mixtaFlavorGrid = document.getElementById('mixta-flavor-grid');
  const mixtaSameAlert = document.getElementById('mixta-same-alert');
  const mixtaSameText = document.getElementById('mixta-same-text');
  const mixtaSwitchWholeBtn = document.getElementById('mixta-switch-whole-btn');
  const mixtaSummaryLabel = document.getElementById('mixta-summary-label');
  const addMixtaBtn = document.getElementById('add-mixta-btn');

  // Cart Dialog
  const cartDialog = document.getElementById('cart-dialog');
  const cartSubtitle = document.getElementById('cart-subtitle');
  const cartHoursNotice = document.getElementById('cart-hours-notice');
  const cartEmpty = document.getElementById('cart-empty');
  const cartBrowseBtn = document.getElementById('cart-browse-btn');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartCrossSell = document.getElementById('cart-cross-sell');
  const cartExtraFields = document.getElementById('cart-extra-fields');
  const fulfillmentBtns = Array.from(document.querySelectorAll('.fulfillment-btn'));
  const addressFieldGroup = document.getElementById('address-field-group');
  const orderAddressInput = document.getElementById('order-address');
  const pickupInfoBox = document.getElementById('pickup-info-box');
  const orderPickupNameInput = document.getElementById('order-pickup-name');
  const paymentBtns = Array.from(document.querySelectorAll('.payment-btn'));
  const cashChangeGroup = document.getElementById('cash-change-group');
  const orderCashAmountInput = document.getElementById('order-cash-amount');
  const empanadaFlavorsWrap = document.getElementById('empanada-flavors-wrap');
  const flavorChips = Array.from(document.querySelectorAll('.flavor-chip'));
  const orderNotesInput = document.getElementById('order-notes');
  const cartFooter = document.getElementById('cart-footer');
  const cartDeliveryLabel = document.getElementById('cart-delivery-label');
  const cartDeliveryTag = document.getElementById('cart-delivery-tag');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
  const waFallbackPanel = document.getElementById('wa-fallback-panel');
  const waFallbackOpen = document.getElementById('wa-fallback-open');
  const copyOrderBtn = document.getElementById('copy-order-btn');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const toastRegion = document.getElementById('toast-region');

  /**
   * UTILIDADES
   */
  const currencyFormatter = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  });

  function formatPrice(amount) {
    return currencyFormatter.format(amount).replace(/\s+/g, '');
  }

  function sanitizePhoneNumber(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    return digits.length >= 8 ? digits : '';
  }

  function hasConfiguredWhatsApp() {
    return Boolean(sanitizePhoneNumber(CONFIG.whatsappNumber));
  }

  function buildWhatsAppUrl(message) {
    const phone = sanitizePhoneNumber(CONFIG.whatsappNumber);
    const encoded = encodeURIComponent(message);
    return phone
      ? `https://wa.me/${phone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(CONFIG.storageKey);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) =>
          item &&
          typeof item.key === 'string' &&
          typeof item.name === 'string' &&
          typeof item.price === 'number' &&
          typeof item.qty === 'number' &&
          item.qty > 0
      );
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart));
    } catch {
      // Ignorar modo privado
    }
  }

  function loadPrefs() {
    const defaults = {
      fulfillment: 'delivery',
      payment: 'Efectivo',
      address: '',
      pickupName: '',
      cashAmount: ''
    };
    try {
      const saved = localStorage.getItem(CONFIG.prefsKey);
      if (!saved) return defaults;
      const parsed = JSON.parse(saved);
      return {
        ...defaults,
        fulfillment: parsed.fulfillment === 'retiro' ? 'retiro' : 'delivery',
        payment: ['Efectivo', 'Transferencia', 'Mercado Pago'].includes(parsed.payment)
          ? parsed.payment
          : 'Efectivo',
        address: typeof parsed.address === 'string' ? parsed.address : '',
        pickupName: typeof parsed.pickupName === 'string' ? parsed.pickupName : '',
        cashAmount: typeof parsed.cashAmount === 'string' ? parsed.cashAmount : ''
      };
    } catch {
      return defaults;
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(CONFIG.prefsKey, JSON.stringify(prefs));
    } catch {
      // Ignorar modo privado
    }
  }

  function getItemKey(productId, variant = '') {
    return variant ? `${productId}::${variant}` : productId;
  }

  function getItemQty(key) {
    const found = cart.find((item) => item.key === key);
    return found ? found.qty : 0;
  }

  function getMixtaTotalQty() {
    return cart
      .filter((item) => item.id === 'pizza-mixtas')
      .reduce((acc, item) => acc + item.qty, 0);
  }

  function getCartCount() {
    return cart.reduce((acc, item) => acc + item.qty, 0);
  }

  function getCartTotal() {
    return cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  }

  function smoothScrollTo(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  let toastTimer = null;
  let toastRemoveTimer = null;
  function showToast(message) {
    if (!toastRegion) return;
    toastRegion.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastRegion.appendChild(toast);

    clearTimeout(toastTimer);
    clearTimeout(toastRemoveTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('is-leaving');
      toastRemoveTimer = setTimeout(() => toast.remove(), 260);
    }, 2500);
  }

  function triggerBadgePop() {
    [headerCartCount, barCartCount].forEach((el) => {
      if (!el || el.hidden) return;
      el.classList.remove('is-pop');
      void el.offsetWidth;
      el.classList.add('is-pop');
    });
  }

  /**
   * OPERACIONES DEL CARRITO
   */
  function addToCart({ id, name, price, category, variant = '' }, sourceCard = null) {
    const key = getItemKey(id, variant);
    const existing = cart.find((item) => item.key === key);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        key,
        id,
        name,
        price,
        category,
        variant,
        qty: 1
      });
    }

    if (waFallbackPanel) waFallbackPanel.hidden = true;
    saveCart();
    renderAll();
    triggerBadgePop();

    if (sourceCard) {
      const updatedCard = document.querySelector(`[data-card-key="${CSS.escape(key)}"]`);
      if (updatedCard) {
        updatedCard.classList.remove('just-added');
        void updatedCard.offsetWidth;
        updatedCard.classList.add('just-added');
      }
    }

    const label = variant ? `${name} (${variant})` : name;
    showToast(`Agregaste ${label} al pedido`);
  }

  function updateCartQty(key, delta) {
    const idx = cart.findIndex((item) => item.key === key);
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      const removedName = cart[idx].name;
      cart.splice(idx, 1);
      showToast(`Quitaste ${removedName} del pedido`);
    }

    if (waFallbackPanel) waFallbackPanel.hidden = true;
    saveCart();
    renderAll();
  }

  function removeFromCart(key) {
    const idx = cart.findIndex((item) => item.key === key);
    if (idx === -1) return;
    const removedName = cart[idx].name;
    cart.splice(idx, 1);
    if (waFallbackPanel) waFallbackPanel.hidden = true;
    saveCart();
    renderAll();
    showToast(`Quitaste ${removedName} del pedido`);
  }

  function clearCart() {
    if (cart.length === 0) return;
    cart = [];
    if (waFallbackPanel) waFallbackPanel.hidden = true;
    saveCart();
    renderAll();
    showToast('Vaciaste tu pedido');
  }

  function upgradeUnitsToHalfDozen(unitKey, cookingVariant) {
    const idx = cart.findIndex((item) => item.key === unitKey);
    if (idx === -1) return;
    cart.splice(idx, 1);
    addToCart({
      id: 'emp-media-docena',
      name: 'Media Docena de Empanadas',
      price: 16000,
      category: 'empanada',
      variant: cookingVariant || 'Al horno'
    });
    showToast('¡Cambiaste a Media Docena (6 u.) y ahorraste!');
  }

  /**
   * RENDERIZADO DEL MENÚ
   */
  function createMenuCardHTML({
    id,
    name,
    displayTitle,
    price,
    desc,
    badge,
    note,
    category,
    featured = false,
    isMixta = false,
    variant = ''
  }) {
    const key = getItemKey(id, variant);
    const qty = isMixta ? getMixtaTotalQty() : getItemQty(key);
    const title = displayTitle || name;

    const badgeHTML = badge
      ? `<span class="menu-badge menu-badge--${badge.tone}">${badge.text}</span>`
      : '';

    const variantBadgeHTML = variant
      ? `<span class="menu-badge menu-badge--green">${variant}</span>`
      : '';

    const noteHTML = note
      ? `<span class="menu-price-note">${note}</span>`
      : isMixta && qty > 0
        ? `<span class="menu-price-note menu-price-note--gold">${qty} en tu pedido</span>`
        : '';

    let actionHTML = '';
    if (isMixta) {
      actionHTML = `
        <button type="button" class="btn btn-gold btn-sm mixta-card-btn" data-action="open-mixta">
          <svg width="16" height="16" aria-hidden="true"><use href="#icon-half-pizza"></use></svg>
          <span>${qty > 0 ? 'Armar otra Mixta' : 'Elegir 2 mitades →'}</span>
        </button>
      `;
    } else if (qty > 0) {
      actionHTML = `
        <div class="qty-stepper" aria-label="Cantidad de ${title}">
          <button type="button" class="qty-btn" data-action="dec" data-key="${key}" aria-label="Restar una unidad de ${title}">−</button>
          <span class="qty-value" aria-live="polite">${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-key="${key}" aria-label="Sumar una unidad de ${title}">+</button>
        </div>
      `;
    } else {
      actionHTML = `
        <button
          type="button"
          class="btn-add"
          data-action="add"
          data-id="${id}"
          data-name="${name}"
          data-price="${price}"
          data-category="${category}"
          data-variant="${variant}"
        >
          <span>+ Agregar</span>
        </button>
      `;
    }

    const classes = [
      'menu-card',
      qty > 0 ? 'in-cart' : '',
      featured ? 'menu-card--featured' : '',
      isMixta ? 'menu-card--mixta' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return `
      <article class="${classes}" data-card-key="${key}">
        <div class="menu-card-top">
          <div>
            <div class="menu-card-title-row">
              <h3 class="menu-card-name">${title}</h3>
              ${badgeHTML}
              ${variantBadgeHTML}
            </div>
            <p class="menu-card-desc">${desc}</p>
          </div>
        </div>
        <div class="menu-card-bottom">
          <div class="menu-price-wrap">
            <span class="menu-price">${formatPrice(price)}</span>
            ${noteHTML}
          </div>
          ${actionHTML}
        </div>
      </article>
    `;
  }

  function renderPizzas() {
    if (!pizzasGrid) return;
    pizzasGrid.innerHTML = PIZZAS.map((pizza) =>
      createMenuCardHTML({
        ...pizza,
        category: 'pizza'
      })
    ).join('');
  }

  function renderEmpanadas() {
    if (!empanadasGrid) return;
    empanadasGrid.innerHTML = EMPANADAS.map((emp) =>
      createMenuCardHTML({
        ...emp,
        displayTitle: emp.shortName,
        category: 'empanada',
        variant: selectedCooking
      })
    ).join('');
  }

  /**
   * ARMADOR VISUAL DE PIZZA MIXTA (2 MITADES)
   */
  function getPizzaById(id) {
    return SINGLE_PIZZAS.find((p) => p.id === id) || SINGLE_PIZZAS[0];
  }

  function animateHalfUpdate(groupEl) {
    if (!groupEl || prefersReducedMotion()) return;
    groupEl.classList.remove('is-updating');
    void groupEl.offsetWidth;
    groupEl.classList.add('is-updating');
  }

  function renderMixtaBuilder(changedHalf = 'both') {
    const leftPizza = getPizzaById(mixtaState.leftId);
    const rightPizza = getPizzaById(mixtaState.rightId);

    if (mixtaLeftGroup && (changedHalf === 'left' || changedHalf === 'both')) {
      mixtaLeftGroup.innerHTML = (PIZZA_RECIPES[leftPizza.id] || PIZZA_RECIPES['pizza-muzzarella'])();
      if (changedHalf === 'left') animateHalfUpdate(mixtaLeftGroup);
    }

    if (mixtaRightGroup && (changedHalf === 'right' || changedHalf === 'both')) {
      mixtaRightGroup.innerHTML = (PIZZA_RECIPES[rightPizza.id] || PIZZA_RECIPES['pizza-calabresa'])();
      if (changedHalf === 'right') animateHalfUpdate(mixtaRightGroup);
    }

    if (mixtaLeftName) mixtaLeftName.textContent = leftPizza.name;
    if (mixtaRightName) mixtaRightName.textContent = rightPizza.name;
    if (mixtaSummaryLabel) {
      mixtaSummaryLabel.textContent = `Mitad ${leftPizza.name} / Mitad ${rightPizza.name}`;
    }

    mixtaHalfTabs.forEach((tab) => {
      const isSelected = tab.dataset.half === mixtaState.activeHalf;
      tab.setAttribute('aria-selected', String(isSelected));
    });

    // Alerta útil si eligió el mismo sabor en ambas mitades y entera sale más barata
    if (mixtaSameAlert && mixtaSameText && mixtaSwitchWholeBtn) {
      const sameHalf = leftPizza.id === rightPizza.id;
      const savings = 20000 - leftPizza.price;
      if (sameHalf && savings > 0) {
        mixtaSameAlert.hidden = false;
        mixtaSameText.textContent = `Elegiste ${leftPizza.name} en las dos mitades. Entera te sale ${formatPrice(leftPizza.price)} (ahorrás ${formatPrice(savings)}).`;
        mixtaSwitchWholeBtn.textContent = `Llevar entera — ${formatPrice(leftPizza.price)}`;
      } else if (sameHalf) {
        mixtaSameAlert.hidden = false;
        mixtaSameText.textContent = `Elegiste ${leftPizza.name} en ambas mitades. Podés llevarla entera o probar otro gusto en la Mitad 2.`;
        mixtaSwitchWholeBtn.textContent = `Llevar ${leftPizza.name} entera`;
      } else {
        mixtaSameAlert.hidden = true;
      }
    }

    // Grilla de los 9 gustos reales
    if (mixtaFlavorGrid) {
      const currentSelectedId =
        mixtaState.activeHalf === 'left' ? mixtaState.leftId : mixtaState.rightId;
      const otherHalfId =
        mixtaState.activeHalf === 'left' ? mixtaState.rightId : mixtaState.leftId;

      mixtaFlavorGrid.innerHTML = SINGLE_PIZZAS.map((pizza) => {
        const isCurrent = pizza.id === currentSelectedId;
        const isOther = pizza.id === otherHalfId;
        const otherLabel = mixtaState.activeHalf === 'left' ? 'Mitad 2' : 'Mitad 1';
        return `
          <button
            type="button"
            class="mixta-flavor-btn ${isCurrent ? 'is-selected' : ''}"
            data-flavor-id="${pizza.id}"
            aria-pressed="${isCurrent}"
          >
            <span class="mixta-flavor-top">
              <strong>${pizza.name}</strong>
              ${isCurrent ? '<span class="mixta-flavor-tag">Activa</span>' : isOther ? `<span class="mixta-flavor-tag mixta-flavor-tag--soft">${otherLabel}</span>` : ''}
            </span>
            <span class="mixta-flavor-hint">${pizza.shortHint}</span>
          </button>
        `;
      }).join('');
    }
  }

  function openMixtaDialog() {
    if (!mixtaDialog || mixtaDialog.open) return;
    renderMixtaBuilder('both');
    mixtaDialog.showModal();
  }

  function initMixtaBuilder() {
    if (!mixtaDialog) return;

    if (openMixtaBannerBtn) {
      openMixtaBannerBtn.addEventListener('click', openMixtaDialog);
    }

    mixtaHalfTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        mixtaState.activeHalf = tab.dataset.half === 'right' ? 'right' : 'left';
        renderMixtaBuilder('none');
      });
    });

    if (mixtaSwapBtn) {
      mixtaSwapBtn.addEventListener('click', () => {
        const prevLeft = mixtaState.leftId;
        mixtaState.leftId = mixtaState.rightId;
        mixtaState.rightId = prevLeft;
        mixtaSwapBtn.classList.remove('is-spinning');
        void mixtaSwapBtn.offsetWidth;
        mixtaSwapBtn.classList.add('is-spinning');
        renderMixtaBuilder('both');
      });
    }

    mixtaPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!btn.dataset.left || !btn.dataset.right) return;
        mixtaState.leftId = btn.dataset.left;
        mixtaState.rightId = btn.dataset.right;
        renderMixtaBuilder('both');
      });
    });

    if (mixtaFlavorGrid) {
      mixtaFlavorGrid.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-flavor-id]');
        if (!btn) return;
        const flavorId = btn.dataset.flavorId;
        if (mixtaState.activeHalf === 'left') {
          mixtaState.leftId = flavorId;
          renderMixtaBuilder('left');
        } else {
          mixtaState.rightId = flavorId;
          renderMixtaBuilder('right');
        }
      });
    }

    if (mixtaSwitchWholeBtn) {
      mixtaSwitchWholeBtn.addEventListener('click', () => {
        const pizza = getPizzaById(mixtaState.leftId);
        addToCart({
          id: pizza.id,
          name: pizza.name,
          price: pizza.price,
          category: 'pizza'
        });
        mixtaDialog.close();
      });
    }

    if (addMixtaBtn) {
      addMixtaBtn.addEventListener('click', () => {
        const leftPizza = getPizzaById(mixtaState.leftId);
        const rightPizza = getPizzaById(mixtaState.rightId);
        addToCart({
          id: 'pizza-mixtas',
          name: 'Pizza Mixta',
          price: 20000,
          category: 'pizza',
          variant: `Mitad ${leftPizza.name} / Mitad ${rightPizza.name}`
        });
        mixtaDialog.close();
      });
    }

    attachDialogDismiss(mixtaDialog);
  }

  /**
   * RENDERIZADO DEL CARRITO, CROSS-SELL Y PREFERENCIAS
   */
  function syncCheckoutControls() {
    const isDelivery = prefs.fulfillment === 'delivery';

    fulfillmentBtns.forEach((btn) => {
      btn.setAttribute('aria-checked', String(btn.dataset.fulfillment === prefs.fulfillment));
    });

    if (addressFieldGroup) addressFieldGroup.hidden = !isDelivery;
    if (pickupInfoBox) pickupInfoBox.hidden = isDelivery;

    if (cartSubtitle) {
      cartSubtitle.textContent = isDelivery
        ? 'Delivery sin cargo en Lomas de Zamora'
        : 'Retiro en Martín Rodríguez 2720, Lomas de Zamora';
    }
    if (cartDeliveryLabel) {
      cartDeliveryLabel.textContent = isDelivery ? 'Delivery en Lomas' : 'Retiro en el local';
    }
    if (cartDeliveryTag) {
      cartDeliveryTag.textContent = isDelivery ? 'SIN CARGO' : 'MARTÍN RODRÍGUEZ 2720';
    }

    paymentBtns.forEach((btn) => {
      btn.setAttribute('aria-checked', String(btn.dataset.payment === prefs.payment));
    });
    if (cashChangeGroup) {
      cashChangeGroup.hidden = prefs.payment !== 'Efectivo';
    }
  }

  function renderCartCrossSell() {
    if (!cartCrossSell) return;
    if (cart.length === 0) {
      cartCrossSell.hidden = true;
      cartCrossSell.innerHTML = '';
      return;
    }

    // 1. Nudge de ahorro si agregó 5 o más empanadas por unidad
    const highUnitItem = cart.find((item) => item.id === 'emp-unidad' && item.qty >= 5);
    if (highUnitItem) {
      const currentCost = highUnitItem.qty * highUnitItem.price;
      cartCrossSell.hidden = false;
      cartCrossSell.innerHTML = `
        <div class="cart-upsell-card cart-upsell-card--savings">
          <div class="cart-upsell-copy">
            <strong>¡Te conviene Media Docena!</strong>
            <span>Llevás ${highUnitItem.qty} unidades (${formatPrice(currentCost)}). Por $16.000 te llevás 6 empanadas (${highUnitItem.variant || 'Al horno'}).</span>
          </div>
          <button
            type="button"
            class="btn btn-outline-dark btn-sm"
            data-upsell="upgrade-half"
            data-key="${highUnitItem.key}"
            data-variant="${highUnitItem.variant || 'Al horno'}"
          >
            Cambiar a Media Docena
          </button>
        </div>
      `;
      return;
    }

    // 2. Cross-sell contextual: tiene pizza pero todavía no sumó empanadas
    const hasPizza = cart.some((item) => item.category === 'pizza');
    const hasEmpanadas = cart.some((item) => item.category === 'empanada');
    if (hasPizza && !hasEmpanadas) {
      cartCrossSell.hidden = false;
      cartCrossSell.innerHTML = `
        <div class="cart-upsell-card">
          <div class="cart-upsell-copy">
            <strong>¿Arrancamos con unas empanadas?</strong>
            <span>Media Docena (6 u.) · <strong>$16.000</strong> · Ahorrás $2.000</span>
          </div>
          <div class="cart-upsell-actions">
            <button type="button" class="btn btn-outline-dark btn-sm" data-upsell="add-half" data-cooking="Al horno">+ Al horno</button>
            <button type="button" class="btn btn-outline-dark btn-sm" data-upsell="add-half" data-cooking="Fritas">+ Fritas</button>
          </div>
        </div>
      `;
      return;
    }

    cartCrossSell.hidden = true;
    cartCrossSell.innerHTML = '';
  }

  function renderCartUI() {
    const count = getCartCount();
    const total = getCartTotal();
    const hasItems = count > 0;
    const hasEmpanadas = cart.some((item) => item.category === 'empanada');

    if (headerCartCount) {
      headerCartCount.textContent = String(count);
      headerCartCount.hidden = !hasItems;
    }

    if (floatingCartBar) {
      floatingCartBar.classList.toggle('is-visible', hasItems);
      floatingCartBar.setAttribute('aria-hidden', String(!hasItems));
      floatingCartBar.inert = !hasItems;
      document.body.classList.toggle('has-cart-items', hasItems);
    }
    if (barCartCount) barCartCount.textContent = String(count);
    if (barCartTotal) barCartTotal.textContent = formatPrice(total);

    if (cartEmpty) cartEmpty.hidden = hasItems;
    if (cartItemsList) cartItemsList.hidden = !hasItems;
    if (cartExtraFields) cartExtraFields.hidden = !hasItems;
    if (cartFooter) cartFooter.hidden = !hasItems;
    if (cartTotalPrice) cartTotalPrice.textContent = formatPrice(total);
    if (empanadaFlavorsWrap) empanadaFlavorsWrap.hidden = !hasEmpanadas;

    syncCheckoutControls();
    renderCartCrossSell();

    if (cartItemsList && hasItems) {
      cartItemsList.innerHTML = cart
        .map((item) => {
          const subtotal = item.price * item.qty;
          const variantTag = item.variant
            ? `<span class="cart-item-meta">${item.variant}</span>`
            : '';

          return `
            <li class="cart-item">
              <div class="cart-item-top">
                <div>
                  <div class="cart-item-name">${item.name}</div>
                  ${variantTag}
                </div>
                <button type="button" class="cart-item-remove" data-cart-action="remove" data-key="${item.key}" aria-label="Eliminar ${item.name}">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>
                  </svg>
                </button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper">
                  <button type="button" class="qty-btn" data-cart-action="dec" data-key="${item.key}" aria-label="Restar una unidad de ${item.name}">−</button>
                  <span class="qty-value">${item.qty}</span>
                  <button type="button" class="qty-btn" data-cart-action="inc" data-key="${item.key}" aria-label="Sumar una unidad de ${item.name}">+</button>
                </div>
                <div class="cart-item-subtotal">
                  ${formatPrice(subtotal)}
                  ${item.qty > 1 ? `<span class="cart-item-unit">${formatPrice(item.price)} c/u</span>` : ''}
                </div>
              </div>
            </li>
          `;
        })
        .join('');
    }
  }

  function renderAll() {
    renderPizzas();
    renderEmpanadas();
    renderCartUI();
  }

  /**
   * GENERACIÓN DEL MENSAJE ESTRUCTURADO PARA WHATSAPP
   */
  function buildOrderMessage() {
    const lines = [
      `¡Hola ${CONFIG.businessName}! Quiero hacer el siguiente pedido:`,
      ''
    ];

    cart.forEach((item) => {
      const variantLabel = item.variant ? ` (${item.variant})` : '';
      const lineSubtotal = formatPrice(item.price * item.qty);
      lines.push(`• ${item.qty}x ${item.name}${variantLabel} — ${lineSubtotal}`);
    });

    lines.push('');
    if (prefs.fulfillment === 'delivery') {
      lines.push('Entrega: Delivery sin cargo (Lomas de Zamora)');
    } else {
      lines.push(`Entrega: Retiro en el local (${CONFIG.address})`);
    }
    lines.push(`*Total estimado: ${formatPrice(getCartTotal())}*`);

    let payLine = `Medio de pago: ${prefs.payment}`;
    if (prefs.payment === 'Efectivo') {
      const cashVal = orderCashAmountInput ? orderCashAmountInput.value.trim() : prefs.cashAmount;
      if (cashVal) payLine += ` (abono con ${cashVal})`;
    }
    lines.push(payLine);
    lines.push('');

    if (prefs.fulfillment === 'delivery') {
      const address = orderAddressInput ? orderAddressInput.value.trim() : prefs.address;
      lines.push(
        address
          ? `*Dirección:* ${address}`
          : '*Dirección:* [Completar calle, altura y entre calles]'
      );
    } else {
      const pickupName = orderPickupNameInput ? orderPickupNameInput.value.trim() : prefs.pickupName;
      lines.push(
        pickupName
          ? `*Retira a nombre de:* ${pickupName}`
          : '*Retira a nombre de:* [Completar nombre]'
      );
    }

    const notes = orderNotesInput ? orderNotesInput.value.trim() : '';
    const hasEmpanadas = cart.some((item) => item.category === 'empanada');

    if (notes) {
      lines.push(`*Aclaraciones:* ${notes}`);
    } else if (hasEmpanadas) {
      lines.push('*Gustos de empanadas:* [Indicar gustos]');
    }

    lines.push('');
    lines.push('¡Muchas gracias!');
    return lines.join('\n');
  }

  /**
   * CONTROL DE TABS ACCESIBLES (Modern Web Guidance)
   */
  function selectTab(tabKey, shouldFocus = false) {
    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.tab === tabKey;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.toggleAttribute('focusgroupstart', isSelected);
      if (isSelected && shouldFocus) {
        btn.focus();
      }
      if (isSelected && typeof btn.scrollIntoView === 'function') {
        btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });

    Object.entries(tabPanels).forEach(([key, panel]) => {
      if (!panel) return;
      if (key === tabKey) {
        panel.removeAttribute('hidden');
      } else {
        panel.hidden = 'until-found';
      }
    });
  }

  function initTabs() {
    tabButtons.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        selectTab(btn.dataset.tab);
      });

      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const dir = event.key === 'ArrowRight' ? 1 : -1;
          const nextIndex = (index + dir + tabButtons.length) % tabButtons.length;
          selectTab(tabButtons[nextIndex].dataset.tab, true);
        } else if (event.key === 'Home') {
          event.preventDefault();
          selectTab(tabButtons[0].dataset.tab, true);
        } else if (event.key === 'End') {
          event.preventDefault();
          selectTab(tabButtons[tabButtons.length - 1].dataset.tab, true);
        }
      });
    });

    Object.entries(tabPanels).forEach(([key, panel]) => {
      if (!panel) return;
      panel.addEventListener('beforematch', () => {
        selectTab(key);
      });
    });

    if (switchToEmpanadasBtn) {
      switchToEmpanadasBtn.addEventListener('click', () => {
        selectTab('empanadas', true);
        smoothScrollTo(document.getElementById('menu'));
      });
    }
  }

  /**
   * SELECTOR DE COCCIÓN DE EMPANADAS (Al horno / Fritas)
   */
  function initCookingSelector() {
    const activateCooking = (btn, shouldFocus = false) => {
      const value = btn.dataset.cooking;
      if (!value) return;
      selectedCooking = value;
      cookingButtons.forEach((opt) => {
        opt.setAttribute('aria-checked', String(opt === btn));
      });
      if (shouldFocus) btn.focus();
      renderEmpanadas();
    };

    cookingButtons.forEach((btn, index) => {
      btn.addEventListener('click', () => activateCooking(btn));
      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const next = cookingButtons[(index + 1) % cookingButtons.length];
          activateCooking(next, true);
        }
      });
    });
  }

  /**
   * CONTROLES DE CHECKOUT (DELIVERY / RETIRO, PAGO, GUSTOS EMPANADAS)
   */
  function initCheckoutControls() {
    if (orderAddressInput) {
      orderAddressInput.value = prefs.address;
      orderAddressInput.addEventListener('input', () => {
        prefs.address = orderAddressInput.value;
        savePrefs();
      });
    }

    if (orderPickupNameInput) {
      orderPickupNameInput.value = prefs.pickupName;
      orderPickupNameInput.addEventListener('input', () => {
        prefs.pickupName = orderPickupNameInput.value;
        savePrefs();
      });
    }

    if (orderCashAmountInput) {
      orderCashAmountInput.value = prefs.cashAmount;
      orderCashAmountInput.addEventListener('input', () => {
        prefs.cashAmount = orderCashAmountInput.value;
        savePrefs();
      });
    }

    fulfillmentBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        prefs.fulfillment = btn.dataset.fulfillment === 'retiro' ? 'retiro' : 'delivery';
        savePrefs();
        syncCheckoutControls();
      });
    });

    paymentBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        prefs.payment = btn.dataset.payment || 'Efectivo';
        savePrefs();
        syncCheckoutControls();
      });
    });

    flavorChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const flavor = chip.dataset.flavor;
        if (!flavor || !orderNotesInput) return;
        const current = orderNotesInput.value.trim();
        orderNotesInput.value = current ? `${current}, ${flavor}` : `Empanadas: ${flavor}`;
        showToast(`Sumaste gusto ${flavor} a las aclaraciones`);
      });
    });

    if (cartCrossSell) {
      cartCrossSell.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-upsell]');
        if (!btn) return;
        const type = btn.dataset.upsell;
        if (type === 'add-half') {
          addToCart({
            id: 'emp-media-docena',
            name: 'Media Docena de Empanadas',
            price: 16000,
            category: 'empanada',
            variant: btn.dataset.cooking || 'Al horno'
          });
        } else if (type === 'upgrade-half') {
          upgradeUnitsToHalfDozen(btn.dataset.key, btn.dataset.variant);
        }
      });
    }
  }

  /**
   * DELEGACIÓN DE EVENTOS EN MENÚ Y CARRITO
   */
  function handleMenuClick(event) {
    const target = event.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    if (action === 'open-mixta') {
      openMixtaDialog();
    } else if (action === 'add') {
      const card = target.closest('.menu-card');
      addToCart(
        {
          id: target.dataset.id,
          name: target.dataset.name,
          price: Number(target.dataset.price),
          category: target.dataset.category,
          variant: target.dataset.variant || ''
        },
        card
      );
    } else if (action === 'inc') {
      updateCartQty(target.dataset.key, 1);
    } else if (action === 'dec') {
      updateCartQty(target.dataset.key, -1);
    }
  }

  function handleCartListClick(event) {
    const target = event.target.closest('[data-cart-action]');
    if (!target) return;

    const action = target.dataset.cartAction;
    const key = target.dataset.key;
    if (action === 'inc') updateCartQty(key, 1);
    else if (action === 'dec') updateCartQty(key, -1);
    else if (action === 'remove') removeFromCart(key);
  }

  /**
   * DIALOGS NATIVOS + FALLBACK LIGHT DISMISS (Modern Web Guidance)
   */
  function attachDialogDismiss(dialogEl) {
    if (!dialogEl) return;

    dialogEl.addEventListener('close', () => {
      dialogEl.returnValue = '';
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialogEl.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialogEl);
      });
      dialogEl.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialogEl)) {
          dialogEl.close();
        }
      });
    }
  }

  function openCartDialog() {
    if (!cartDialog || cartDialog.open) return;
    if (waFallbackPanel) waFallbackPanel.hidden = true;
    renderCartUI();
    cartDialog.showModal();
  }

  /**
   * ESTADO EN VIVO DEL HORNO
   */
  function initStoreStatus() {
    const status = getStoreStatus();
    if (liveOvenStatus) liveOvenStatus.textContent = status.heroText;
    if (liveOvenBadge) liveOvenBadge.classList.toggle('is-closed', !status.open);

    if (cartHoursNotice) {
      if (!status.open && status.noticeText) {
        cartHoursNotice.hidden = false;
        cartHoursNotice.textContent = status.noticeText;
      } else {
        cartHoursNotice.hidden = true;
      }
    }
  }

  /**
   * NAVEGACIÓN, LINKS DIRECTOS Y EVENTOS GLOBALES
   */
  function initNavigationAndLinks() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const defaultWaUrl = buildWhatsAppUrl(
      `¡Hola ${CONFIG.businessName}! Quiero consultar para hacer un pedido a la piedra.`
    );
    document.querySelectorAll('.js-direct-wa').forEach((link) => {
      link.setAttribute('href', defaultWaUrl);
    });

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 14);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (navToggle && mobileNav) {
      const setMobileNavState = (open) => {
        navToggle.setAttribute('aria-expanded', String(open));
        mobileNav.classList.toggle('is-open', open);
        mobileNav.setAttribute('aria-hidden', String(!open));
        mobileNav.inert = !open;
      };

      const closeMobileNav = () => setMobileNavState(false);

      navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setMobileNavState(!isOpen);
      });

      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileNav);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
          closeMobileNav();
          navToggle.focus();
        }
      });

      document.addEventListener('pointerdown', (event) => {
        if (
          mobileNav.classList.contains('is-open') &&
          header &&
          !header.contains(event.target)
        ) {
          closeMobileNav();
        }
      });
    }

    if (headerOrderBtn) {
      headerOrderBtn.addEventListener('click', () => {
        if (getCartCount() > 0) {
          openCartDialog();
        } else {
          smoothScrollTo(document.getElementById('menu'));
          showToast('Elegí tus pizzas o empanadas para armar el pedido');
        }
      });
    }

    if (openCartBarBtn) {
      openCartBarBtn.addEventListener('click', openCartDialog);
    }

    if (cartBrowseBtn) {
      cartBrowseBtn.addEventListener('click', () => {
        if (cartDialog && cartDialog.open) cartDialog.close();
        smoothScrollTo(document.getElementById('menu'));
      });
    }

    // Enviar pedido por WhatsApp (con fallback honesto si falta cargar el número real)
    if (sendWhatsappBtn) {
      sendWhatsappBtn.addEventListener('click', async () => {
        if (cart.length === 0) return;
        const message = buildOrderMessage();
        const url = buildWhatsAppUrl(message);

        if (hasConfiguredWhatsApp()) {
          window.open(url, '_blank', 'noopener,noreferrer');
          return;
        }

        // Fallback amigable mientras el número real esté como placeholder
        try {
          await navigator.clipboard.writeText(message);
        } catch {
          // Continuar mostrando las opciones manuales
        }

        if (waFallbackOpen) waFallbackOpen.setAttribute('href', url);
        if (waFallbackPanel) waFallbackPanel.hidden = false;
        showToast('Pedido copiado. Elegí cómo enviarlo abajo');
      });
    }

    if (copyOrderBtn) {
      copyOrderBtn.addEventListener('click', async () => {
        if (cart.length === 0) return;
        const message = buildOrderMessage();
        try {
          await navigator.clipboard.writeText(message);
          showToast('¡Detalle copiado! Listo para pegar en WhatsApp');
        } catch {
          showToast('No se pudo copiar automáticamente');
        }
      });
    }

    if (clearCartBtn) {
      clearCartBtn.addEventListener('click', clearCart);
    }

    if (pizzasGrid) pizzasGrid.addEventListener('click', handleMenuClick);
    if (empanadasGrid) empanadasGrid.addEventListener('click', handleMenuClick);
    if (cartItemsList) cartItemsList.addEventListener('click', handleCartListClick);

    attachDialogDismiss(cartDialog);
  }

  function init() {
    initStoreStatus();
    initTabs();
    initCookingSelector();
    initMixtaBuilder();
    initCheckoutControls();
    initNavigationAndLinks();
    renderAll();
  }

  init();
})();
