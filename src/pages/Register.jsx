import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('buyer');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await register(email, password, role);
            navigate(role === 'creator' ? '/dashboard/creator' : '/dashboard/buyer');
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-brand-50 via-purple-50 to-pink-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 flex items-center justify-center py-12 px-4">
            <div className="max-w-md w-full glass rounded-2xl p-8 border border-dark-200 dark:border-dark-700">
                <div className="text-center mb-8">
                    <h2 className="font-display font-bold text-3xl mb-2">Create Account</h2>
                    <p className="text-dark-600 dark:text-dark-400">Join AgentMarket today</p>
                </div>

                {error && (
                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 mb-6">
                        <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block font-medium text-sm mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input-field"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium text-sm mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input-field"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium text-sm mb-2">I want to</label>
                        <div className="space-y-2">
                            <label className="flex items-center gap-2 p-3 border border-dark-200 dark:border-dark-700 rounded-xl cursor-pointer hover:border-brand-500">
                                <input
                                    type="radio"
                                    value="buyer"
                                    checked={role === 'buyer'}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="text-brand-600 focus:ring-brand-500"
                                />
                                <div>
                                    <div className="font-medium">Use agents</div>
                                    <div className="text-sm text-dark-600 dark:text-dark-400">Discover and run automation tools</div>
                                </div>
                            </label>
                            <label className="flex items-center gap-2 p-3 border border-dark-200 dark:border-dark-700 rounded-xl cursor-pointer hover:border-brand-500">
                                <input
                                    type="radio"
                                    value="creator"
                                    checked={role === 'creator'}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="text-brand-600 focus:ring-brand-500"
                                />
                                <div>
                                    <div className="font-medium">Create and sell agents</div>
                                    <div className="text-sm text-dark-600 dark:text-dark-400">Build tools and earn money</div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full disabled:opacity-50"
                    >
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p className="text-center mt-6 text-sm text-dark-600 dark:text-dark-400">
                    Already have an account?{' '}
                    <Link to="/login" className="text-brand-600 hover:text-brand-700 font-medium">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
