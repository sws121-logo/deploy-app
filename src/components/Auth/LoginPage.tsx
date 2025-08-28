import React, { useState } from 'react';
import { GitBranch, Github, Zap, Shield, Globe, ArrowRight, CheckCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const { connectGitHub } = useAuth();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleGitHubLogin = async () => {
    setIsConnecting(true);
    try {
      // Simulate connection delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1500));
      connectGitHub();
    } catch (error) {
      console.error('GitHub connection failed:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      <div className="min-h-screen flex">
        {/* Left side - Hero content */}
        <div className="flex-1 flex items-center justify-center px-8">
          <div className="max-w-md text-center">
            <div className="flex items-center justify-center mb-8">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-2xl">
                <GitBranch className="w-12 h-12 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl font-bold text-white mb-4">
              Deploy<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Fast</span>
            </h1>
            
            <h2 className="text-2xl font-semibold text-white mb-4">
              Deploy your projects instantly
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Connect your GitHub repositories and deploy with zero configuration. 
              Get live URLs in seconds, not hours.
            </p>

            <div className="grid grid-cols-1 gap-4 mb-8 text-left">
              <div className="flex items-center space-x-3 text-gray-300 bg-white/5 p-3 rounded-lg backdrop-blur-sm">
                <div className="bg-yellow-500/20 p-2 rounded-lg">
                  <Zap className="w-5 h-5 text-yellow-400" />
                </div>
                <span>Lightning-fast deployments</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300 bg-white/5 p-3 rounded-lg backdrop-blur-sm">
                <div className="bg-green-500/20 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-green-400" />
                </div>
                <span>Automatic HTTPS and security</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300 bg-white/5 p-3 rounded-lg backdrop-blur-sm">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Globe className="w-5 h-5 text-blue-400" />
                </div>
                <span>Global CDN distribution</span>
              </div>
            </div>

            <button
              onClick={handleGitHubLogin}
              disabled={isConnecting}
              className="w-full bg-white hover:bg-gray-100 text-gray-900 font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-3 shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isConnecting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900"></div>
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <Github className="w-5 h-5" />
                  <span>Continue with GitHub</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="text-gray-400 text-sm mt-4">
              We'll access your public repositories to deploy your projects
            </p>

            {/* Trust indicators */}
            <div className="mt-8 pt-8 border-t border-gray-700">
              <p className="text-gray-500 text-sm mb-4">Trusted by developers worldwide</p>
              <div className="flex items-center justify-center space-x-6 text-gray-600">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">99.9% Uptime</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm">SOC 2 Compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Features showcase */}
        <div className="flex-1 bg-black/20 backdrop-blur-sm border-l border-gray-800 p-8 hidden lg:flex items-center">
          <div className="max-w-lg">
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-600 backdrop-blur-sm">
                <h3 className="text-white font-semibold mb-3 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Real-time Deployment</span>
                </h3>
                <p className="text-gray-300 mb-4">
                  Watch your builds happen in real-time with live logs and instant feedback.
                </p>
                <div className="bg-gray-900/80 rounded-lg p-4 font-mono text-sm space-y-1">
                  <div className="text-blue-400">→ Installing dependencies...</div>
                  <div className="text-yellow-400">→ Building project...</div>
                  <div className="text-green-400">✓ Build completed successfully</div>
                  <div className="text-purple-400">🚀 Live at: yourapp.deployfast.app</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-600 backdrop-blur-sm">
                <h3 className="text-white font-semibold mb-3">Zero Configuration</h3>
                <p className="text-gray-300 mb-4">
                  Support for React, Next.js, Vue, and static sites out of the box.
                </p>
                <div className="flex space-x-2">
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">React</span>
                  <span className="bg-gray-500/20 text-gray-300 px-3 py-1 rounded-full text-sm">Next.js</span>
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">Vue</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/80 rounded-xl p-6 border border-gray-600 backdrop-blur-sm">
                <h3 className="text-white font-semibold mb-3">Instant Sharing</h3>
                <p className="text-gray-300">
                  Get shareable URLs immediately after deployment. Perfect for demos and collaboration.
                </p>
                <div className="mt-3 flex items-center space-x-2 text-sm">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-green-400">Live and ready to share</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;