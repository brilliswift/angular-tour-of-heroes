import { ChangeDetectionStrategy, Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ColorAsset {
  name: string;
  hex: string;
  tailwind: string;
  role: string;
  category: 'pink' | 'sage' | 'neutral';
  textColor: string;
}

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: 'lips' | 'cheeks' | 'eyes' | 'skin';
  shade: string;
  rating: number;
  reviewsCount: number;
  tag: string;
  description: string;
  skinTone: string;
  affiliateCode: string;
}

interface Review {
  id: number;
  author: string;
  product: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

interface MemoryCard {
  id: number;
  icon: string;
  label: string;
  bg: string;
  flipped: boolean;
  matched: boolean;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans selection:bg-[#FADADD] selection:text-[#1A1A1A] pb-20">
      <!-- Top Notification Toast -->
      @if (toastMessage()) {
        <div class="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#1A1A1A] text-white px-5 py-3 rounded-full shadow-xl border border-[#B2AC88]/30 animate-fade-in-up text-sm font-medium">
          <span class="w-2 h-2 rounded-full bg-[#B2AC88]"></span>
          {{ toastMessage() }}
        </div>
      }

      <!-- Navigation Bar -->
      <header class="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-[#1A1A1A]/10">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 cursor-pointer" (click)="activeTab.set('shop')">
            <!-- Custom SVG Brand Icon -->
            <div class="w-9 h-9 rounded-full bg-[#FADADD] border border-[#1A1A1A] flex items-center justify-center shadow-[2px_2px_0px_#1A1A1A]">
              <svg class="w-5 h-5 text-[#1A1A1A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
              </svg>
            </div>
            <div>
              <span class="font-serif text-lg sm:text-xl tracking-wide font-bold block leading-none">Petal.com</span>
              <span class="text-[10px] uppercase tracking-widest text-[#6B7B6E] font-semibold">Woman Go Glow</span>
            </div>
          </div>

          <nav class="hidden md:flex items-center gap-5 text-sm font-medium">
            <button (click)="activeTab.set('shop')"
              [class]="'transition-colors cursor-pointer ' + (activeTab() === 'shop' ? 'text-[#1A1A1A] underline decoration-[#FADADD] decoration-2 underline-offset-4 font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]')">
              Picks & Shop
            </button>
            <button (click)="activeTab.set('tryon')"
              [class]="'transition-colors cursor-pointer ' + (activeTab() === 'tryon' ? 'text-[#1A1A1A] underline decoration-[#B2AC88] decoration-2 underline-offset-4 font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]')">
              Virtual Try-On
            </button>
            <button (click)="activeTab.set('reviews')"
              [class]="'transition-colors cursor-pointer ' + (activeTab() === 'reviews' ? 'text-[#1A1A1A] underline decoration-[#FADADD] decoration-2 underline-offset-4 font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]')">
              Reviews
            </button>
            <button (click)="activeTab.set('game')"
              [class]="'transition-colors cursor-pointer ' + (activeTab() === 'game' ? 'text-[#1A1A1A] underline decoration-[#B2AC88] decoration-2 underline-offset-4 font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]')">
              Mini Game
            </button>
            <button (click)="activeTab.set('assets')"
              [class]="'transition-colors cursor-pointer ' + (activeTab() === 'assets' ? 'text-[#1A1A1A] underline decoration-[#1A1A1A] decoration-2 underline-offset-4 font-bold' : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A]')">
              Brand Kit
            </button>
          </nav>

          <div class="flex items-center gap-2">
            <!-- Reward Coins Pill -->
            <button (click)="activeTab.set('game')" title="Earn coins playing the mini-game!"
              class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#B2AC88]/25 border border-[#1A1A1A]/20 text-xs font-bold cursor-pointer hover:bg-[#B2AC88]/40 transition-colors">
              <span class="w-2 h-2 rounded-full bg-[#E8A0A8]"></span>
              {{ coins() }} pts
            </button>

            <!-- Cart Button -->
            <button (click)="cartOpen.set(!cartOpen())"
              class="px-3.5 py-2 rounded-full bg-[#1A1A1A] text-white text-xs sm:text-sm font-medium hover:bg-[#B2AC88] hover:text-[#1A1A1A] border border-[#1A1A1A] transition-all cursor-pointer shadow-[2px_2px_0px_#FADADD] flex items-center gap-1.5">
              <span>Bag</span>
              <span class="px-1.5 py-0.2 rounded-full bg-[#FADADD] text-[#1A1A1A] text-[10px] font-bold">{{ cartCount() }}</span>
            </button>
          </div>
        </div>

        <!-- Mobile Sub-Nav -->
        <div class="md:hidden flex items-center gap-2 overflow-x-auto px-4 pb-2.5 no-scrollbar">
          @for (tab of tabs; track tab.id) {
            <button (click)="activeTab.set(tab.id)"
              [class]="'px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ' +
              (activeTab() === tab.id ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-[#1A1A1A]/70 border-[#1A1A1A]/15')">
              {{ tab.label }}
            </button>
          }
        </div>
      </header>

      <!-- Shopping Bag Drawer -->
      @if (cartOpen()) {
        <div class="fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/40 backdrop-blur-xs" (click)="cartOpen.set(false)">
          <div class="w-full max-w-sm bg-white h-full border-l border-[#1A1A1A] p-6 flex flex-col justify-between shadow-2xl" (click)="$event.stopPropagation()">
            <div>
              <div class="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/10">
                <h2 class="font-serif text-xl font-bold">Your Beauty Bag</h2>
                <button (click)="cartOpen.set(false)" class="w-8 h-8 rounded-full border border-[#1A1A1A] flex items-center justify-center text-xs font-bold cursor-pointer hover:bg-[#FADADD]">✕</button>
              </div>

              @if (cart().length === 0) {
                <div class="py-16 text-center">
                  <p class="text-sm text-[#1A1A1A]/60">Your bag is empty.</p>
                  <button (click)="cartOpen.set(false); activeTab.set('shop')"
                    class="mt-4 px-5 py-2 rounded-full bg-[#FADADD] border border-[#1A1A1A] text-xs font-bold cursor-pointer">
                    Browse Picks
                  </button>
                </div>
              } @else {
                <div class="mt-4 flex flex-col gap-3 max-h-[55vh] overflow-y-auto pr-1">
                  @for (item of cart(); track item.id) {
                    <div class="flex items-center justify-between p-3 rounded-2xl bg-[#FAF9F6] border border-[#1A1A1A]/15">
                      <div class="flex items-center gap-3">
                        <span class="w-8 h-8 rounded-full border border-[#1A1A1A]" [style.background-color]="item.shade"></span>
                        <div>
                          <p class="text-xs font-bold leading-tight">{{ item.name }}</p>
                          <p class="text-[11px] text-[#1A1A1A]/60">{{ item.brand }} • \${{ item.price }}</p>
                        </div>
                      </div>
                      <button (click)="removeFromCart(item.id)" class="text-xs text-[#E8A0A8] font-bold hover:text-[#1A1A1A] cursor-pointer px-2">Remove</button>
                    </div>
                  }
                </div>
              }
            </div>

            <div class="pt-4 border-t border-[#1A1A1A]/10">
              <div class="flex justify-between text-xs mb-1.5 text-[#6B7B6E] font-medium">
                <span>Mini-Game Discount ({{ discountPercent() }}% off)</span>
                <span>-\${{ discountAmount().toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-base font-bold mb-4">
                <span>Total</span>
                <span>\${{ cartTotal().toFixed(2) }}</span>
              </div>
              <button (click)="checkout()"
                class="w-full py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-bold hover:bg-[#B2AC88] hover:text-[#1A1A1A] border border-[#1A1A1A] transition-colors cursor-pointer shadow-[3px_3px_0px_#FADADD]">
                Checkout Now
              </button>
              <p class="text-[10px] text-center text-[#1A1A1A]/50 mt-2">Supports affiliate links & direct store checkout.</p>
            </div>
          </div>
        </div>
      }

      <!-- Main Content Container -->
      <main class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        <!-- TAB 1: MAKEUP RECOMMENDATIONS & SHOP -->
        @if (activeTab() === 'shop') {
          <!-- Hero -->
          <section class="mb-10">
            <div class="relative rounded-3xl bg-white border border-[#1A1A1A] p-7 sm:p-10 shadow-[6px_6px_0px_#FADADD] overflow-hidden">
              <div class="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#B2AC88]/30 blur-2xl pointer-events-none"></div>
              <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div class="max-w-xl">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#B2AC88]/25 text-[#2F3E34] border border-[#B2AC88]/50 mb-3">
                    Curated For Profit & Beauty
                  </span>
                  <h1 class="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1A1A] leading-tight mb-3">
                    Glow <span class="italic font-normal text-[#6B7B6E]">Smarter</span>, Earn Rewards
                  </h1>
                  <p class="text-[#1A1A1A]/75 text-sm sm:text-base leading-relaxed mb-5">
                    Discover curated makeup picks, test shades in our Virtual Try-On, read verified reviews, and play our mini-game to unlock checkout discounts.
                  </p>
                  <div class="flex flex-wrap gap-3">
                    <button (click)="activeTab.set('tryon')"
                      class="px-5 py-2.5 rounded-full bg-[#FADADD] text-[#1A1A1A] text-xs font-bold border border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] hover:translate-y-0.5 transition-transform cursor-pointer">
                      Try Virtual Makeup
                    </button>
                    <button (click)="activeTab.set('game')"
                      class="px-5 py-2.5 rounded-full bg-[#B2AC88] text-[#1A1A1A] text-xs font-bold border border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] hover:translate-y-0.5 transition-transform cursor-pointer">
                      Play & Win 20% Off
                    </button>
                  </div>
                </div>

                <!-- Mini Monetization Promo Card -->
                <div class="bg-[#1A1A1A] text-white rounded-2xl p-5 border border-[#1A1A1A] shadow-[4px_4px_0px_#B2AC88] w-full lg:w-72 shrink-0">
                  <span class="text-[10px] uppercase tracking-widest text-[#FADADD] font-bold">Creator / Affiliate Perk</span>
                  <h3 class="font-serif text-lg font-bold mt-1">Earn Commission</h3>
                  <p class="text-xs text-white/70 mt-1 mb-3">Every product includes an affiliate code ready for your Instagram, TikTok, or blog bio.</p>
                  <button (click)="copyText('PETAL15', 'Affiliate code PETAL15 copied!')"
                    class="w-full py-2 rounded-full bg-white text-[#1A1A1A] text-xs font-bold hover:bg-[#FADADD] transition-colors cursor-pointer">
                    Copy Code: PETAL15
                  </button>
                </div>
              </div>
            </div>
          </section>

          <!-- Best Pick Makeup Showcase -->
          <section class="mb-10">
            <div class="flex items-center justify-between mb-4">
              <h2 class="font-serif text-2xl font-bold flex items-center gap-2">
                <span class="text-[#E8A0A8]">✦</span>
                Best Picks from Paris
              </h2>
              <span class="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#B2AC88]/25 text-[#2F3E34] border border-[#B2AC88]/50">
                Parisian Icons
              </span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              @for (pick of bestPicks(); track pick.id) {
                <div class="bg-white rounded-2xl border border-[#1A1A1A] p-4 shadow-[4px_4px_0px_#B2AC88] flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
                  <div class="w-16 h-16 rounded-2xl border border-[#1A1A1A] shrink-0 flex items-center justify-center relative" [style.background-color]="pick.shade + '33'">
                    <div class="w-9 h-9 rounded-full border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A]" [style.background-color]="pick.shade"></div>
                    <span class="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-[#1A1A1A] text-white text-[9px] font-bold">
                      ★ {{ pick.rating }}
                    </span>
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="text-[10px] font-bold uppercase tracking-wider text-[#6B7B6E] truncate">{{ pick.brand }} • Paris</p>
                    <h3 class="font-serif text-sm font-bold text-[#1A1A1A] truncate">{{ pick.name }}</h3>
                    <p class="text-xs font-bold text-[#1A1A1A]/75 mb-2">\${{ pick.price }}</p>
                    <div class="flex gap-1.5">
                      <button (click)="addToCart(pick)"
                        class="px-3 py-1 rounded-full bg-[#1A1A1A] text-white text-[10px] font-bold hover:bg-[#B2AC88] hover:text-[#1A1A1A] transition-colors cursor-pointer">
                        + Bag
                      </button>
                      <button (click)="tryProductOn(pick)"
                        class="px-3 py-1 rounded-full bg-[#FADADD] text-[#1A1A1A] text-[10px] font-bold border border-[#1A1A1A] hover:bg-[#E8A0A8] transition-colors cursor-pointer">
                        Try On
                      </button>
                    </div>
                  </div>
                </div>
              }
            </div>
          </section>

          <!-- Filters -->
          <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 class="font-serif text-2xl font-bold flex items-center gap-2">
              <span class="w-3 h-3 rounded-full bg-[#FADADD] border border-[#1A1A1A]"></span>
              Makeup Recommendations
            </h2>
            <div class="flex flex-wrap gap-2">
              @for (cat of ['all', 'lips', 'cheeks', 'eyes', 'skin']; track cat) {
                <button (click)="selectedProductCategory.set(cat)"
                  [class]="'px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer ' +
                  (selectedProductCategory() === cat ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-white text-[#1A1A1A] border-[#1A1A1A]/20 hover:border-[#1A1A1A]')">
                  {{ cat }}
                </button>
              }
            </div>
          </div>

          <!-- Product Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (product of filteredProducts(); track product.id) {
              <div class="bg-white rounded-2xl border border-[#1A1A1A] overflow-hidden shadow-[4px_4px_0px_#1A1A1A] hover:shadow-[6px_6px_0px_#FADADD] transition-all flex flex-col justify-between">
                <div>
                  <!-- Swatch Header -->
                  <div class="h-32 w-full relative border-b border-[#1A1A1A] flex items-center justify-center" [style.background-color]="product.shade + '33'">
                    <div class="w-16 h-16 rounded-full border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A]" [style.background-color]="product.shade"></div>
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white border border-[#1A1A1A] text-[10px] font-bold uppercase">
                      {{ product.tag }}
                    </span>
                    <span class="absolute top-3 right-3 px-2 py-1 rounded-full bg-[#1A1A1A] text-white text-[10px] font-bold">
                      ★ {{ product.rating }}
                    </span>
                  </div>

                  <!-- Product Info -->
                  <div class="p-5">
                    <div class="flex justify-between items-start gap-2">
                      <div>
                        <p class="text-[11px] font-semibold uppercase tracking-wider text-[#6B7B6E]">{{ product.brand }}</p>
                        <h3 class="font-serif text-lg font-bold text-[#1A1A1A] leading-snug">{{ product.name }}</h3>
                      </div>
                      <span class="text-base font-bold text-[#1A1A1A]">\${{ product.price }}</span>
                    </div>
                    <p class="text-xs text-[#1A1A1A]/70 mt-2 leading-relaxed">{{ product.description }}</p>
                    <p class="text-[11px] mt-3 font-medium text-[#1A1A1A]/80">Best for: <span class="underline decoration-[#B2AC88] decoration-2">{{ product.skinTone }}</span></p>
                  </div>
                </div>

                <!-- Actions -->
                <div class="p-4 pt-0 flex gap-2">
                  <button (click)="addToCart(product)"
                    class="flex-1 py-2.5 rounded-full bg-[#1A1A1A] text-white text-xs font-bold hover:bg-[#B2AC88] hover:text-[#1A1A1A] border border-[#1A1A1A] transition-colors cursor-pointer">
                    Add to Bag
                  </button>
                  <button (click)="tryProductOn(product)"
                    class="px-4 py-2.5 rounded-full bg-[#FADADD] text-[#1A1A1A] text-xs font-bold border border-[#1A1A1A] hover:bg-[#E8A0A8] transition-colors cursor-pointer">
                    Try On
                  </button>
                </div>
              </div>
            }
          </div>
        }

        <!-- TAB 2: VIRTUAL MAKEUP TRY-ON STUDIO -->
        @if (activeTab() === 'tryon') {
          <div class="mb-6">
            <h1 class="font-serif text-3xl font-bold mb-1">Virtual Try-On Studio</h1>
            <p class="text-sm text-[#1A1A1A]/70">Mix and match shades on our interactive canvas avatar before you buy.</p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <!-- Interactive Face Canvas -->
            <div class="lg:col-span-6 bg-white rounded-3xl border border-[#1A1A1A] p-8 shadow-[6px_6px_0px_#B2AC88] flex flex-col items-center justify-center relative">
              <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#1A1A1A]/20 text-[11px] font-semibold">Live Preview</span>
              <button (click)="resetMakeup()"
                class="absolute top-4 right-4 px-3 py-1 rounded-full bg-white border border-[#1A1A1A] text-[11px] font-bold hover:bg-[#FADADD] cursor-pointer">
                Reset Face
              </button>

              <!-- Stylized Illustrated Face SVG -->
              <svg class="w-72 h-80 sm:w-80 sm:h-96 drop-shadow-sm" viewBox="0 0 240 280" fill="none">
                <!-- Hair Back -->
                <path d="M40 120C40 40 200 40 200 120V230C200 250 180 265 120 265C60 265 40 250 40 230V120Z" fill="#2A2625" stroke="#1A1A1A" stroke-width="2.5"/>
                <!-- Neck -->
                <rect x="98" y="210" width="44" height="50" rx="12" [attr.fill]="tryOnSkin()" stroke="#1A1A1A" stroke-width="2"/>
                <!-- Face Base -->
                <path d="M62 115C62 65 178 65 178 115V145C178 195 148 228 120 228C92 228 62 195 62 145V115Z" [attr.fill]="tryOnSkin()" stroke="#1A1A1A" stroke-width="2.5"/>
                <!-- Hair Bangs -->
                <path d="M60 118C65 78 100 62 120 62C140 62 175 78 180 118C165 92 142 84 120 84C98 84 75 92 60 118Z" fill="#2A2625" stroke="#1A1A1A" stroke-width="2"/>

                <!-- Blush Left & Right -->
                <ellipse cx="82" cy="158" rx="18" ry="11" [attr.fill]="tryOnBlush()" [attr.opacity]="tryOnBlush() === 'transparent' ? 0 : 0.55" style="filter: blur(4px);" />
                <ellipse cx="158" cy="158" rx="18" ry="11" [attr.fill]="tryOnBlush()" [attr.opacity]="tryOnBlush() === 'transparent' ? 0 : 0.55" style="filter: blur(4px);" />

                <!-- Eyeshadow Left & Right -->
                <ellipse cx="90" cy="127" rx="16" ry="8" [attr.fill]="tryOnEyeshadow()" [attr.opacity]="tryOnEyeshadow() === 'transparent' ? 0 : 0.65" style="filter: blur(2px);" />
                <ellipse cx="150" cy="127" rx="16" ry="8" [attr.fill]="tryOnEyeshadow()" [attr.opacity]="tryOnEyeshadow() === 'transparent' ? 0 : 0.65" style="filter: blur(2px);" />

                <!-- Eyebrows -->
                <path d="M74 114Q90 107 104 113" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>
                <path d="M136 113Q150 107 166 114" stroke="#1A1A1A" stroke-width="3" stroke-linecap="round"/>

                <!-- Eyes -->
                <ellipse cx="90" cy="132" rx="7" ry="8" fill="#1A1A1A"/>
                <circle cx="88" cy="129" r="2.2" fill="#FFFFFF"/>
                <ellipse cx="150" cy="132" rx="7" ry="8" fill="#1A1A1A"/>
                <circle cx="148" cy="129" r="2.2" fill="#FFFFFF"/>
                <!-- Lashes -->
                <path d="M79 128Q90 122 100 129" stroke="#1A1A1A" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M140 129Q150 122 161 128" stroke="#1A1A1A" stroke-width="2.5" stroke-linecap="round"/>

                <!-- Nose -->
                <path d="M119 144L116 160Q120 163 124 160" stroke="#1A1A1A" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.6"/>

                <!-- Lips -->
                <path d="M100 185Q112 178 120 182Q128 178 140 185Q128 200 120 200Q112 200 100 185Z"
                      [attr.fill]="tryOnLip()" stroke="#1A1A1A" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M102 185Q120 190 138 185" stroke="#1A1A1A" stroke-width="1.2" opacity="0.5"/>
                <!-- Lip Gloss Highlight -->
                @if (tryOnLip() !== '#E5A9A9') {
                  <ellipse cx="120" cy="193" rx="6" ry="2" fill="#FFFFFF" opacity="0.5"/>
                }
              </svg>

              <p class="text-xs font-medium text-[#1A1A1A]/60 mt-2">Click any shade on the right to apply instantly ✨</p>
            </div>

            <!-- Controls Panel -->
            <div class="lg:col-span-6 flex flex-col gap-5">
              <!-- Skin Tone -->
              <div class="bg-white rounded-2xl border border-[#1A1A1A] p-5 shadow-[4px_4px_0px_#FADADD]">
                <h3 class="font-serif text-lg font-bold mb-3">1. Choose Skin Tone</h3>
                <div class="flex flex-wrap gap-3">
                  @for (tone of skinTones; track tone.hex) {
                    <button (click)="tryOnSkin.set(tone.hex)"
                      class="w-10 h-10 rounded-full border-2 cursor-pointer transition-transform hover:scale-110"
                      [style.background-color]="tone.hex"
                      [class]="tryOnSkin() === tone.hex ? 'border-[#1A1A1A] ring-2 ring-[#FADADD] ring-offset-2' : 'border-[#1A1A1A]/30'"
                      [title]="tone.name">
                    </button>
                  }
                </div>
              </div>

              <!-- Lip Color -->
              <div class="bg-white rounded-2xl border border-[#1A1A1A] p-5 shadow-[4px_4px_0px_#1A1A1A]">
                <h3 class="font-serif text-lg font-bold mb-3">2. Lip Tint / Gloss</h3>
                <div class="flex flex-wrap gap-3">
                  @for (lip of lipShades; track lip.hex) {
                    <button (click)="tryOnLip.set(lip.hex)"
                      class="px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all"
                      [class]="tryOnLip() === lip.hex ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF9F6] text-[#1A1A1A] border-[#1A1A1A]/20'">
                      <span class="w-3.5 h-3.5 rounded-full border border-[#1A1A1A]/30" [style.background-color]="lip.hex"></span>
                      {{ lip.name }}
                    </button>
                  }
                </div>
              </div>

              <!-- Blush -->
              <div class="bg-white rounded-2xl border border-[#1A1A1A] p-5 shadow-[4px_4px_0px_#B2AC88]">
                <h3 class="font-serif text-lg font-bold mb-3">3. Cheek Blush</h3>
                <div class="flex flex-wrap gap-3">
                  @for (blush of blushShades; track blush.hex) {
                    <button (click)="tryOnBlush.set(blush.hex)"
                      class="px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all"
                      [class]="tryOnBlush() === blush.hex ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF9F6] text-[#1A1A1A] border-[#1A1A1A]/20'">
                      <span class="w-3.5 h-3.5 rounded-full border border-[#1A1A1A]/30" [style.background-color]="blush.hex"></span>
                      {{ blush.name }}
                    </button>
                  }
                </div>
              </div>

              <!-- Eyeshadow -->
              <div class="bg-white rounded-2xl border border-[#1A1A1A] p-5 shadow-[4px_4px_0px_#FADADD]">
                <h3 class="font-serif text-lg font-bold mb-3">4. Eyeshadow</h3>
                <div class="flex flex-wrap gap-3">
                  @for (eye of eyeshadowShades; track eye.hex) {
                    <button (click)="tryOnEyeshadow.set(eye.hex)"
                      class="px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all"
                      [class]="tryOnEyeshadow() === eye.hex ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-[#FAF9F6] text-[#1A1A1A] border-[#1A1A1A]/20'">
                      <span class="w-3.5 h-3.5 rounded-full border border-[#1A1A1A]/30" [style.background-color]="eye.hex"></span>
                      {{ eye.name }}
                    </button>
                  }
                </div>
              </div>
            </div>
          </div>
        }

        <!-- TAB 3: REVIEWS -->
        @if (activeTab() === 'reviews') {
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- Write a Review Form -->
            <div class="lg:col-span-5 bg-white rounded-3xl border border-[#1A1A1A] p-6 shadow-[5px_5px_0px_#FADADD] h-fit">
              <h2 class="font-serif text-2xl font-bold mb-1">Share Your Glow</h2>
              <p class="text-xs text-[#1A1A1A]/60 mb-5">Leave a review and earn <span class="font-bold text-[#6B7B6E]">+25 reward pts</span>!</p>

              <div class="flex flex-col gap-3">
                <input type="text" placeholder="Your Name" [value]="reviewAuthor()" (input)="reviewAuthor.set($any($event.target).value)"
                  class="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#1A1A1A]/25 text-sm focus:outline-none focus:border-[#1A1A1A]" />

                <select [value]="reviewProduct()" (change)="reviewProduct.set($any($event.target).value)"
                  class="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#1A1A1A]/25 text-sm focus:outline-none focus:border-[#1A1A1A]">
                  @for (p of products(); track p.id) {
                    <option [value]="p.name">{{ p.name }}</option>
                  }
                </select>

                <div class="flex items-center gap-2 py-1">
                  <span class="text-xs font-semibold">Rating:</span>
                  @for (star of [1,2,3,4,5]; track star) {
                    <button (click)="reviewRating.set(star)" class="text-xl cursor-pointer transition-transform hover:scale-125"
                      [class]="star <= reviewRating() ? 'text-[#E8A0A8]' : 'text-[#1A1A1A]/20'">★</button>
                  }
                </div>

                <textarea rows="3" placeholder="Tell us what you love about this shade..." [value]="reviewComment()" (input)="reviewComment.set($any($event.target).value)"
                  class="w-full px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-[#1A1A1A]/25 text-sm focus:outline-none focus:border-[#1A1A1A]"></textarea>

                <button (click)="submitReview()"
                  class="w-full py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-bold hover:bg-[#B2AC88] hover:text-[#1A1A1A] border border-[#1A1A1A] transition-colors cursor-pointer">
                  Post Review (+25 pts)
                </button>
              </div>
            </div>

            <!-- Reviews Feed -->
            <div class="lg:col-span-7 flex flex-col gap-4">
              <h2 class="font-serif text-2xl font-bold mb-1">Verified Community Reviews</h2>
              @for (rev of reviews(); track rev.id) {
                <div class="bg-white rounded-2xl border border-[#1A1A1A] p-5 shadow-[3px_3px_0px_#B2AC88]">
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2">
                      <span class="w-8 h-8 rounded-full bg-[#FADADD] border border-[#1A1A1A] flex items-center justify-center text-xs font-bold">
                        {{ rev.author.charAt(0).toUpperCase() }}
                      </span>
                      <div>
                        <p class="text-sm font-bold leading-none">{{ rev.author }}</p>
                        <p class="text-[11px] text-[#6B7B6E] font-medium mt-0.5">{{ rev.product }}</p>
                      </div>
                    </div>
                    <div class="text-right">
                      <div class="text-[#E8A0A8] text-sm tracking-tighter">
                        @for (s of [1,2,3,4,5]; track s) {
                          <span>{{ s <= rev.rating ? '★' : '☆' }}</span>
                        }
                      </div>
                      <span class="text-[10px] text-[#1A1A1A]/50">{{ rev.date }}</span>
                    </div>
                  </div>
                  <p class="text-sm text-[#1A1A1A]/80 leading-relaxed mt-2">"{{ rev.comment }}"</p>
                  @if (rev.verified) {
                    <span class="inline-block mt-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#B2AC88]/25 text-[#2F3E34]">
                      ✓ Verified Buyer
                    </span>
                  }
                </div>
              }
            </div>
          </div>
        }

        <!-- TAB 4: MINI GAME (BEAUTY MATCH) -->
        @if (activeTab() === 'game') {
          <div class="max-w-2xl mx-auto">
            <div class="bg-white rounded-3xl border border-[#1A1A1A] p-6 sm:p-8 shadow-[6px_6px_0px_#FADADD] text-center">
              <span class="inline-block px-3 py-1 rounded-full bg-[#B2AC88]/25 text-[#2F3E34] text-xs font-bold mb-2">
                Play To Earn Discounts
              </span>
              <h1 class="font-serif text-3xl font-bold mb-1">Beauty Match</h1>
              <p class="text-sm text-[#1A1A1A]/70 mb-6">
                Match all pairs to win <span class="font-bold text-[#1A1A1A]">+100 pts (up to 20% off your bag)</span>!
              </p>

              <!-- Game Stats -->
              <div class="flex items-center justify-center gap-4 mb-6">
                <div class="px-4 py-2 rounded-full bg-[#FAF9F6] border border-[#1A1A1A]/20 text-xs font-bold">
                  Moves: {{ gameMoves() }}
                </div>
                <div class="px-4 py-2 rounded-full bg-[#FADADD]/40 border border-[#1A1A1A]/20 text-xs font-bold">
                  My Points: {{ coins() }}
                </div>
                <button (click)="initGame()"
                  class="px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-xs font-bold hover:bg-[#B2AC88] hover:text-[#1A1A1A] cursor-pointer transition-colors">
                  Restart
                </button>
              </div>

              <!-- 4x3 Card Grid -->
              <div class="grid grid-cols-4 gap-3 sm:gap-4 max-w-md mx-auto">
                @for (card of gameCards(); track card.id) {
                  <button (click)="flipCard(card.id)"
                    class="aspect-square rounded-2xl border-2 border-[#1A1A1A] flex flex-col items-center justify-center text-2xl sm:text-3xl cursor-pointer transition-all duration-200 shadow-[2px_2px_0px_#1A1A1A]"
                    [style.background-color]="(card.flipped || card.matched) ? card.bg : '#1A1A1A'">
                    @if (card.flipped || card.matched) {
                      <span>{{ card.icon }}</span>
                      <span class="text-[9px] font-bold text-[#1A1A1A] mt-0.5 hidden sm:block">{{ card.label }}</span>
                    } @else {
                      <span class="text-[#FADADD] text-lg font-serif">✦</span>
                    }
                  </button>
                }
              </div>

              @if (gameWon()) {
                <div class="mt-6 p-4 rounded-2xl bg-[#B2AC88]/30 border border-[#1A1A1A] text-sm font-bold animate-fade-in-up">
                  🎉 You matched them all in {{ gameMoves() }} moves! +100 pts added to your bag discount!
                </div>
              }
            </div>
          </div>
        }

        <!-- TAB 5: BRAND KIT (Original Pink, White, Black, Sage Assets) -->
        @if (activeTab() === 'assets') {
          <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 class="font-serif text-3xl font-bold">Brand Asset Kit</h1>
              <p class="text-sm text-[#1A1A1A]/70">Click any swatch to copy its HEX code for your store branding.</p>
            </div>
            <button (click)="copyAllCssVariables()"
              class="px-4 py-2 rounded-full bg-[#1A1A1A] text-white text-xs font-bold hover:bg-[#B2AC88] hover:text-[#1A1A1A] border border-[#1A1A1A] transition-all cursor-pointer">
              Copy All CSS Vars
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            @for (color of colors(); track color.hex) {
              <div (click)="copyText(color.hex, color.name + ' (' + color.hex + ') copied!')"
                class="group bg-white rounded-2xl border border-[#1A1A1A] overflow-hidden cursor-pointer transition-all hover:-translate-y-1 shadow-[3px_3px_0px_#1A1A1A]">
                <div class="h-28 w-full flex items-end p-3 border-b border-[#1A1A1A]" [style.background-color]="color.hex">
                  <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-white/90 text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity">
                    Copy {{ color.hex }}
                  </span>
                </div>
                <div class="p-4 flex items-center justify-between">
                  <div>
                    <h3 class="font-semibold text-sm">{{ color.name }}</h3>
                    <p class="text-xs text-[#1A1A1A]/60">{{ color.role }}</p>
                  </div>
                  <code class="text-xs font-mono bg-[#FAF9F6] px-2 py-0.5 rounded border border-[#1A1A1A]/10">{{ color.hex }}</code>
                </div>
              </div>
            }
          </div>
        }

      </main>
    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

    .font-serif {
      font-family: 'Playfair Display', Georgia, serif;
    }
    .font-sans {
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in-up {
      animation: fadeInUp 0.25s ease-out forwards;
    }
  `]
})
export class App {
  tabs: { id: 'shop' | 'tryon' | 'reviews' | 'game' | 'assets'; label: string }[] = [
    { id: 'shop', label: 'Picks & Shop' },
    { id: 'tryon', label: 'Try-On' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'game', label: 'Mini Game' },
    { id: 'assets', label: 'Brand Kit' }
  ];

  activeTab = signal<'shop' | 'tryon' | 'reviews' | 'game' | 'assets'>('shop');
  selectedProductCategory = signal<string>('all');
  toastMessage = signal<string | null>(null);
  cartOpen = signal<boolean>(false);
  coins = signal<number>(50);

  // Cart State
  cart = signal<Product[]>([]);
  cartCount = computed(() => this.cart().length);
  discountPercent = computed(() => Math.min(20, Math.floor(this.coins() / 50) * 5));
  subtotal = computed(() => this.cart().reduce((sum, p) => sum + p.price, 0));
  discountAmount = computed(() => this.subtotal() * (this.discountPercent() / 100));
  cartTotal = computed(() => Math.max(0, this.subtotal() - this.discountAmount()));

  // Products
  products = signal<Product[]>([
    {
      id: 1, name: 'Addict Lip Glow Oil (Rosewood)', brand: 'Dior Paris', price: 40, category: 'lips',
      shade: '#E8A0A8', rating: 5.0, reviewsCount: 342, tag: 'Paris #1 Pick',
      description: 'Iconic cherry-oil infused lip glow that awakens natural lip color with a mirror shine.',
      skinTone: 'Fair to Deep', affiliateCode: 'DIORPARIS'
    },
    {
      id: 2, name: 'Rosy Glow Awakening Blush', brand: 'Dior Paris', price: 42, category: 'cheeks',
      shade: '#FADADD', rating: 4.9, reviewsCount: 289, tag: 'Paris Icon',
      description: 'Color-reviver powder blush that adapts to skin moisture for a custom petal flush.',
      skinTone: 'Fair to Medium', affiliateCode: 'PETAL15'
    },
    {
      id: 3, name: 'Loveshine Wet Shine Lipstick', brand: 'YSL Beauty Paris', price: 45, category: 'lips',
      shade: '#D97B84', rating: 4.9, reviewsCount: 215, tag: 'Paris Viral',
      description: '24-hour hydration fig-infused lipstick delivering plush, buildable Parisian shine.',
      skinTone: 'All Undertones', affiliateCode: 'YSLGLOW'
    },
    {
      id: 4, name: 'Les Beiges Water-Fresh Tint', brand: 'Chanel Paris', price: 70, category: 'skin',
      shade: '#F5D5C1', rating: 4.8, reviewsCount: 164, tag: 'Luxury Pick',
      description: 'Micro-droplet pigments melt seamlessly onto skin for a bare-skin Parisian radiance.',
      skinTone: 'All Skin Types', affiliateCode: 'CHANEL10'
    },
    {
      id: 5, name: 'Soft Sage Color Corrector', brand: 'Lancôme Paris', price: 36, category: 'skin',
      shade: '#B2AC88', rating: 4.8, reviewsCount: 118, tag: 'Redness Calm',
      description: 'Lightweight botanical green primer that neutralizes redness for a velvet finish.',
      skinTone: 'Sensitive / Redness', affiliateCode: 'SAGE10'
    },
    {
      id: 6, name: 'Matcha Mist Eyeshadow Quad', brand: 'Givenchy Paris', price: 58, category: 'eyes',
      shade: '#6B7B6E', rating: 4.7, reviewsCount: 95, tag: 'Couture Eye',
      description: 'Soft matte sage and satin pearl couture quartet for effortless day-to-night eyes.',
      skinTone: 'All Undertones', affiliateCode: 'PARIS15'
    }
  ]);

  filteredProducts = computed(() => {
    const cat = this.selectedProductCategory();
    if (cat === 'all') return this.products();
    return this.products().filter(p => p.category === cat);
  });

  bestPicks = computed(() =>
    [...this.products()].sort((a, b) => b.rating - a.rating).slice(0, 3)
  );

  // Virtual Try-On State
  skinTones = [
    { name: 'Porcelain', hex: '#FDE8DC' },
    { name: 'Ivory', hex: '#F5D5C1' },
    { name: 'Sand', hex: '#E3BA9B' },
    { name: 'Caramel', hex: '#C68F68' },
    { name: 'Mocha', hex: '#8D5B3E' }
  ];
  lipShades = [
    { name: 'Natural', hex: '#E5A9A9' },
    { name: 'Blush Rose', hex: '#E8A0A8' },
    { name: 'Petal Pink', hex: '#F4BAC2' },
    { name: 'Berry Noir', hex: '#9B4D59' },
    { name: 'Peach', hex: '#E69B8A' }
  ];
  blushShades = [
    { name: 'None', hex: 'transparent' },
    { name: 'Ballet Pink', hex: '#FADADD' },
    { name: 'Dusty Rose', hex: '#E8A0A8' },
    { name: 'Soft Peach', hex: '#F2B5A7' }
  ];
  eyeshadowShades = [
    { name: 'None', hex: 'transparent' },
    { name: 'Soft Sage', hex: '#B2AC88' },
    { name: 'Eucalyptus', hex: '#6B7B6E' },
    { name: 'Rose Gold', hex: '#E8B4B8' },
    { name: 'Smoky Noir', hex: '#555555' }
  ];

  tryOnSkin = signal<string>('#F5D5C1');
  tryOnLip = signal<string>('#E8A0A8');
  tryOnBlush = signal<string>('#FADADD');
  tryOnEyeshadow = signal<string>('#B2AC88');

  // Reviews State
  reviews = signal<Review[]>([
    {
      id: 1, author: 'Maya K.', product: 'Velvet Blush Lip Oil', rating: 5, date: '2 days ago',
      comment: 'Obsessed! Not sticky at all and the dusty rose shade literally matches everything.', verified: true
    },
    {
      id: 2, author: 'Aulia R.', product: 'Soft Sage Color Corrector', rating: 5, date: '1 week ago',
      comment: 'Finally a green primer that actually blends smoothly under foundation without leaving a grey cast.', verified: true
    },
    {
      id: 3, author: 'Clara S.', product: 'Ballet Cloud Cream Blush', rating: 4, date: '2 weeks ago',
      comment: 'So cute and dreamy. I use it on my cheeks and nose bridge for the softest blush look.', verified: true
    }
  ]);
  reviewAuthor = signal<string>('');
  reviewProduct = signal<string>('Velvet Blush Lip Oil');
  reviewRating = signal<number>(5);
  reviewComment = signal<string>('');

  // Mini Game State
  gameCards = signal<MemoryCard[]>([]);
  flippedIds = signal<number[]>([]);
  gameMoves = signal<number>(0);
  gameWon = signal<boolean>(false);
  private lockBoard = false;

  // Brand Kit Colors
  colors = signal<ColorAsset[]>([
    { name: 'Blush Petal', hex: '#FADADD', tailwind: 'bg-[#FADADD]', role: 'Primary Pink', category: 'pink', textColor: '#1A1A1A' },
    { name: 'Dusty Rose', hex: '#E8A0A8', tailwind: 'bg-[#E8A0A8]', role: 'Accent Pink', category: 'pink', textColor: '#1A1A1A' },
    { name: 'Soft Sage', hex: '#B2AC88', tailwind: 'bg-[#B2AC88]', role: 'Primary Sage', category: 'sage', textColor: '#1A1A1A' },
    { name: 'Eucalyptus', hex: '#6B7B6E', tailwind: 'bg-[#6B7B6E]', role: 'Deep Sage', category: 'sage', textColor: '#FFFFFF' },
    { name: 'Pure Cream', hex: '#FAF9F6', tailwind: 'bg-[#FAF9F6]', role: 'Canvas White', category: 'neutral', textColor: '#1A1A1A' },
    { name: 'Crisp White', hex: '#FFFFFF', tailwind: 'bg-[#FFFFFF]', role: 'Card Surface', category: 'neutral', textColor: '#1A1A1A' },
    { name: 'Ink Black', hex: '#1A1A1A', tailwind: 'bg-[#1A1A1A]', role: 'Primary Text', category: 'neutral', textColor: '#FFFFFF' },
    { name: 'Charcoal Soft', hex: '#3D3D3D', tailwind: 'bg-[#3D3D3D]', role: 'Secondary Dark', category: 'neutral', textColor: '#FFFFFF' }
  ]);

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.initGame();
  }

  showToast(message: string) {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2600);
  }

  copyText(text: string, customMsg?: string) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    this.showToast(customMsg || `Copied: ${text}`);
  }

  copyAllCssVariables() {
    const cssVars = `:root {
  --color-blush: #FADADD;
  --color-rose: #E8A0A8;
  --color-sage: #B2AC88;
  --color-eucalyptus: #6B7B6E;
  --color-cream: #FAF9F6;
  --color-white: #FFFFFF;
  --color-black: #1A1A1A;
}`;
    this.copyText(cssVars, 'All CSS Variables copied to clipboard!');
  }

  // Cart Actions
  addToCart(product: Product) {
    this.cart.update(list => [...list, product]);
    this.showToast(`${product.name} added to bag!`);
  }

  removeFromCart(id: number) {
    this.cart.update(list => {
      const idx = list.findIndex(p => p.id === id);
      if (idx === -1) return list;
      const copy = [...list];
      copy.splice(idx, 1);
      return copy;
    });
  }

  checkout() {
    if (this.cart().length === 0) return;
    const total = this.cartTotal().toFixed(2);
    this.cart.set([]);
    this.cartOpen.set(false);
    this.showToast(`Order confirmed for $${total}! Thank you for shopping ✨`);
  }

  // Try-On Shortcut
  tryProductOn(product: Product) {
    if (product.category === 'lips') this.tryOnLip.set(product.shade);
    if (product.category === 'cheeks') this.tryOnBlush.set(product.shade);
    if (product.category === 'eyes') this.tryOnEyeshadow.set(product.shade);
    this.activeTab.set('tryon');
    this.showToast(`Trying on ${product.name}!`);
  }

  resetMakeup() {
    this.tryOnLip.set('#E5A9A9');
    this.tryOnBlush.set('transparent');
    this.tryOnEyeshadow.set('transparent');
  }

  // Review Submission
  submitReview() {
    const author = this.reviewAuthor().trim() || 'Anonymous';
    const comment = this.reviewComment().trim();
    if (!comment) {
      this.showToast('Please write a short comment first.');
      return;
    }
    const newRev: Review = {
      id: Date.now(),
      author,
      product: this.reviewProduct(),
      rating: this.reviewRating(),
      date: 'Just now',
      comment,
      verified: true
    };
    this.reviews.update(list => [newRev, ...list]);
    this.reviewAuthor.set('');
    this.reviewComment.set('');
    this.coins.update(c => c + 25);
    this.showToast('Review posted! You earned +25 pts 🎉');
  }

  // Mini Game Logic
  initGame() {
    const pairs = [
      { icon: '💄', label: 'Lipstick', bg: '#FADADD' },
      { icon: '🎀', label: 'Bow', bg: '#FAF9F6' },
      { icon: '🌿', label: 'Sage', bg: '#B2AC88' },
      { icon: '✨', label: 'Glow', bg: '#FFFFFF' },
      { icon: '🧴', label: 'Serum', bg: '#E8A0A8' },
      { icon: '🪞', label: 'Mirror', bg: '#D8D4C2' }
    ];
    const deck: MemoryCard[] = [...pairs, ...pairs]
      .sort(() => Math.random() - 0.5)
      .map((item, idx) => ({ id: idx, ...item, flipped: false, matched: false }));

    this.gameCards.set(deck);
    this.flippedIds.set([]);
    this.gameMoves.set(0);
    this.gameWon.set(false);
    this.lockBoard = false;
  }

  flipCard(id: number) {
    if (this.lockBoard) return;
    const cards = this.gameCards();
    const target = cards.find(c => c.id === id);
    if (!target || target.flipped || target.matched) return;

    const updated = cards.map(c => c.id === id ? { ...c, flipped: true } : c);
    this.gameCards.set(updated);

    const flipped = [...this.flippedIds(), id];
    this.flippedIds.set(flipped);

    if (flipped.length === 2) {
      this.gameMoves.update(m => m + 1);
      const first = updated.find(c => c.id === flipped[0])!;
      const second = updated.find(c => c.id === flipped[1])!;

      if (first.icon === second.icon) {
        const matched = updated.map(c =>
          c.id === first.id || c.id === second.id ? { ...c, matched: true } : c
        );
        this.gameCards.set(matched);
        this.flippedIds.set([]);

        if (matched.every(c => c.matched)) {
          this.gameWon.set(true);
          this.coins.update(c => c + 100);
          this.showToast('You won! +100 reward pts added!');
        }
      } else {
        this.lockBoard = true;
        setTimeout(() => {
          this.gameCards.update(curr =>
            curr.map(c => (c.id === first.id || c.id === second.id) ? { ...c, flipped: false } : c)
          );
          this.flippedIds.set([]);
          this.lockBoard = false;
        }, 700);
      }
    }
  }
}
