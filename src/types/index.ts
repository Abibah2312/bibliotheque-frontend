export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
  cover: string;
  available: boolean;
  year: number;
  description: string;
  rating: number;
}

export interface BorrowedBook {
  id: number;
  bookId: number;
  title: string;
  author: string;
  cover: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'active' | 'returned' | 'overdue';
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
  memberSince: string;
  totalBorrowed: number;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export interface StatCard {
  label: string;
  value: string | number;
  change: string;
  positive: boolean;
  icon: string;
}
