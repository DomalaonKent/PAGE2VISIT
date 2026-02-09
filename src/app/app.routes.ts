import { Routes } from '@angular/router';
import { App } from './app';  // Import App instead of AppComponent

export const routes: Routes = [
  { path: '', component: App }  // Use App as component
];