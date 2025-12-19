import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import AgentCard from '../components/marketplace/AgentCard';

export default function Landing() {
    const [demoInput, setDemoInput] = useState('');
    const [demoOutput, setDemoOutput] = useState(null);
    const [demoRunning, setDemoRunning] = useState(false);

    const runDemo = async () => {
        setDemoRunning(true);
        setTimeout(() => {
            setDemoOutput({
                contacts: [
                    { name: 'Jane Doe', email: 'jane@example.com' },
                    { name: 'John Smith', email: 'john@example.com' }
                ],
                tasks: ['Schedule meeting for next Tuesday', 'Review Q4 report']
            });
            setDemoRunning(false);
        }, 2000);
    };

    const featuredAgents = [
        {
            id: 1,
            name: 'Email Parser',
            description: 'Extract contacts and tasks from emails',
            category: 'Data Processing',
            price: 5,
            rating: 4.8,
            runs: 1234,
            icon: '📧'
        },
        {
            id: 2,
            name: 'Web Scraper',
            description: 'Scrape data from any website',
            category: 'Data Collection',
            price: 10,
            rating: 4.9,
            runs: 2456,
            icon: '🔍'
        },
        {
            id: 3,
            name: 'CSV Converter',
            description: 'Convert CSV to JSON and vice versa',
            category: 'Data Tools',
            price: 0,
            rating: 4.7,
            runs: 5678,
            icon: '📊'
        },
        {
            id: 4,
            name: 'API Tester',
            description: 'Test REST APIs with ease',
            category: 'Dev Tools',
            price: 15,
            rating: 4.6,
            runs: 890,
            icon: '⚙️'
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-purple-50 to-pink-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900">
                <div className="container-custom py-20 md:py-32">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <h1 className="font-display font-bold text-5xl md:text-7xl mb-6">
                            Build, Sell, and Run
                            <span className="gradient-text block">Automation Agents</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-dark-600 dark:text-dark-300 mb-8 max-w-2xl mx-auto">
                            The marketplace for AI-powered automation tools. Discover agents, run them instantly, or build your own and earn.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/marketplace" className="btn-primary text-lg">
                                Explore Agents
                            </Link>
                            <Link to="/register" className="btn-secondary text-lg">
                                Become a Creator
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap justify-center gap-8 mt-12 text-sm">
                            <div className="text-center">
                                <div className="text-3xl font-bold gradient-text">1.2M+</div>
                                <div className="text-dark-600 dark:text-dark-400">Executions</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold gradient-text">5,000+</div>
                                <div className="text-dark-600 dark:text-dark-400">Agents</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold gradient-text">$2M+</div>
                                <div className="text-dark-600 dark:text-dark-400">Creator Earnings</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Live Demo Section */}
            <section className="py-20 bg-white dark:bg-dark-900">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto"
                    >
                        <h2 className="font-display font-bold text-3xl md:text-4xl text-center mb-4">
                            See It In Action
                        </h2>
                        <p className="text-center text-dark-600 dark:text-dark-400 mb-8">
                            Try our Email Parser agent - extract contacts and tasks from any email
                        </p>

                        <div className="glass rounded-2xl p-6 border border-dark-200 dark:border-dark-700">
                            {/* Input */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Email Content</label>
                                <textarea
                                    value={demoInput}
                                    onChange={(e) => setDemoInput(e.target.value)}
                                    placeholder="Paste an email here..."
                                    className="input-field min-h-32 resize-none"
                                    defaultValue="Hi team,

Please schedule a meeting for next Tuesday with Jane Doe (jane@example.com) and John Smith (john@example.com) to review the Q4 report.

Thanks!"
                                />
                            </div>

                            {/* Run Button */}
                            <button
                                onClick={runDemo}
                                disabled={demoRunning}
                                className="btn-primary w-full mb-4 disabled:opacity-50"
                            >
                                {demoRunning ? 'Running...' : '🚀 Run Agent'}
                            </button>

                            {/* Output */}
                            {demoOutput && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    className="bg-dark-50 dark:bg-dark-800 rounded-xl p-4 border border-dark-200 dark:border-dark-700"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm font-medium text-green-600">✓ Execution Complete</span>
                                        <span className="text-xs text-dark-500">1.8s</span>
                                    </div>
                                    <pre className="text-sm overflow-auto">
                                        {JSON.stringify(demoOutput, null, 2)}
                                    </pre>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Agents */}
            <section className="py-20 bg-dark-50 dark:bg-dark-800">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                            Featured Agents
                        </h2>
                        <p className="text-dark-600 dark:text-dark-400">
                            Popular automation tools ready to use
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredAgents.map((agent, index) => (
                            <motion.div
                                key={agent.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <AgentCard agent={agent} />
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/marketplace" className="btn-primary">
                            View All Agents
                        </Link>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-white dark:bg-dark-900">
                <div className="container-custom">
                    <div className="text-center mb-12">
                        <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                            How It Works
                        </h2>
                        <p className="text-dark-600 dark:text-dark-400">
                            Three simple steps to automation
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            {
                                step: '01',
                                title: 'Discover',
                                description: 'Browse our marketplace of automation agents built by creators worldwide',
                                icon: '🔍'
                            },
                            {
                                step: '02',
                                title: 'Run',
                                description: 'Execute agents instantly in the cloud with your custom inputs',
                                icon: '🚀'
                            },
                            {
                                step: '03',
                                title: 'Integrate',
                                description: 'Use API keys to integrate agents into your own applications',
                                icon: '⚡'
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="text-center"
                            >
                                <div className="text-6xl mb-4">{item.icon}</div>
                                <div className="text-brand-500 font-bold text-sm mb-2">{item.step}</div>
                                <h3 className="font-display font-bold text-xl mb-2">{item.title}</h3>
                                <p className="text-dark-600 dark:text-dark-400">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-brand-500 to-purple-600 text-white">
                <div className="container-custom text-center">
                    <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
                        Ready to Automate?
                    </h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join thousands of users and creators on AgentMarket
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/marketplace" className="bg-white text-brand-600 font-medium px-8 py-3 rounded-xl hover:shadow-lg transition-all">
                            Get Started Free
                        </Link>
                        <Link to="/register" className="border-2 border-white text-white font-medium px-8 py-3 rounded-xl hover:bg-white hover:text-brand-600 transition-all">
                            Become a Creator
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
