import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { User } from "@its/shared";
import { api, setAuthToken, setUnauthorizedHandler } from "../api";

const TOKEN_KEY = "its.token";

type AuthStatus = "loading" | "authenticated" | "anonymous";

type AuthContextValue = {
  user: User | null;
  status: AuthStatus;
  isAdmin: boolean;
  isTrainer: boolean;
  isLearner: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, name: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

type Props = { children: ReactNode };

export function AuthProvider({ children }: Props) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  // Apply a stored token and re-hydrate the user on first load.
  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (!stored) {
      setStatus("anonymous");
      return;
    }
    setAuthToken(stored);
    let active = true;
    api.auth
      .me()
      .then((me) => {
        if (!active) return;
        setUser(me);
        setStatus("authenticated");
      })
      .catch(() => {
        if (!active) return;
        localStorage.removeItem(TOKEN_KEY);
        setAuthToken(null);
        setStatus("anonymous");
      });
    return () => {
      active = false;
    };
  }, []);

  // Auto-logout if any request is rejected with 401.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      localStorage.removeItem(TOKEN_KEY);
      setAuthToken(null);
      setUser(null);
      setStatus("anonymous");
    });
    return () => setUnauthorizedHandler(null);
  }, []);

  function applySession(token: string, nextUser: User) {
    localStorage.setItem(TOKEN_KEY, token);
    setAuthToken(token);
    setUser(nextUser);
    setStatus("authenticated");
    queryClient.invalidateQueries();
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      isAdmin: user?.role === "ADMIN",
      isTrainer: user?.role === "TRAINER",
      isLearner: user?.role === "LEARNER",
      login: async (email, password) => {
        const res = await api.auth.login(email, password);
        applySession(res.token, res.user);
      },
      register: async (email, name, password) => {
        const res = await api.auth.register(email, name, password);
        applySession(res.token, res.user);
      },
      logout: () => {
        localStorage.removeItem(TOKEN_KEY);
        setAuthToken(null);
        setUser(null);
        setStatus("anonymous");
        queryClient.clear();
      },
    }),
    // applySession is stable enough; user/status drive the memo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
