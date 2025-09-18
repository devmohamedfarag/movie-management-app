import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig, MatSnackBarRef, SimpleSnackBar } from '@angular/material/snack-bar';

export interface NotificationConfig {
  duration?: number;
  horizontalPosition?: 'start' | 'center' | 'end' | 'left' | 'right';
  verticalPosition?: 'top' | 'bottom';
  panelClass?: string | string[];
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private defaultConfig: MatSnackBarConfig = {
    duration: 4000,
    horizontalPosition: 'right',
    verticalPosition: 'top'
  };

  constructor(private snackBar: MatSnackBar) {}

  /**
   * Show a success notification
   */
  showSuccess(message: string, config?: NotificationConfig): MatSnackBarRef<SimpleSnackBar> {
    const snackBarConfig: MatSnackBarConfig = {
      ...this.defaultConfig,
      ...config,
      panelClass: ['notification-success', ...(config?.panelClass || [])]
    };

    return this.snackBar.open(message, 'Close', snackBarConfig);
  }

  /**
   * Show an error notification
   */
  showError(message: string, config?: NotificationConfig): MatSnackBarRef<SimpleSnackBar> {
    const snackBarConfig: MatSnackBarConfig = {
      ...this.defaultConfig,
      duration: 6000, // Longer duration for errors
      ...config,
      panelClass: ['notification-error', ...(config?.panelClass || [])]
    };

    return this.snackBar.open(message, 'Close', snackBarConfig);
  }

  /**
   * Show a warning notification
   */
  showWarning(message: string, config?: NotificationConfig): MatSnackBarRef<SimpleSnackBar> {
    const snackBarConfig: MatSnackBarConfig = {
      ...this.defaultConfig,
      duration: 5000,
      ...config,
      panelClass: ['notification-warning', ...(config?.panelClass || [])]
    };

    return this.snackBar.open(message, 'Close', snackBarConfig);
  }

  /**
   * Show an info notification
   */
  showInfo(message: string, config?: NotificationConfig): MatSnackBarRef<SimpleSnackBar> {
    const snackBarConfig: MatSnackBarConfig = {
      ...this.defaultConfig,
      ...config,
      panelClass: ['notification-info', ...(config?.panelClass || [])]
    };

    return this.snackBar.open(message, 'Close', snackBarConfig);
  }

  /**
   * Show a custom notification with action
   */
  showWithAction(
    message: string, 
    action: string, 
    config?: NotificationConfig
  ): MatSnackBarRef<SimpleSnackBar> {
    const snackBarConfig: MatSnackBarConfig = {
      ...this.defaultConfig,
      ...config
    };

    return this.snackBar.open(message, action, snackBarConfig);
  }

  /**
   * Dismiss all notifications
   */
  dismiss(): void {
    this.snackBar.dismiss();
  }

  /**
   * Show a loading notification (usually without auto-dismiss)
   */
  showLoading(message: string = 'Loading...'): MatSnackBarRef<SimpleSnackBar> {
    const config: MatSnackBarConfig = {
      ...this.defaultConfig,
      duration: 0, // No auto-dismiss
      panelClass: ['notification-loading']
    };

    return this.snackBar.open(message, '', config);
  }

  /**
   * Show notification for successful operations with undo option
   */
  showSuccessWithUndo(
    message: string,
    undoCallback: () => void,
    config?: NotificationConfig
  ): MatSnackBarRef<SimpleSnackBar> {
    const snackBarConfig: MatSnackBarConfig = {
      ...this.defaultConfig,
      duration: 8000, // Longer duration for undo
      ...config,
      panelClass: ['notification-success', ...(config?.panelClass || [])]
    };

    const snackBarRef = this.snackBar.open(message, 'Undo', snackBarConfig);

    snackBarRef.onAction().subscribe(() => {
      undoCallback();
    });

    return snackBarRef;
  }

  /**
   * Show persistent notification (no auto-dismiss)
   */
  showPersistent(
    message: string, 
    type: 'success' | 'error' | 'warning' | 'info' = 'info'
  ): MatSnackBarRef<SimpleSnackBar> {
    const config: MatSnackBarConfig = {
      ...this.defaultConfig,
      duration: 0,
      panelClass: [`notification-${type}`, 'notification-persistent']
    };

    return this.snackBar.open(message, 'Dismiss', config);
  }
}