import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-dark-50 dark:bg-dark-900 border-t border-dark-200 dark:border-dark-800">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold text-xl">A</span>
                            </div>
                            <span className="font-display font-bold text-xl">AgentMarket</span>
                        </div>
                        <p className="text-dark-600 dark:text-dark-400 text-sm">
                            The marketplace for automation agents. Build, sell, and run AI-powered tools.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/marketplace" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Marketplace</Link></li>
                            <li><Link to="/#pricing" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Pricing</Link></li>
                            <li><Link to="/#features" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Features</Link></li>
                            <li><Link to="/docs" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Documentation</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/about" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">About</Link></li>
                            <li><Link to="/blog" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Blog</Link></li>
                            <li><Link to="/careers" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Careers</Link></li>
                            <li><Link to="/contact" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/privacy" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Terms of Service</Link></li>
                            <li><Link to="/cookies" className="text-dark-600 dark:text-dark-400 hover:text-brand-600">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-dark-200 dark:border-dark-800 mt-8 pt-8 text-center text-sm text-dark-600 dark:text-dark-400">
                    <p>&copy; 2024 AgentMarket. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
