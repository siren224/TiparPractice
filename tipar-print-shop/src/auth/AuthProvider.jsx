import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "./AuthContext.js";
import * as auth from "./auth.js";

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, loading: true });

  useEffect(() => {
    let cancelled = false;
    auth.restoreSession().then((user) => {
      if (!cancelled) setState({ user, loading: false });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (login, password) => {
    const user = await auth.signIn(login, password);
    setState({ user, loading: false });
  }, []);

  const signUp = useCallback(async (data) => {
    const user = await auth.signUp(data);
    setState({ user, loading: false });
  }, []);

  const signOut = useCallback(() => {
    auth.signOut();
    setState({ user: null, loading: false });
  }, []);

  const value = useMemo(
    () => ({
      user: state.user,
      loading: state.loading,
      isAdmin: state.user?.role === "admin",
      signIn,
      signUp,
      signOut,
    }),
    [state, signIn, signUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
