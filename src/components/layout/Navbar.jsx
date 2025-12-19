import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

export default function Navbar() {
    const { user, logout, isAuthenticated, isCreator } = useAuth();
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="sticky top-0 z-50 glass border-b border-dark-200 dark:border-dark-700">
            <div className="container-custom">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-xl">A</span>
                        </div>
                        <span className="font-display font-bold text-xl">AgentMarket</span>
                    </Link>

                    {/* Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/marketplace" className="text-dark-600 dark:text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                            Marketplace
                        </Link>
                        <Link to="/#how-it-works" className="text-dark-600 dark:text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                            How It Works
                        </Link>
                        <Link to="/#pricing" className="text-dark-600 dark:text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                            Pricing
                        </Link>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? '🌞' : '🌙'}
                        </button>

                        {isAuthenticated ? (
                            <>
                                <Link
                                    to={isCreator ? '/dashboard/creator' : '/dashboard/buyer'}
                                    className="text-dark-600 dark:text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={logout}
                                    className="btn-secondary text-sm py-2"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-dark-600 dark:text-dark-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                                    Login
                                </Link>
                                <Link to="/register" className="btn-primary text-sm py-2">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
