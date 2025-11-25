// frontend/src/Landingpage/AuthPage.jsx
import React, { useState, useEffect, useRef } from "react"
import { Eye, EyeOff, Loader2, CheckCircle2, XCircle } from "lucide-react"
import { useNavigate } from "react-router-dom"
import logo from "../assets/Image/logo.png"

export default function AuthPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [validationErrors, setValidationErrors] = useState({})
  const canvasRef = useRef(null)

  // ✅ Background Animation (Particles)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.6,
      opacity: Math.random() * 0.5 + 0.2,
    }))


    const handleLogin = async (e) => {
      e.preventDefault();
    
      try {
        const response = await fetch("http://localhost:5050/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        });
    
        const data = await response.json();
    
        if (!response.ok) {
          alert(data.message || "Login failed");
          return;
        }
    
        // ✅ Save auth + role
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("userRole", data.role);
    
        // ✅ Redirect based on role
        navigate(`/${data.role}Dashboard`);
      } catch (err) {
        console.error("Login error:", err);
        alert("Server error during login");
      }
    };
    

    const animate = () => {
      ctx.fillStyle = "#0f172a"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.fillStyle = `rgba(6,182,212,${p.opacity})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.strokeStyle = `rgba(6,182,212,${0.1 * (1 - dist / 150)})`
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      requestAnimationFrame(animate)
    }
    animate()
    return () => window.removeEventListener("resize", resize)
  }, [])

  // ✅ Handle Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
  
    try {
      const response = await fetch("http://localhost:5050/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        setError(data.message || "Invalid credentials");
        setLoading(false);
        return;
      }
  
      // ✅ Save login info to localStorage
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userRole", data.role);
  
      // ✅ Define your dashboard routes based on role
      const routes = {
        Admin: "/AdminDashboard",
        Supplier: "/SuppliersDashboard",
        Transporter: "/TransporterDashboard",
        Manager: "/HotelManagerDashboard",
        Auditor: "/AuditorDashboard",
      };
  
      const dashboardPath = routes[data.role] || "/auth";
  
      // ✅ Navigate to dashboard
      navigate(dashboardPath);
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="relative min-h-screen bg-[#0f172a] overflow-hidden flex flex-col lg:flex-row">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 z-0 opacity-40"></canvas>

      {/* Left Branding Section */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center text-center z-10">
        <div className="max-w-md px-10">
          <div className="flex items-center justify-center mb-4">
            <img src={logo} alt="NexChain Logo" className="w-40 h-auto" />
          </div>
          <p className="text-gray-400 mb-8 text-lg">Empowering Transparent Supply Chains</p>
          <div className="text-gray-400 text-sm space-y-2">
            <p>✓ Real-time supply chain tracking</p>
            <p>✓ Blockchain-verified transparency</p>
            <p>✓ Role-based access control</p>
          </div>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 z-10">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-white shadow-lg">
          <h2 className="text-3xl font-bold mb-2">Sign In to NexChain</h2>
          <p className="text-gray-400 mb-8 text-sm">Access your role-based dashboard.</p>

          {/* Alert Messages */}
          {error && (
            <div className="flex items-center gap-2 p-3 mb-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded">
              <XCircle className="w-5 h-5" /> {error}
            </div>
          )}
          {success && (
            <div className="flex items-center gap-2 p-3 mb-4 bg-green-500/10 border border-green-500/30 text-green-400 text-sm rounded">
              <CheckCircle2 className="w-5 h-5" /> {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg bg-white/10 border focus:ring-2 focus:ring-cyan-500 outline-none ${
                  validationErrors.username ? "border-red-500" : "border-gray-600"
                }`}
                placeholder="Enter your username"
              />
              {validationErrors.username && (
                <p className="text-red-400 text-xs mt-1">{validationErrors.username}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-3 pr-12 rounded-lg bg-white/10 border focus:ring-2 focus:ring-cyan-500 outline-none ${
                    validationErrors.password ? "border-red-500" : "border-gray-600"
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {validationErrors.password && (
                <p className="text-red-400 text-xs mt-1">{validationErrors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between text-sm">
            <a href="#" className="text-cyan-400 hover:underline">
              Forgot Password?
            </a>
            <a href="#" className="text-cyan-400 hover:underline">
              Request Access
            </a>
          </div>

          <div className="mt-8 text-xs text-gray-400 border-t border-gray-700 pt-4 space-y-2">
            <p className="text-gray-500">Demo Credentials:</p>
            <p>
              <span className="text-cyan-400">Admin:</span> admin / password123
            </p>
            <p>
              <span className="text-cyan-400">Supplier:</span> supplier / password123
            </p>
            <p>
              <span className="text-cyan-400">Transporter:</span> transporter / password123
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
