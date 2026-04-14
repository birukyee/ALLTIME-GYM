// import { useState } from "react";
// import { Dumbbell, Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { motion } from "framer-motion";
// import { supabase } from '../lib/supabase';
// import { Link } from "react-router-dom";
// // const Login = () => {
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [isSignUp, setIsSignUp] = useState(false);
// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//  const [showPassword, setShowPassword] = useState(false);
//  const [isSignUp, setIsSignUp] = useState(false);
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const { error } = await supabase.auth.signInWithPassword({ 
//       email: email, 
//       password: password 
//     });
    
//     if (error) {
//       alert("Login failed: " + error.message);
//     }
//     setLoading(false);
//   };
//   return (
//     <div className="min-h-screen bg-background flex">
//       {/* Left Panel - Branding */}
//       <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
//         <div className="absolute inset-0 bg-grid opacity-30" />
//         <div className="absolute inset-0 bg-radial-lime" />
//         <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="relative z-10 text-center px-12"
//         >
//           <div className="flex items-center justify-center gap-3 mb-8">
//             <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20">
//               <Dumbbell className="h-12 w-12 text-primary" />
//             </div>
//           </div>
//           <h1 className="font-display text-6xl xl:text-7xl tracking-wider text-foreground mb-2">
//             ALL<span className="text-gradient-lime">TIME</span>
//           </h1>
//           <p className="font-display text-3xl xl:text-4xl tracking-widest text-gradient-gold mb-6">
//             FITNESS CENTER
//           </p>
//           <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
//             Transform your body. Elevate your mind. Push beyond your limits every single day.
//           </p>

//           {/* Decorative stats */}
//           <div className="mt-12 grid grid-cols-3 gap-6">
//             {[
//               { value: "500+", label: "Members" },
//               { value: "50+", label: "Classes" },
//               { value: "24/7", label: "Access" },
//             ].map((stat, i) => (
//               <motion.div
//                 key={stat.label}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.4 + i * 0.15 }}
//                 className="p-4 rounded-xl bg-surface/60 border border-border/50 backdrop-blur-sm"
//               >
//                 <div className="font-display text-2xl text-primary">{stat.value}</div>
//                 <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Glow orbs */}
//         <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
//         <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
//       </div>

//       {/* Right Panel - Form */}
//       <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
//         <motion.div
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6 }}
//           className="w-full max-w-md"
//         >
//           {/* Mobile logo */}
//           <div className="lg:hidden flex items-center gap-2 mb-10">
//             <Dumbbell className="h-8 w-8 text-primary" />
//             <span className="font-display text-2xl tracking-wider text-foreground">
//               ALL<span className="text-primary">TIME</span>
//             </span>
//           </div>

//           <h2 className="font-display text-4xl sm:text-5xl tracking-wider text-foreground mb-2">
//             {isSignUp ? "JOIN THE" : "WELCOME"}
//             <span className="text-gradient-lime block">
//               {isSignUp ? "MOVEMENT" : "BACK"}
//             </span>
//           </h2>
//           <p className="text-muted-foreground mb-8">
//             {isSignUp
//               ? "Create your account and start your fitness journey"
//               : "Sign in to manage your fitness journey"}
//           </p>

//           {/* <form onSubmit={handleLogin} className="space-y-5" onSubmit={(e) => e.preventDefault()}> */}
//            <form onSubmit={handleLogin} className="space-y-5" >
//             {isSignUp && (
//               <motion.div
//                 initial={{ opacity: 0, height: 0 }}
//                 animate={{ opacity: 1, height: "auto" }}
//                 exit={{ opacity: 0, height: 0 }}
//               >
//                 <label className="text-sm font-medium text-foreground mb-2 block">
//                   Full Name
//                 </label>
//                 <div className="relative">
//                   <Input
//                    type="email" 
//                     required
//                     placeholder="birukbirhanu@gmail.com"
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="h-12 bg-surface border-border/60 pl-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
//                   />
//                 </div>
//               </motion.div>
//             )}

