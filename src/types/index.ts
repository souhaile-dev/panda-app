// Define your shared TypeScript types here

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
