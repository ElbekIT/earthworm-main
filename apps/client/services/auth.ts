import { useLogto } from "@logto/vue";
import { useRuntimeConfig } from "nuxt/app";

// Temporarily disable Logto authentication/registration
const AUTH_DISABLED = true;

const GUEST_USER_INFO = {
  sub: "guest-user",
  name: "Guest",
  username: "Guest",
  picture: "",
};

let logto: ReturnType<typeof useLogto>;
let runtimeConfig: ReturnType<typeof useRuntimeConfig>;
export async function setupAuth() {
  if (AUTH_DISABLED) return;
  logto = useLogto();
  runtimeConfig = useRuntimeConfig();
}

export async function signIn(callback?: string) {
  if (AUTH_DISABLED) return;
  callback && setSignInCallback(callback);
  logto.signIn(runtimeConfig.public.signInRedirectURI);
}

export function signOut() {
  if (AUTH_DISABLED) return Promise.resolve();
  return logto.signOut(runtimeConfig.public.signOutRedirectURI);
}

export function isAuthenticated() {
  if (AUTH_DISABLED) return true;
  return logto.isAuthenticated.value;
}

export async function getToken() {
  if (AUTH_DISABLED) return "guest-token";
  const accessToken = await logto.getAccessToken(runtimeConfig.public.backendEndpoint);

  return accessToken;
}

export function fetchUserInfo() {
  if (AUTH_DISABLED) return Promise.resolve(GUEST_USER_INFO as any);
  return logto.fetchUserInfo();
}

export function getSignInCallback() {
  let callback = sessionStorage.getItem("callback");
  if (callback) {
    sessionStorage.removeItem("callback");
    return callback;
  } else {
    return "/";
  }
}

function setSignInCallback(callback: string) {
  sessionStorage.setItem("callback", callback);
}
