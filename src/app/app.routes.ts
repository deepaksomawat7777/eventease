import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { AuthComponent } from './auth/auth.component';
import { InfoCollectionComponent } from './info-collection/info-collection.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'auth', component: AuthComponent },
    { path: 'info', component: InfoCollectionComponent },
    { path: 'dashboard', component: DashboardComponent },
];

