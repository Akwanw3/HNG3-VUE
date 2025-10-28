const USERS_KEY = 'abitickets_users';
const SESSION_KEY = 'ticketapp_session';

// Initialize demo user
export const initializeDemoUser = () => {
  const users = getUsers();
  if (users.length === 0) {
    const demoUser = {
      id: 1,
      name: 'Demo User',
      email: 'demo@abitickets.com',
      password: 'demo123',
    };
    users.push(demoUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};

// Get all users
export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Register user
export const registerUser = (name, email, password) => {
  const users = getUsers();
  
  if (users.find(u => u.email === email)) {
    return { success: false, error: 'Email already registered' };
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const { password: _, ...userWithoutPassword } = newUser;
  return { success: true, user: userWithoutPassword };
};

// Login user
export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { success: false, error: 'Invalid email or password' };
  }

  const { password: _, ...userWithoutPassword } = user;
  return { success: true, user: userWithoutPassword };
};

// Get current session
export const getCurrentSession = () => {
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
};

// Clear session
export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};