// Email validation
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email) {
    return { valid: false, error: 'Email is required' };
  }
  
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address' };
  }
  
  return { valid: true };
};

// Password validation
export const validatePassword = (password) => {
  if (!password) {
    return { valid: false, error: 'Password is required' };
  }
  
  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters' };
  }
  
  return { valid: true };
};

// Name validation
export const validateName = (name) => {
  if (!name || !name.trim()) {
    return { valid: false, error: 'Name is required' };
  }
  
  if (name.trim().length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }
  
  return { valid: true };
};

// Ticket title validation
export const validateTicketTitle = (title) => {
  if (!title || !title.trim()) {
    return { valid: false, error: 'Title is required' };
  }
  
  if (title.trim().length < 3) {
    return { valid: false, error: 'Title must be at least 3 characters' };
  }
  
  if (title.length > 100) {
    return { valid: false, error: 'Title must be less than 100 characters' };
  }
  
  return { valid: true };
};

// Ticket status validation
export const validateTicketStatus = (status) => {
  const validStatuses = ['open', 'in_progress', 'closed'];
  
  if (!status) {
    return { valid: false, error: 'Status is required' };
  }
  
  if (!validStatuses.includes(status)) {
    return { valid: false, error: 'Status must be: open, in_progress, or closed' };
  }
  
  return { valid: true };
};

// Ticket description validation
export const validateTicketDescription = (description) => {
  if (!description) {
    return { valid: true };
  }
  
  if (description.length > 500) {
    return { valid: false, error: 'Description must be less than 500 characters' };
  }
  
  return { valid: true };
};

// Complete login form validation
export const validateLoginForm = (email, password) => {
  const errors = {};
  
  const emailCheck = validateEmail(email);
  if (!emailCheck.valid) errors.email = emailCheck.error;
  
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) errors.password = passwordCheck.error;
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

// Complete signup form validation
export const validateSignupForm = (name, email, password) => {
  const errors = {};
  
  const nameCheck = validateName(name);
  if (!nameCheck.valid) errors.name = nameCheck.error;
  
  const emailCheck = validateEmail(email);
  if (!emailCheck.valid) errors.email = emailCheck.error;
  
  const passwordCheck = validatePassword(password);
  if (!passwordCheck.valid) errors.password = passwordCheck.error;
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

// Complete ticket form validation
export const validateTicketForm = (title, status, description) => {
  const errors = {};
  
  const titleCheck = validateTicketTitle(title);
  if (!titleCheck.valid) errors.title = titleCheck.error;
  
  const statusCheck = validateTicketStatus(status);
  if (!statusCheck.valid) errors.status = statusCheck.error;
  
  const descCheck = validateTicketDescription(description);
  if (!descCheck.valid) errors.description = descCheck.error;
  
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};