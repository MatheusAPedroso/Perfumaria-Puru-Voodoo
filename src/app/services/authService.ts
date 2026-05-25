import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  nome: string;
  email: string;
  senha: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAdminAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAdminAuthenticated$: Observable<boolean> = this.isAdminAuthenticatedSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor() {
    const storedAdmin = localStorage.getItem('adminAuthenticated');
    if (storedAdmin === 'true') {
      this.isAdminAuthenticatedSubject.next(true);
    }

    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        this.currentUserSubject.next(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('currentUser');
      }
    }
  }

  loginAdmin(login: string, password: string): boolean {
    if (login === 'admin' && password === '123') {
      this.isAdminAuthenticatedSubject.next(true);
      this.currentUserSubject.next(null);
      localStorage.setItem('adminAuthenticated', 'true');
      localStorage.removeItem('currentUser');
      return true;
    }
    return false;
  }

  logoutAdmin(): void {
    this.isAdminAuthenticatedSubject.next(false);
    localStorage.removeItem('adminAuthenticated');
  }

  isAdminAuthenticated(): boolean {
    return this.isAdminAuthenticatedSubject.value;
  }

  registerUser(user: User): void {
    localStorage.setItem('registeredUser', JSON.stringify(user));
  }

  loginUser(email: string, password: string): boolean {
    const storedUser = localStorage.getItem('registeredUser');
    if (!storedUser) {
      return false;
    }

    const user: User = JSON.parse(storedUser);
    if (email === user.email && password === user.senha) {
      this.currentUserSubject.next(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }

    return false;
  }

  logoutUser(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }

  isUserAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }
}