//             <div>
//               <label className="text-sm font-medium text-foreground mb-2 block">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   type="email" 
//                     required
//                     placeholder="birukbirhanu@gmail.com"
//                     onChange={(e) => setEmail(e.target.value)}
//                   className="h-12 bg-surface border-border/60 pl-11 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
//                 />
//               </div>
//             </div>

//             <div>
//               {/* <div className="flex items-center justify-between mb-2">
//                 <label className="text-sm font-medium text-foreground">Password</label>
//                 {!isSignUp && (
//                   <a href="#" className="text-xs text-primary hover:text-primary/80 transition-colors">
//                     Forgot password?
//                   </a>
//                 )}
//               </div> */}
//               <div className="relative">
//                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input
//                   type={showPassword ? "text" : "password"}
//                   required
//                    onChange={(e) => setPassword(e.target.value)}
                
//                   placeholder="••••••••"
//                   className="h-12 bg-surface border-border/60 pl-11 pr-11 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
//                 >
//                   {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                 </button>
//               </div>
//             </div>

//             <Button
//               type="submit"
//               disabled={loading} 
            
//               className="w-full h-12 text-base font-semibold glow-lime group"
//               size="lg"
//             >
                
//               {/* {isSignUp ? "Create Account" : "Sign In"} */}
//               {loading ? 'Verifying...' : 'Sign In'}
//               <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//               <Link to="/Index"></Link>
//             </Button>
//           </form>

//           {/* Divider */}
//           <div className="flex items-center gap-4 my-8">
//             <div className="flex-1 h-px bg-border" />
//             <span className="text-xs text-muted-foreground uppercase tracking-widest"></span>
//             <div className="flex-1 h-px bg-border" />
//           </div>

//           {/* Social buttons */}
//           {/* <div className="grid grid-cols-2 gap-3">
//             <Button variant="outline" className="h-11 bg-surface border-border/60 hover:bg-surface-hover hover:border-primary/30">
//               <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
//                 <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
//                 <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//                 <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
//                 <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
//               </svg>
//               Google
//             </Button>
//             <Button variant="outline" className="h-11 bg-surface border-border/60 hover:bg-surface-hover hover:border-primary/30">
//               <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
//                 <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06-.01-.18-.04-.56-.04-.95 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.22.05.45.05.68zm4.565 17.01c-.42.98-1.33 2.2-2.41 2.2-.9 0-1.19-.58-2.38-.58-1.19 0-1.52.56-2.38.58-1.13.02-1.96-1.22-2.64-2.59-1.39-2.78-1.54-6.05-.68-7.78.61-1.24 1.72-2.02 2.74-2.02 1.02 0 1.66.58 2.5.58.81 0 1.31-.58 2.48-.58.95 0 1.94.52 2.55 1.42-2.24 1.23-1.88 4.43.52 5.28-.42 1.2-.62 1.74-1.1 2.79z" />
//               </svg>
//               Apple
//             </Button>
//           </div> */}

//           {/* Toggle */}
//           {/* <p className="text-center text-sm text-muted-foreground mt-8">
//             {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
//             <button
//               onClick={() => setIsSignUp(!isSignUp)}
//               className="text-primary font-medium hover:underline"
//             >
//               {isSignUp ? "Sign In" : "Sign Up"}
//             </button>
//           </p> */}
//         </motion.div>
//       </div>
//     </div>
//   );
// };


