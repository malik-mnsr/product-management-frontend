import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  age: number;
}

export interface UserBehaviorProfile {
  userId: number;
  behaviorType: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) { }

  getAllUsers(): Observable<UserProfile[]> {
    return this.http.get<UserProfile[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.apiUrl}/${id}`);
  }

  createUser(user: Omit<UserProfile, 'id'> & { password: string }): Observable<UserProfile> {
    return this.http.post<UserProfile>(this.apiUrl, user);
  }

  updateUser(id: number, user: Partial<UserProfile> & { password?: string }): Observable<UserProfile> {
    return this.http.put<UserProfile>(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  generateUserProfiles(): Observable<any> {
    return this.http.post(`${this.apiUrl}/generate-profiles`, {});
  }

  getUserBehaviorProfiles(): Observable<UserBehaviorProfile[]> {
    return this.http.get<UserBehaviorProfile[]>(`${this.apiUrl}/profiles`);
  }
}
