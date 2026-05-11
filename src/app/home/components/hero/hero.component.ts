import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="relative min-h-[90vh] flex items-center pt-20">
        <div class="absolute inset-0 z-0 overflow-hidden">
            <div class="absolute inset-0 hero-gradient z-10"></div>
            <img alt="Premium Indian Palace Wedding" class="w-full h-full object-cover scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOrQpQsYOSlikX8owLoO8lRkpiD0PaFfIVx7Yjt7Y1KeGEQZDrgDLVunw6ultabzGjqTdiKgijicrB50RpXMRItNUE1yK5FnDUDRoQnjWBBS9sfPfoiEzxq9xndma5FCezqC69620hkk8iGFQ1o9WHcP4l_K3wKIgdQq40ewVcaskGB65QXwT1zT8PPZlmkiFMjfF0bbDdeNIXSP-dhB2DOKCHJJHBnjnDFJxXw9kWZas9fuzRr4Qh3j8LAcfL1TBouP1gHyQQKWk" />
        </div>
        <div class="container mx-auto px-4 md:px-20 relative z-20">
            <div class="grid grid-cols-12 gap-8">
                <div class="col-span-12">
                    <span
                        class="inline-block px-4 py-1.5 bg-champagne/20 backdrop-blur-md border border-champagne/30 text-champagne-light text-xs font-bold uppercase tracking-[0.2em] rounded-full mb-8">
                        The Gold Standard of Indian Celebrations
                    </span>
                    <h1 class="text-white text-5xl md:text-8xl font-extrabold leading-[1.1] tracking-tighter mb-12">
                        Crafting Your <span class="text-champagne italic font-medium">Grand Narrative</span>
                    </h1>
                    <div
                        class="w-full max-w-6xl bg-white rounded-4xl md:rounded-full p-2 shadow-2xl flex flex-col md:flex-row items-center border border-white/10">
                        <div class="flex-1 w-full grid grid-cols-1 md:grid-cols-5 items-center">
                            <div
                                class="px-6 py-4 md:py-2 border-b md:border-b-0 md:border-r border-gray-100 last:border-0">
                                <label
                                    class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Event
                                    Type</label>
                                <div class="flex items-center justify-between">
                                    <select [(ngModel)]="searchData.eventType"
                                        class="w-full border-none p-0 text-[15px] font-bold focus:ring-0 text-midnight bg-transparent appearance-none cursor-pointer">
                                        <option>Wedding</option>
                                        <option>Reception</option>
                                        <option>Sangeet</option>
                                        <option>Corporate</option>
                                        <option>Party</option>
                                        <option>Other</option>
                                    </select>
                                    <span class="material-symbols-outlined text-gray-400 text-sm">expand_more</span>
                                </div>
                            </div>
                            <div
                                class="px-6 py-4 md:py-2 border-b md:border-b-0 md:border-r border-gray-100 last:border-0">
                                <label
                                    class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Date</label>
                                <div class="flex items-center">
                                    <input [(ngModel)]="searchData.date"
                                        class="w-full border-none p-0 text-[15px] font-bold focus:ring-0 text-midnight placeholder-midnight/40 bg-transparent cursor-pointer"
                                        placeholder="Select Date" type="date" />
                                </div>
                            </div>
                            <div
                                class="px-6 py-4 md:py-2 border-b md:border-b-0 md:border-r border-gray-100 last:border-0">
                                <label
                                    class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Location</label>
                                <div class="flex items-center">
                                    <input [(ngModel)]="searchData.location"
                                        class="w-full border-none p-0 text-[15px] font-bold focus:ring-0 text-midnight placeholder-midnight/40 bg-transparent cursor-pointer"
                                        placeholder="City or Venue" type="text" />
                                </div>
                            </div>
                            <div
                                class="px-6 py-4 md:py-2 border-b md:border-b-0 md:border-r border-gray-100 last:border-0">
                                <label
                                    class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Guests</label>
                                <div class="flex items-center justify-between">
                                    <select [(ngModel)]="searchData.guests"
                                        class="w-full border-none p-0 text-[15px] font-bold focus:ring-0 text-midnight bg-transparent appearance-none cursor-pointer">
                                        <option value="Under 50">Under 50</option>
                                        <option value="50-150">50-150</option>
                                        <option value="150-300">150-300</option>
                                        <option value="300-500">300-500</option>
                                        <option value="500+">500+</option>
                                    </select>
                                    <span class="material-symbols-outlined text-gray-400 text-sm">expand_more</span>
                                </div>
                            </div>
                            <div
                                class="px-6 py-4 md:py-2 border-b md:border-b-0 md:border-r border-gray-100 last:border-0">
                                <label
                                    class="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Budget
                                    Range</label>
                                <div class="flex items-center justify-between">
                                    <select [(ngModel)]="searchData.budget"
                                        class="w-full border-none p-0 text-[15px] font-bold focus:ring-0 text-midnight bg-transparent appearance-none cursor-pointer">
                                        <option value="5-15L">₹5L - ₹15L</option>
                                        <option value="15-30L">₹15L - ₹30L</option>
                                        <option value="30-50L">₹30L - ₹50L</option>
                                        <option value="50L+">₹50L+</option>
                                    </select>
                                    <span class="material-symbols-outlined text-gray-400 text-sm">expand_more</span>
                                </div>
                            </div>
                        </div>
                        <button (click)="onSearch()"
                            class="w-full md:w-auto px-10 py-4 bg-search-orange text-white rounded-full flex items-center justify-center gap-3 font-bold hover:brightness-110 transition-all shadow-lg active:scale-95">
                            <span class="material-symbols-outlined font-bold">search</span>
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
  `
})
export class HeroComponent {
  searchData = {
    eventType: 'Wedding',
    date: '',
    location: '',
    guests: '150-300',
    budget: '15-30L'
  };

  constructor(private router: Router) {}

  onSearch() {
    this.router.navigate(['/info'], { queryParams: this.searchData });
  }
}
