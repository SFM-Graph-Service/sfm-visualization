// Common type definitions for the application

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

// Add your domain-specific types here
// Example:
// export interface Institution {
//   id: string;
//   name: string;
//   type: string;
//   metadata?: Record<string, any>;
// }

// export interface NetworkNode {
//   id: string;
//   label: string;
//   data?: Record<string, any>;
// }

// export interface NetworkEdge {
//   id: string;
//   source: string;
//   target: string;
//   weight?: number;
// }
