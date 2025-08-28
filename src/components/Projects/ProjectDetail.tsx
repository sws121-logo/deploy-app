import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, GitBranch, Clock, Activity, Copy, CheckCircle, AlertCircle, RefreshCw, Trash2, Settings, Globe } from 'lucide-react';
import { useProjects } from '../../hooks/useProjects';
import { formatDistanceToNow } from 'date-fns';

const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { projects, deployProject, deleteProject } = useProjects();
  const [selectedTab, setSelectedTab] = useState('deployments');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const project = projects.find(p => p.id === projectId);

  // Auto-refresh project data every 2 seconds when building
  useEffect(() => {
    if (project?.status === 'building') {
      const interval = setInterval(() => {
        // This would trigger a re-render to show updated logs
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [project?.status]);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Project not found</h1>
          <p className="text-gray-400 mb-6">The project you're looking for doesn't exist or has been deleted.</p>
          <Link 
            to="/dashboard" 
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleCopyUrl = async () => {
    await navigator.clipboard.writeText(project.deploymentUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleRedeploy = async () => {
    await deployProject(project.id);
  };

  const handleDeleteProject = async () => {
    await deleteProject(project.id);
    setShowDeleteModal(false);
    // Navigate back to dashboard after deletion
    window.location.href = '/dashboard';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'text-green-400';
      case 'building': return 'text-blue-400';
      case 'failed': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getLogLevelColor = (level: string) => {
    switch (level) {
      case 'success': return 'text-green-400';
      case 'error': return 'text-red-400';
      case 'warn': return 'text-yellow-400';
      default: return 'text-gray-300';
    }
  };

  const latestDeployment = project.deployments[0];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link
            to="/dashboard"
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {project.name}
              </h1>
              <div className="flex items-center space-x-2">
                {project.status === 'active' ? (
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="text-lg font-semibold text-green-400">Live</span>
                  </div>
                ) : project.status === 'building' ? (
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    <Activity className="w-6 h-6 text-blue-400 animate-pulse" />
                    <span className="text-lg font-semibold text-blue-400">Building</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <AlertCircle className="w-6 h-6 text-red-400" />
                    <span className="text-lg font-semibold text-red-400">Failed</span>
                  </div>
                )}
              </div>
            </div>
            <p className="text-gray-400">{project.repository.description}</p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleRedeploy}
              disabled={project.status === 'building'}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
            >
              <RefreshCw className={`w-5 h-5 ${project.status === 'building' ? 'animate-spin' : ''}`} />
              <span>{project.status === 'building' ? 'Building...' : 'Redeploy'}</span>
            </button>
          </div>
        </div>

        {/* Project Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Globe className="w-5 h-5 text-purple-400" />
              <span>Production URL</span>
            </h3>
            <div className="flex items-center space-x-2">
              <div className="flex-1 bg-gray-900 p-3 rounded-lg border border-gray-700">
                <a
                  href={project.deploymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 truncate block font-mono text-sm"
                >
                  {project.deploymentUrl}
                </a>
              </div>
              <button
                onClick={handleCopyUrl}
                className="p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                title="Copy URL"
              >
                {copiedUrl ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <Copy className="w-5 h-5 text-gray-400" />
                )}
              </button>
              <a
                href={project.deploymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                title="Open in new tab"
              >
                <ExternalLink className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <GitBranch className="w-5 h-5 text-blue-400" />
              <span>Repository</span>
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-gray-300 font-mono text-sm">{project.repository.fullName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Branch:</span>
                <span className="text-white bg-gray-700 px-2 py-1 rounded text-sm">{project.repository.defaultBranch}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Framework:</span>
                <span className="text-white bg-blue-600/20 text-blue-300 px-2 py-1 rounded text-sm">{project.framework}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <Settings className="w-5 h-5 text-green-400" />
              <span>Build Settings</span>
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Build Command:</span>
                <span className="text-white font-mono">{project.buildCommand || 'None'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Output Directory:</span>
                <span className="text-white font-mono">{project.outputDirectory}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Deploy:</span>
                <span className="text-white">{formatDistanceToNow(new Date(project.lastDeploy), { addSuffix: true })}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700">
          <div className="border-b border-gray-700">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setSelectedTab('deployments')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedTab === 'deployments'
                    ? 'border-purple-500 text-purple-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                Deployments ({project.deployments.length})
              </button>
              <button
                onClick={() => setSelectedTab('functions')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedTab === 'functions'
                    ? 'border-purple-500 text-purple-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                Functions
              </button>
              <button
                onClick={() => setSelectedTab('settings')}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  selectedTab === 'settings'
                    ? 'border-purple-500 text-purple-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                Settings
              </button>
            </nav>
          </div>

          <div className="p-6">
            {selectedTab === 'deployments' && (
              <div>
                {project.deployments.length === 0 ? (
                  <div className="text-center py-12">
                    <Activity className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">No deployments yet</h3>
                    <p className="text-gray-500 mb-6">Deploy your project to see the deployment history</p>
                    <button
                      onClick={handleRedeploy}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200"
                    >
                      Deploy Now
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {project.deployments.map((deployment, index) => (
                      <div key={deployment.id} className="border border-gray-700 rounded-xl overflow-hidden">
                        <div className="p-6 border-b border-gray-700 bg-gray-800/50">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className={`w-4 h-4 rounded-full ${
                                deployment.status === 'ready' ? 'bg-green-400' :
                                deployment.status === 'building' ? 'bg-blue-400 animate-pulse' :
                                'bg-red-400'
                              }`}></div>
                              <div>
                                <div className="flex items-center space-x-3 mb-1">
                                  <span className="font-semibold text-white">#{deployment.commit}</span>
                                  <span className={`text-sm font-medium ${getStatusColor(deployment.status)}`}>
                                    {deployment.status}
                                  </span>
                                  {index === 0 && (
                                    <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                                      Latest
                                    </span>
                                  )}
                                </div>
                                <p className="text-gray-400 text-sm">{deployment.message}</p>
                              </div>
                            </div>
                            <div className="text-right text-sm text-gray-400">
                              <div className="flex items-center space-x-2 mb-1">
                                <Clock className="w-4 h-4" />
                                <span>{formatDistanceToNow(new Date(deployment.createdAt), { addSuffix: true })}</span>
                              </div>
                              {deployment.buildTime && (
                                <div>Build time: {Math.round(deployment.buildTime / 1000)}s</div>
                              )}
                            </div>
                          </div>
                        </div>

                        {deployment.logs.length > 0 && (
                          <div className="p-6 bg-gray-900">
                            <h4 className="text-sm font-semibold text-gray-300 mb-3">Build Logs</h4>
                            <div className="bg-black rounded-lg p-4 font-mono text-sm space-y-1 max-h-80 overflow-y-auto">
                              {deployment.logs.map((log) => (
                                <div key={log.id} className="flex items-start space-x-3">
                                  <span className="text-gray-500 text-xs mt-1 w-20 flex-shrink-0">
                                    {new Date(log.timestamp).toLocaleTimeString()}
                                  </span>
                                  <span className={getLogLevelColor(log.level)}>{log.message}</span>
                                </div>
                              ))}
                              {deployment.status === 'building' && (
                                <div className="flex items-center space-x-2 text-blue-400 mt-2">
                                  <div className="animate-spin rounded-full h-3 w-3 border-b border-blue-400"></div>
                                  <span>Building in progress...</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {selectedTab === 'functions' && (
              <div className="text-center py-12">
                <Activity className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-400 mb-2">No serverless functions</h3>
                <p className="text-gray-500">Add serverless functions to your project to see them here</p>
              </div>
            )}

            {selectedTab === 'settings' && (
              <div className="max-w-2xl space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-6 text-white">Project Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Project Name</label>
                      <input
                        type="text"
                        value={project.name}
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        readOnly
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Build Command</label>
                      <input
                        type="text"
                        value={project.buildCommand}
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        readOnly
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Output Directory</label>
                      <input
                        type="text"
                        value={project.outputDirectory}
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        readOnly
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Framework</label>
                      <input
                        type="text"
                        value={project.framework}
                        className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-8">
                  <h3 className="text-xl font-semibold mb-4 text-red-400 flex items-center space-x-2">
                    <Trash2 className="w-5 h-5" />
                    <span>Danger Zone</span>
                  </h3>
                  <div className="bg-red-900/20 border border-red-800 rounded-xl p-6">
                    <h4 className="font-semibold mb-2 text-white">Delete Project</h4>
                    <p className="text-gray-400 text-sm mb-4">
                      This action cannot be undone. This will permanently delete the project, 
                      all deployments, and remove all associated data.
                    </p>
                    <button 
                      onClick={() => setShowDeleteModal(true)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
                    >
                      Delete Project
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full mx-4 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Delete Project</h3>
              <p className="text-gray-400 mb-6">
                Are you sure you want to delete <strong>{project.name}</strong>? 
                This action cannot be undone and will permanently remove all deployments.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteProject}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;