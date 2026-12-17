export interface User {
  id: string;
  email: string;
  displayName: string;
}

export interface UpdateUserRequest {
  displayName: string;
}
