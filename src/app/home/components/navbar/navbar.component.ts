import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <header
        class="sticky top-0 z-50 glass-nav h-15 sm:h-16 md:h-17 lg:h-18 xl:h-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 flex items-center justify-between">
        <div class="flex items-center gap-3">
            <div
                class="w-8 aspect-square xl:w-12 lg:w-11 md:w-10 sm:w-9 p-1 bg-midnight rounded-xl flex items-center justify-center">
                <span class="material-symbols-outlined text-champagne">celebration</span>
            </div>
            <h2 class="text-midnight text-lg md:text-xl lg:text-2xl font-extrabold tracking-tight">EventEase</h2>
        </div>
        <nav class="hidden lg:flex items-center gap-10">
            <a class="text-[15px] font-medium text-midnight/70 hover:text-champagne transition-colors"
                routerLink="/">Palaces</a>
            <a class="text-[15px] font-medium text-midnight/70 hover:text-champagne transition-colors"
                routerLink="/">Artisans</a>
            <a class="text-[15px] font-medium text-midnight/70 hover:text-champagne transition-colors"
                routerLink="/">Lookbook</a>
            <a class="text-[15px] font-medium text-midnight/70 hover:text-champagne transition-colors"
                routerLink="/">Services</a>
        </nav>
        <div class="flex items-center gap-6">
            <button class="hidden lg:block text-[15px] font-bold text-midnight hover:text-champagne transition-colors"
                routerLink="/auth">Log In</button>
            <button
                class="hidden lg:block bg-midnight text-white px-7 py-3 rounded-full text-[15px] font-bold hover:bg-champagne transition-all shadow-lg active:scale-95"
                routerLink="/info">
                Start Planning
            </button>
            <button class="lg:hidden text-midnight transition-transform duration-300" (click)="toggleMenu.emit()"
                [class.rotate-90]="isMobileMenuOpen && !isClosing">
                <span class="material-symbols-outlined text-3xl">
                    {{ (isMobileMenuOpen && !isClosing) ? 'close' : 'menu' }}
                </span>
            </button>
        </div>
        <!-- Mobile Menu Overlay -->
        @if (isMobileMenuOpen) {
        <div class="absolute top-full left-0 w-full z-40 bg-surface/98 backdrop-blur-xl border-b border-white/10 shadow-premium flex flex-col items-center py-16"
            [class.animate-curtain-drop]="!isClosing" [class.animate-curtain-lift]="isClosing">
            <nav class="flex flex-col gap-6 text-xl font-bold text-midnight items-center text-center">
                <a routerLink="/" (click)="toggleMenu.emit()"
                    class="hover:text-champagne transition-colors animate-slide-up delay-100">Palaces</a>
                <a routerLink="/" (click)="toggleMenu.emit()"
                    class="hover:text-champagne transition-colors animate-slide-up delay-100">Artisans</a>
                <a routerLink="/" (click)="toggleMenu.emit()"
                    class="hover:text-champagne transition-colors animate-slide-up delay-100">Lookbook</a>
                <a routerLink="/" (click)="toggleMenu.emit()"
                    class="hover:text-champagne transition-colors animate-slide-up delay-100">Services</a>
                <hr class="border-gray-100 my-2 w-12 animate-slide-up delay-100">
                <a routerLink="/auth" (click)="toggleMenu.emit()"
                    class="hover:text-champagne transition-colors animate-slide-up delay-100">Log
                    In</a>
                <a routerLink="/info" class="text-search-orange animate-slide-up delay-100" (click)="toggleMenu.emit()">Start Planning</a>
            </nav>
        </div>
        }
    </header>
  `
})
export class NavbarComponent {
  @Input() isMobileMenuOpen = false;
  @Input() isClosing = false;
  @Output() toggleMenu = new EventEmitter<void>();
}
