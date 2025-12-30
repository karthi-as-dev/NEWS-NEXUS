

import { User } from "../types";

// Simulating a Database using LocalStorage
const DB_USERS_KEY = 'nexus_db_users';
const DB_SESSION_KEY = 'nexus_db_session';

export const authService = {
  // --- Database Operations ---

  signup: async (name: string, email: string, password: string): Promise<User> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const usersStr = localStorage.getItem(DB_USERS_KEY);
    const users = usersStr ? JSON.parse(usersStr) : [];

    // Check if user exists
    if (users.find((u: any) => u.email === email)) {
      throw new Error("User already exists with this email.");
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      // password field is simulated in DB but not in User type for security in frontend
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      isPremium: false,
      plan: 'free'
    };
    
    // Store with password (mock)
    const dbUser = { ...newUser, password };

    users.push(dbUser);
    localStorage.setItem(DB_USERS_KEY, JSON.stringify(users));
    
    // Auto-login after signup
    localStorage.setItem(DB_SESSION_KEY, JSON.stringify(newUser));

    return newUser;
  },

  login: async (email: string, password: string): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    const usersStr = localStorage.getItem(DB_USERS_KEY);
    const users = usersStr ? JSON.parse(usersStr) : [];

    const user = users.find((u: any) => u.email === email && u.password === password);

    if (!user) {
      throw new Error("Invalid email or password.");
    }

    // Return sanitized user object
    const userSession: User = { 
        id: user.id, 
        name: user.name, 
        email: user.email, 
        avatar: user.avatar,
        isPremium: user.isPremium || false,
        plan: user.plan || 'free'
    };
    localStorage.setItem(DB_SESSION_KEY, JSON.stringify(userSession));

    return userSession;
  },

  updateUser: async (user: User): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const usersStr = localStorage.getItem(DB_USERS_KEY);
    let users = usersStr ? JSON.parse(usersStr) : [];
    
    const index = users.findIndex((u: any) => u.id === user.id);
    if (index !== -1) {
        // Preserve password which isn't in the User type
        const existingUser = users[index];
        users[index] = { ...existingUser, ...user };
        localStorage.setItem(DB_USERS_KEY, JSON.stringify(users));
        
        // Update session if it's the current user
        const sessionStr = localStorage.getItem(DB_SESSION_KEY);
        if (sessionStr) {
            const session = JSON.parse(sessionStr);
            if (session.id === user.id) {
                localStorage.setItem(DB_SESSION_KEY, JSON.stringify(user));
            }
        }
        return user;
    }
    throw new Error("User not found");
  },

  logout: () => {
    localStorage.removeItem(DB_SESSION_KEY);
  },

  getCurrentUser: (): User | null => {
    const sessionStr = localStorage.getItem(DB_SESSION_KEY);
    return sessionStr ? JSON.parse(sessionStr) : null;
  }
};