import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../../firebase.config';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class AuthComponent {
  isLogin = true;
  fullName = '';
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router) {}

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
    this.successMessage = '';
  }

  async onSubmit() {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please provide both email and password.';
      return;
    }

    if (this.isLogin) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, this.email, this.password);
        this.router.navigate(['/dashboard']);
      } catch (error: any) {
        if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
          this.errorMessage = 'Account not found or incorrect password. Please create an account first.';
        } else {
          this.errorMessage = error.message;
        }
      }
    } else {
      if (!this.fullName) {
        this.errorMessage = 'Please provide your full name.';
        return;
      }
      
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, this.email, this.password);
        const user = userCredential.user;
        
        // Save user detail to Firestore
        await setDoc(doc(db, 'users', user.uid), {
          fullName: this.fullName,
          email: this.email,
          createdAt: new Date().toISOString()
        });

        this.isLogin = true;
        this.successMessage = 'Account created successfully! Please log in.';
        this.password = '';
      } catch (error: any) {
        if (error.code === 'auth/email-already-in-use') {
          this.errorMessage = 'Account already exists. Please log in.';
        } else {
          this.errorMessage = error.message;
        }
      }
    }
  }

  async loginWithGoogle() {
    this.errorMessage = '';
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Check if user exists in db, if not create
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, 'users', user.uid), {
          fullName: user.displayName || 'Google User',
          email: user.email,
          createdAt: new Date().toISOString()
        });
      }
      
      this.router.navigate(['/dashboard']);
    } catch (error: any) {
      this.errorMessage = error.message;
    }
  }
}
