class AnalyticsService {
  private isInitialized = false;

  initialize(): void {
    if (this.isInitialized) return;
    
    // Initialize analytics service
    this.isInitialized = true;
    console.log('Analytics service initialized');
  }

  trackPageView(page: string): void {
    if (!this.isInitialized) return;
    
    console.log('Page view tracked:', page);
  }

  trackEvent(event: string, properties?: Record<string, any>): void {
    if (!this.isInitialized) return;
    
    console.log('Event tracked:', event, properties);
  }
}

export const analyticsService = new AnalyticsService(); 