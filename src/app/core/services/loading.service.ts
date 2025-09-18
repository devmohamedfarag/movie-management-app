
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private loadingCount = 0;

  /**
   * Observable to track loading state
   */
  public loading$: Observable<boolean> = this.loadingSubject.asObservable();

  /**
   * Set loading state
   */
  setLoading(loading: boolean): void {
    if (loading) {
      this.loadingCount++;
    } else {
      this.loadingCount = Math.max(0, this.loadingCount - 1);
    }

    this.loadingSubject.next(this.loadingCount > 0);
  }

  /**
   * Get current loading state
   */
  isLoading(): boolean {
    return this.loadingSubject.value;
  }

  /**
   * Start loading
   */
  startLoading(): void {
    this.setLoading(true);
  }

  /**
   * Stop loading
   */
  stopLoading(): void {
    this.setLoading(false);
  }

  /**
   * Stop all loading operations
   */
  stopAllLoading(): void {
    this.loadingCount = 0;
    this.loadingSubject.next(false);
  }

  /**
   * Execute function with loading state
   */
  withLoading<T>(operation: () => Observable<T>): Observable<T> {
    this.startLoading();
    
    return new Observable<T>(subscriber => {
      operation().subscribe({
        next: (value) => {
          subscriber.next(value);
        },
        error: (error) => {
          this.stopLoading();
          subscriber.error(error);
        },
        complete: () => {
          this.stopLoading();
          subscriber.complete();
        }
      });
    });
  }
}