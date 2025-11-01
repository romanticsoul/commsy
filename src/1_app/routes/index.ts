export const PUBLIC_ROUTES = {
  MAIN: "/",
  SIGNIN: "/login",
  SIGNUP: "/sign-up",
} as const;

export const PRIVATE_ROUTES = {
  DASHBOARD: "/dash",
  COMMENTS: "/dash/coms",
  DOCUMENTATION: "/dash/docs",
  SETTINGS: "/dash/seti",
};
