import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { User } from "@/types";
import { loginRequest, registerRequest, getMeRequest } from "@/lib/endpoints";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("fitmeal_token");
    if (!token) {
      setIsLoading(false);
      return;
    }
    getMeRequest()
      .then((data) => setUserState(data))
      .catch(() => {
        localStorage.removeItem("fitmeal_token");
      })
      .finally(() => setIsLoading(false));
  }, []);

  function persistSession(token: string, user: User) {
    localStorage.setItem("fitmeal_token", token);
    localStorage.setItem("fitmeal_user", JSON.stringify(user));
    setUserState(user);
  }

  async function login(email: string, password: string) {
    const { user, token } = await loginRequest({ email, password });
    persistSession(token, user);
  }

  async function register(name: string, email: string, password: string) {
    const { user, token } = await registerRequest({ name, email, password });
    persistSession(token, user);
  }

  function logout() {
    localStorage.removeItem("fitmeal_token");
    localStorage.removeItem("fitmeal_user");
    setUserState(null);
  }

  function setUser(user: User) {
    setUserState(user);
    localStorage.setItem("fitmeal_user", JSON.stringify(user));
  }

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, register, logout, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être utilisé dans un AuthProvider");
  return ctx;
}
