import { createContext, useState, useEffect, useContext } from "react";
import { TOKEN_KEY } from "../services/auth.service";
import api from "../services/api";
import { useNavigate } from "react-router"
import { toaster, Toaster } from "../components/ui/toaster";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate()

  useEffect(() => {
    async function handleVerify() {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token) {

        try {
            const res = await api.get("/auth/me")
            setUser(res.data.user)
            navigate("/dashboard")
        } catch (error) {
            console.log("Erro ao validar token")
            localStorage.removeItem(TOKEN_KEY);
        }

      }
      setLoading(false);
    }

    handleVerify()
  }, [navigate]);

  const login = async (username, password) => {
    let token;
    let loggedUser;

    await api
      .post("/auth/login", { username, password })
      .then((res) => {
        token = res.data.token;
        loggedUser = res.data.user;
      })
      .catch((err) => toaster.create({ title: "Error logging in", description: err.response.data.msg, type: "error" }));

    localStorage.setItem(TOKEN_KEY, token);
    setUser(loggedUser);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    navigate("/login")
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated: !!user, user, loading, login, logout }}
    >
      <Toaster />
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
