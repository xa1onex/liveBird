import React, { useState, useRef, useEffect } from "react";

export default function KiloClone() {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const signInButtonRef = useRef(null);

  const handleSignIn = (e) => {
    e.preventDefault();
    // Здесь можно добавить логику входа
    console.log("Sign in:", { email, password });
    alert("Sign in functionality would go here!");
    handleCloseSignIn();
  };

  const handleOpenSignIn = () => {
    if (signInButtonRef.current) {
      const rect = signInButtonRef.current.getBoundingClientRect();
      setButtonPosition({
        top: rect.top + rect.height / 2,
        left: rect.left + rect.width / 2,
        width: rect.width,
        height: rect.height
      });
    }
    setIsClosing(false);
    setIsSignInOpen(true);
  };

  const handleCloseSignIn = () => {
    // Обновляем позицию кнопки перед закрытием (на случай прокрутки)
    if (signInButtonRef.current) {
      const rect = signInButtonRef.current.getBoundingClientRect();
      setButtonPosition({
        top: rect.top + rect.height / 2,
        left: rect.left + rect.width / 2,
        width: rect.width,
        height: rect.height
      });
    }
    setIsClosing(true);
    setTimeout(() => {
      setIsSignInOpen(false);
      setIsClosing(false);
    }, 400); // Время анимации закрытия
  };

  return (
    <div className="min-h-screen bg-[#1A1A18] text-white antialiased">
      <header className="border-b border-[#2A2A2A]">
        <div className="mx-auto max-w-6xl px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#2A2A2A] rounded-none flex items-center justify-center text-white font-semibold">K</div>
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              <a href="#product" className="hover:underline">Product</a>
              <a href="#pricing" className="hover:underline">Pricing</a>
              <a href="#docs" className="hover:underline">Docs</a>
              <a href="#blog" className="hover:underline">Blog</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button 
              ref={signInButtonRef}
              onClick={handleOpenSignIn}
              className="text-sm bg-[#087AC9] px-3 py-1 rounded-none hover:bg-[#0769a8] transition-colors duration-200 border-2 border-[#555] hover:border-[#F8F676]"
            >
              Sign in
            </button>
            <a href="#cta" className="hidden sm:inline-block bg-[#087AC9] text-white px-4 py-2 rounded-none text-sm font-medium border-2 border-[#555] hover:border-[#F8F676] transition-colors duration-200">Start trial</a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm uppercase text-white font-semibold">Kilo — AI coding agent</p>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight text-[#F8F676]">Make your IDE an AI power-house</h1>
            <p className="mt-6 text-lg text-white">Run agents, orchestrate tasks, debug faster and use any models you want — all from the editor you already use.</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#install" className="inline-flex items-center gap-2 px-4 py-3 bg-[#087AC9] text-white rounded-none font-medium border-2 border-[#555] hover:border-[#F8F676] transition-colors duration-200">Install Kilo</a>
              <a href="#try" className="inline-flex items-center gap-2 px-4 py-3 border-2 border-[#555] hover:border-[#F8F676] rounded-none font-medium text-white transition-colors duration-200">Start trial</a>
            </div>
          </div>

          <div className="md:order-last">
            <div className="w-full h-64 md:h-80 bg-[#2A2A2A] rounded-none border overflow-hidden">
              <img 
                src="/images/image.png" 
                alt="Kilo product screenshot" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 text-xs text-white">Available for VS Code, JetBrains, CLI</div>
          </div>
        </section>

        <section id="product" className="mt-20">
          <h2 className="text-2xl font-bold text-white">Agent orchestration — choose the right mode</h2>
          <p className="mt-3 text-white">Orchestrator, Architect, Code, Debug — run agents in parallel and break big projects into smaller tasks.</p>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {title: 'Orchestrator', desc: 'Break projects into tasks and coordinate agents.'},
              {title: 'Debug', desc: 'Run tests, detect errors and attempt automatic fixes.'},
              {title: 'Memory bank', desc: 'Persistent agent memory for context and preferences.'}
            ].map((f) => (
              <div key={f.title} className="p-6 border border-[#2A2A2A] rounded-none bg-[#2A2A2A]">
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-white">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mt-20 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-bold text-white">Open models. Open pricing.</h3>
            <p className="mt-3 text-white">Switch between hundreds of models, pay-as-you-go, and bring your own API keys.</p>

            <ul className="mt-4 space-y-2 text-sm text-white">
              <li>Choose from 60+ providers</li>
              <li>Use 500+ models</li>
              <li>No hidden fees — pay list price</li>
            </ul>

            <div className="mt-6">
              <a href="#gateway" className="inline-block px-4 py-2 border-2 border-[#555] hover:border-[#F8F676] rounded-none text-sm text-white transition-colors duration-200">Learn about gateway</a>
            </div>
          </div>

          <div>
            <div className="p-6 bg-[#2A2A2A] rounded-none border border-[#2A2A2A]">
              <div className="font-semibold text-white">Try Kilo Gateway</div>
              <div className="mt-2 text-sm text-white">Top up $10, get $30 credit — for new users.</div>
              <div className="mt-4">
                <a href="#topup" className="inline-block px-4 py-2 bg-[#087AC9] text-white rounded-none text-sm border-2 border-[#555] hover:border-[#F8F676] transition-colors duration-200">Top up</a>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <h4 className="text-lg font-bold text-white">Community</h4>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-white">
            <a href="#discord" className="underline">Discord</a>
            <a href="#github" className="underline">GitHub</a>
            <a href="#reddit" className="underline">Reddit</a>
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="p-4 border border-[#2A2A2A] rounded-none bg-[#2A2A2A]">
              <div className="font-semibold text-white">Recent post title</div>
              <div className="text-xs text-white mt-2">Short excerpt from the blog post.</div>
            </div>
            <div className="p-4 border border-[#2A2A2A] rounded-none bg-[#2A2A2A]">
              <div className="font-semibold text-white">Recent post title</div>
              <div className="text-xs text-white mt-2">Short excerpt from the blog post.</div>
            </div>
            <div className="p-4 border border-[#2A2A2A] rounded-none bg-[#2A2A2A]">
              <div className="font-semibold text-white">Recent post title</div>
              <div className="text-xs text-white mt-2">Short excerpt from the blog post.</div>
            </div>
          </div>
        </section>

      </main>

      <footer className="border-t border-[#2A2A2A] mt-20">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-white">
          <div className="text-sm">© {new Date().getFullYear()} demo only</div>
          <div className="flex gap-4 text-sm">
            <a href="#terms" className="hover:underline">Terms</a>
            <a href="#privacy" className="hover:underline">Privacy</a>
          </div>
        </div>
      </footer>

      {/* Sign In Modal */}
      {isSignInOpen && (
        <div 
          className={`fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md flex items-center justify-center z-50 p-4 ${isClosing ? 'animate-fadeOut' : 'animate-fadeIn'}`}
          onClick={handleCloseSignIn}
        >
          <div 
            className={`bg-[#1A1A18] border border-[#2A2A2A] rounded-none p-8 max-w-md w-full ${isClosing ? 'animate-collapseToButton' : 'animate-expandFromButton'}`}
            onClick={(e) => e.stopPropagation()}
            style={{
              '--start-x': buttonPosition.left > 0 
                ? `${buttonPosition.left - window.innerWidth / 2}px`
                : '0px',
              '--start-y': buttonPosition.top > 0
                ? `${buttonPosition.top - window.innerHeight / 2}px`
                : '0px',
              transformOrigin: buttonPosition.left > 0 && buttonPosition.top > 0
                ? `${buttonPosition.left}px ${buttonPosition.top}px`
                : 'center center',
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Sign in</h2>
              <button
                onClick={handleCloseSignIn}
                className="text-white hover:text-gray-400 transition-all duration-200 hover:rotate-90 active:scale-95"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 bg-[#2A2A2A] border border-[#2A2A2A] rounded-none text-white focus:outline-none focus:border-[#087AC9] focus:ring-1 focus:ring-[#087AC9] transition-all duration-200"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-white mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2 bg-[#2A2A2A] border border-[#2A2A2A] rounded-none text-white focus:outline-none focus:border-[#087AC9] focus:ring-1 focus:ring-[#087AC9] transition-all duration-200"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="mr-2 rounded-none bg-[#2A2A2A] border-[#2A2A2A] text-[#087AC9] focus:ring-[#087AC9]"
                  />
                  <span className="text-white">Remember me</span>
                </label>
                <a href="#forgot" className="text-[#087AC9] hover:underline">
                  Forgot password?
                </a>
              </div>

              <div className="flex gap-0 border-2 border-[#555] hover:border-[#F8F676] transition-colors duration-200">
                <button
                  type="submit"
                  className="flex-1 bg-[#2A2A2A] text-white px-4 py-2 font-medium hover:bg-[#3A3A3A] transition-colors duration-200 rounded-none border-r border-[rgba(255,255,255,0.1)]"
                  style={{ borderRadius: 0 }}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  className="flex-1 bg-[#087AC9] text-white px-4 py-2 font-medium hover:bg-[#0769a8] transition-colors duration-200 rounded-none"
                  style={{ borderRadius: 0 }}
                >
                  Sign up
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
