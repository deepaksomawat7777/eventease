import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-footer',
    standalone: true,
    imports: [RouterLink],
    template: `
    <footer class="bg-white border-t border-gray-100 py-24 px-8 md:px-20">
        <div class="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
            <div class="col-span-1 space-y-8">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-midnight rounded-xl flex items-center justify-center">
                        <span class="material-symbols-outlined text-champagne text-2xl">celebration</span>
                    </div>
                    <h2 class="text-midnight text-2xl font-extrabold tracking-tight">EventEase</h2>
                </div>
                <p class="text-gray-400 text-sm leading-relaxed">
                    India's premier planning house for those who value tradition, sophistication, and seamless execution
                    of high-end events.
                </p>
                <div class="flex gap-4">
                    <a class="size-11 rounded-full border border-gray-100 flex items-center justify-center text-midnight hover:bg-champagne hover:text-white transition-all"
                        routerLink="/">
                        <span class="material-symbols-outlined text-xl">share</span>
                    </a>
                    <a class="size-11 rounded-full border border-gray-100 flex items-center justify-center text-midnight hover:bg-champagne hover:text-white transition-all"
                        routerLink="/">
                        <span class="material-symbols-outlined text-xl">public</span>
                    </a>
                </div>
            </div>
            <div>
                <h4 class="text-midnight font-bold mb-8 uppercase tracking-widest text-xs">Occasions</h4>
                <ul class="space-y-4 text-sm font-medium text-gray-500">
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Heritage Weddings</a></li>
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Luxury Sangeet</a></li>
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Corporate Retreats</a></li>
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Private Celebrations</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-midnight font-bold mb-8 uppercase tracking-widest text-xs">Exclusives</h4>
                <ul class="space-y-4 text-sm font-medium text-gray-500">
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Our Philosophy</a></li>
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Partner with Us</a></li>
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Luxury Helpdesk</a></li>
                    <li><a class="hover:text-champagne transition-colors" routerLink="/">Direct Specialist</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-midnight font-bold mb-8 uppercase tracking-widest text-xs">The Journal</h4>
                <p class="text-gray-400 text-xs mb-8 leading-relaxed">Early access to luxury venue openings and seasonal
                    design trends across India.</p>
                <div class="relative">
                    <input
                        class="w-full bg-gray-50 border-gray-100 rounded-2xl h-14 px-5 text-sm focus:ring-1 focus:ring-champagne transition-all"
                        placeholder="Enter your email" type="email" />
                    <button
                        class="absolute right-2 top-2 size-10 bg-midnight rounded-xl text-champagne flex items-center justify-center hover:bg-champagne hover:text-white transition-all">
                        <span class="material-symbols-outlined">send</span>
                    </button>
                </div>
            </div>
        </div>
        <div
            class="container mx-auto mt-24 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <p class="text-gray-400 text-xs">© 2026 Deepak Somawat. All rights reserved.</p>
            <div class="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-gray-400">
                <a class="hover:text-midnight" routerLink="/">Privacy Policy</a>
                <a class="hover:text-midnight" routerLink="/">Terms of Service</a>
                <a class="hover:text-midnight" routerLink="/">GST Information</a>
            </div>
        </div>
    </footer>
  `
})
export class FooterComponent { }
