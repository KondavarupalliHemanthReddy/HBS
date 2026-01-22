import users from "../data/users.json";

// LOGIN
export const loginUser = (email, password) => {
  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
    return user;
  }
  return null;
};

// REGISTER
export const registerUser = (newUser) => {
  const existingUsers =
    JSON.parse(localStorage.getItem("users")) || users;

  const userExists = existingUsers.some(
    u => u.email === newUser.email
  );

  if (userExists) {
    return { error: "User already exists" };
  }

  const userWithId = {
    ...newUser,
    id: Date.now()
  };

  existingUsers.push(userWithId);
  localStorage.setItem("users", JSON.stringify(existingUsers));
  return userWithId;
};

// LOGOUT
export const logoutUser = () => {
  localStorage.removeItem("user");
};

// GET CURRENT USER
export const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};
