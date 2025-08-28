import React, { useState, useEffect } from 'react';
import { ArrowLeft, Github, Search, ExternalLink, Settings, Star, GitFork, Eye, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useProjects } from '../../hooks/useProjects';
import { Repository } from '../../types';

const NewProject: React.FC = () => {
  const navigate = useNavigate();
  const { repositories, loading, fetchRepositories, createProject } = useProjects();
  const [selectedRepo, setSelectedRepo] = useState<Repository | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [projectSettings, setProjectSettings] = useState({
    framework: 'React',
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    nodeVersion: '18'
  });

  useEffect(() => {
    fetchRepositories();
  }, []);

  const filteredRepos = repositories.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeploy = async () => {
    if (!selectedRepo) return;
    
    setIsDeploying(true);
    try {
      const project = await createProject(selectedRepo, projectSettings);
      navigate(`/project/${project.id}`);
    } catch (error) {
      console.error('Deployment failed:', error);
    } finally {
      setIsDeploying(false);
    }
  };

  const detectFramework = (repo: Repository) => {
    const name = repo.name.toLowerCase();
    if (name.includes('next')) return 'Next.js';
    if (name.includes('vue')) return 'Vue.js';
    if (name.includes('svelte')) return 'SvelteKit';
    if (name.includes('react')) return 'React';
    if (name.includes('angular')) return 'Angular';
    return 'Static Site';
  };

  const getFrameworkSettings = (framework: string) => {
    const settings = {
      'React': { buildCommand: 'npm run build', outputDirectory: 'dist' },
      'Next.js': { buildCommand: 'npm run build', outputDirectory: '.next' },
      'Vue.js': { buildCommand: 'npm run build', outputDirectory: 'dist' },
      'Angular': { buildCommand: 'npm run build', outputDirectory: 'dist' },
      'SvelteKit': { buildCommand: 'npm run build', outputDirectory: 'build' },
      'Static Site': { buildCommand: '', outputDirectory: '.' }
    };
    return settings[framework as keyof typeof settings] || settings['Static Site'];
  };

  useEffect(() => {
    if (selectedRepo) {
      const framework = detectFramework(selectedRepo);
      const settings = getFrameworkSettings(framework);
      setProjectSettings(prev => ({
        ...prev,
        framework,
        ...settings
      }));
    }
  }, [selectedRepo]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-400 mx-auto mb-6"></div>
          <h3 className="text-xl font-semibold mb-2">Loading your repositories...</h3>
          <p className="text-gray-400">Fetching your latest projects from GitHub</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link
            to="/dashboard"
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Create New Project
            </h1>
            <p className="text-gray-400 mt-2">Import a Git repository to deploy instantly</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Repository Selection */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700">
              <div className="p-6 border-b border-gray-700">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold flex items-center space-x-2">
                    <Github className="w-6 h-6 text-white" />
                    <span>Import Git Repository</span>
                  </h2>
                  <div className="text-sm text-gray-400">
                    {repositories.length} repositories found
                  </div>
                </div>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search repositories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-gray-700 text-white pl-10 pr-4 py-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
                  />
                </div>
              </div>
              
              <div className="max-h-96 overflow-y-auto">
                {filteredRepos.length === 0 ? (
                  <div className="p-8 text-center">
                    <Github className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-400 mb-2">No repositories found</h3>
                    <p className="text-gray-500">Try adjusting your search terms</p>
                  </div>
                ) : (
                  filteredRepos.map((repo) => (
                    <div
                      key={repo.id}
                      className={`p-4 border-b border-gray-700 hover:bg-gray-800/50 cursor-pointer transition-all duration-200 ${
                        selectedRepo?.id === repo.id ? 'bg-purple-600/10 border-purple-600/50' : ''
                      }`}
                      onClick={() => setSelectedRepo(repo)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="font-semibold text-white">{repo.name}</h3>
                            {repo.private ? (
                              <div className="flex items-center space-x-1 bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">
                                <Lock className="w-3 h-3" />
                                <span>Private</span>
                              </div>
                            ) : (
                              <span className="bg-green-600/20 text-green-300 px-2 py-1 rounded text-xs">Public</span>
                            )}
                            <span className="bg-blue-600/20 text-blue-300 px-2 py-1 rounded text-xs">
                              {detectFramework(repo)}
                            </span>
                          </div>
                          <p className="text-gray-400 text-sm mb-3 line-clamp-2">{repo.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span className="flex items-center space-x-1">
                              <GitFork className="w-3 h-3" />
                              <span>{repo.defaultBranch}</span>
                            </span>
                            <span>Updated {new Date(repo.updatedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 ml-4">
                          <a
                            href={`https://github.com/${repo.fullName}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="space-y-6">
            {/* Selected Repository */}
            {selectedRepo && (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 p-6">
                <h3 className="text-lg font-semibold mb-4 text-white">Selected Repository</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm font-medium">Repository</label>
                    <p className="font-semibold text-white mt-1">{selectedRepo.name}</p>
                    <p className="text-gray-400 text-sm">{selectedRepo.fullName}</p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm font-medium">Detected Framework</label>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="bg-blue-600/20 text-blue-300 px-3 py-1 rounded-lg text-sm font-medium">
                        {detectFramework(selectedRepo)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Build Settings */}
            {selectedRepo && (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">Build Settings</h3>
                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className={`text-gray-400 hover:text-white transition-colors p-2 rounded-lg ${
                      showSettings ? 'bg-gray-700' : 'hover:bg-gray-700'
                    }`}
                  >
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
                
                {showSettings ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 font-medium">Framework</label>
                      <select
                        value={projectSettings.framework}
                        onChange={(e) => {
                          const framework = e.target.value;
                          const settings = getFrameworkSettings(framework);
                          setProjectSettings(prev => ({ 
                            ...prev, 
                            framework,
                            ...settings
                          }));
                        }}
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                      >
                        <option value="React">React</option>
                        <option value="Next.js">Next.js</option>
                        <option value="Vue.js">Vue.js</option>
                        <option value="Angular">Angular</option>
                        <option value="SvelteKit">SvelteKit</option>
                        <option value="Static Site">Static Site</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 font-medium">Build Command</label>
                      <input
                        type="text"
                        value={projectSettings.buildCommand}
                        onChange={(e) => setProjectSettings(prev => ({ ...prev, buildCommand: e.target.value }))}
                        placeholder="npm run build"
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm text-gray-400 mb-2 font-medium">Output Directory</label>
                      <input
                        type="text"
                        value={projectSettings.outputDirectory}
                        onChange={(e) => setProjectSettings(prev => ({ ...prev, outputDirectory: e.target.value }))}
                        placeholder="dist"
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-400 mb-2 font-medium">Node.js Version</label>
                      <select
                        value={projectSettings.nodeVersion}
                        onChange={(e) => setProjectSettings(prev => ({ ...prev, nodeVersion: e.target.value }))}
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                      >
                        <option value="18">18.x (Recommended)</option>
                        <option value="16">16.x</option>
                        <option value="20">20.x</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-gray-400 space-y-3">
                    <div className="flex justify-between">
                      <span>Build Command:</span>
                      <span className="text-white font-mono">{projectSettings.buildCommand || 'None'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Output Directory:</span>
                      <span className="text-white font-mono">{projectSettings.outputDirectory}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Node.js Version:</span>
                      <span className="text-white">{projectSettings.nodeVersion}.x</span>
                    </div>
                  </div>
                )}
                
                <button
                  onClick={handleDeploy}
                  disabled={!selectedRepo || isDeploying}
                  className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white py-4 px-4 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
                >
                  {isDeploying ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Deploying Project...</span>
                    </div>
                  ) : (
                    'Deploy Project'
                  )}
                </button>
              </div>
            )}

            {/* Help Section */}
            <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-xl border border-blue-800/30 p-6">
              <h3 className="text-lg font-semibold text-white mb-3">Need Help?</h3>
              <div className="space-y-3 text-sm text-gray-300">
                <p>• Select a repository from your GitHub account</p>
                <p>• We'll automatically detect your framework</p>
                <p>• Customize build settings if needed</p>
                <p>• Click deploy and get a live URL instantly!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProject;