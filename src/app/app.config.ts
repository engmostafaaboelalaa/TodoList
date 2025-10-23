import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { routes } from './app.routes';

const firebaseConfig = {
  apiKey: "AIzaSyCcA7sMCmfYpxg0_mXRBwhW1RyQrqxeSWA",
  authDomain: "angular-todo-list-36d23.firebaseapp.com",
  projectId: "angular-todo-list-36d23",
  storageBucket: "angular-todo-list-36d23.firebasestorage.app",
  messagingSenderId: "67805056407",
  appId: "1:67805056407:web:24ff66f80fb32dd32b48d2"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore())
  ]
};