import { useState } from "react";
import { Dumbbell, Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { supabase } from '../lib/supabase';
import { Link, useNavigate } from "react-router-dom";

// const Login = () => {
//const [showPassword, setShowPassword] = useState(false);
//const [isSignUp, setIsSignUp] = useState(false);

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.auth.signInWithPassword({ 
      email: email, 
      password: password 
    });
    
    if (error) {
      alert("Login failed: " + error.message);
    } else {
      // This handles the actual redirection to your index page
      navigate("/apple");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-radial-lime" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-12"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20">
              <Dumbbell className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="font-display text-6xl xl:text-7xl tracking-wider text-foreground mb-2">
            ALL<span className="text-gradient-lime">TIME</span>
          </h1>
          <p className="font-display text-3xl xl:text-4xl tracking-widest text-gradient-gold mb-6">
            FITNESS CENTER
          </p>
          <p className="text-muted-foreground text-lg max-w-md mx-auto leading-relaxed">
            Transform your body. Elevate your mind. Push beyond your limits every single day.
          </p>

          {/* Decorative stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { value: "500+", label: "Members" },
              { value: "50+", label: "Classes" },
              { value: "24/7", label: "Access" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.15 }}
                className="p-4 rounded-xl bg-surface/60 border border-border/50 backdrop-blur-sm"
              >
                <div className="font-display text-2xl text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Glow orbs */}
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <Dumbbell className="h-8 w-8 text-primary" />
            <span className="font-display text-2xl tracking-wider text-foreground">
              ALL<span className="text-primary">TIME</span>
            </span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl tracking-wider text-foreground mb-2">
            {isSignUp ? "JOIN THE" : "WELCOME"}
            <span className="text-gradient-lime block">
              {isSignUp ? "MOVEMENT" : "BACK"}
            </span>
          </h2>
          <p className="text-muted-foreground mb-8">
            {isSignUp
              ? "Create your account and start your fitness journey"
              : "Sign in to manage your fitness journey"}
          </p>

          {/* <form onSubmit={handleLogin} className="space-y-5" onSubmit={(e) => e.preventDefault()}> */}
          <form onSubmit={handleLogin} className="space-y-5" >
            {isSignUp && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Full Name
                </label>
                <div className="relative">
                  <Input
                   type="text" 
                    required
                    placeholder="Biruk Birhanu"
                    className="h-12 bg-surface border-border/60 pl-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
                  />
                </div>
              </motion.div>
            )}

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email" 
                    required
                    value={email}
                    placeholder="birukbirhanu@gmail.com"
                    onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-surface border-border/60 pl-11 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
                />
              </div>
            </div>

            <div>
              {/* <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Password</label>
                {!isSignUp && (
                  <a href="#" className="text-xs text-primary hover:text-primary/80 transition-colors">
                    Forgot password?
                  </a>
                )}
              </div> */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                   onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-12 bg-surface border-border/60 pl-11 pr-11 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading} 
              className="w-full h-12 text-base font-semibold glow-lime group"
              size="lg"
            >
              {loading ? 'Verifying...' : 'Sign In'}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              <Link to="/Index"></Link>
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground uppercase tracking-widest"></span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Social buttons */}
          {/* <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-11 bg-surface border-border/60 hover:bg-surface-hover hover:border-primary/30">
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </Button>
            <Button variant="outline" className="h-11 bg-surface border-border/60 hover:bg-surface-hover hover:border-primary/30">
              <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06-.01-.18-.04-.56-.04-.95 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.22.05.45.05.68zm4.565 17.01c-.42.98-1.33 2.2-2.41 2.2-.9 0-1.19-.58-2.38-.58-1.19 0-1.52.56-2.38.58-1.13.02-1.96-1.22-2.64-2.59-1.39-2.78-1.54-6.05-.68-7.78.61-1.24 1.72-2.02 2.74-2.02 1.02 0 1.66.58 2.5.58.81 0 1.31-.58 2.48-.58.95 0 1.94.52 2.55 1.42-2.24 1.23-1.88 4.43.52 5.28-.42 1.2-.62 1.74-1.1 2.79z" />
              </svg>
              Apple
            </Button>
          </div> */}

          {/* Toggle */}
          {/* <p className="text-center text-sm text-muted-foreground mt-8">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary font-medium hover:underline"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p> */}
        </motion.div>
      </div>
    </div>
  );
}