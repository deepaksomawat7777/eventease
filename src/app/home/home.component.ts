import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NavbarComponent, HeroComponent, FooterComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  isMobileMenuOpen = false;
  isClosing = false;

  private closeTimeout: any;

  // Handles the mobile menu toggle with a slight delay for the closing animation
  // TODO: Move this to a dedicated UI service if we need it in other components
  toggleMobileMenu() {
    if (this.isClosing) {
      clearTimeout(this.closeTimeout);
      this.isClosing = false;
      return;
    }

    if (this.isMobileMenuOpen) {
      this.isClosing = true;
      this.closeTimeout = setTimeout(() => {
        this.isMobileMenuOpen = false;
        this.isClosing = false;
      }, 500); // Wait for animation to finish
    } else {
      this.isMobileMenuOpen = true;
    }
  }
}


