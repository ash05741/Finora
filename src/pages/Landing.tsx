function Landing (){
    return(
        <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-900/40 via-slate-950 to-purple-900/40 blur-3xl opacity-50"/>
            {/*Navbar*/}
            <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold tracking-tight">Finora</h1>
                    <div className="space-x-6">
                        <a href="/login" className="text-slate-300 hover:text-white transition">
                            Login
                        </a>
                        <a href="/register" className="bg-indigo-600 px-4 py-2 rounder-lg hover:bg-indigo-500 transition">
                            Get Started
                        </a>
                    </div>
            </nav>

            {/* Hero Section */}
            <section className="text-center px-6 mt-20">
                <h2 className="text-5xl md:text-6xl font-extrabold leading-tight max-w-4xl mx-auto tracking-tight">
                    Manage Your Finances <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Smarter & Faster</span>
                </h2>
                <p className="text-slate-400 mt-6 max-w-xl mx-auto">
                    Track expenses, monitor income, and gain powerful insights with a clean,
                    modern dashboard designed for clarity
                </p>
                <div className="mt-10">
                    <a
                        href="/register"
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 rounded-xl text-lg font-medium hover:scale-105 transition transform shadow-lg shadow-indigo-500/30"
                    >
                        Start Free Trial
                    </a>
                </div>
            </section>

            {/* Features */}
            <section className="mt-32 px-8 max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:border-indigo-500/40 transition duration-300">
                <h3 className="text-xl font-semibold mb-4">Real-Time Analytics</h3>
                <p className="text-slate-400">
                    Visualize your spending and income with powerful, interactive charts.
                </p>
                </div>

                <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:border-indigo-500/40 transition duration-300">
                <h3 className="text-xl font-semibold mb-4">Secure & Private</h3>
                <p className="text-slate-400">
                    Your financial data is encrypted and protected at every step.
                </p>
                </div>

               <div className="bg-white/5 backdrop-blur-lg p-6 rounded-2xl border border-white/10 hover:border-indigo-500/40 transition duration-300">
                <h3 className="text-xl font-semibold mb-4">Smart Budgeting</h3>
                <p className="text-slate-400">
                    Set monthly limits and get alerts before overspending.
                </p>
                </div>
            </section>

            {/* Footer */}

                <footer className="text-center text-slate-500 mt-32 pb-10">
                    © 2026 Finora. Built by Asmit.
                </footer>
        </div>
    )
}
export default Landing;