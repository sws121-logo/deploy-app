import React from 'react';
import { Plus, ExternalLink, Clock, CheckCircle, AlertCircle, Activity, TrendingUp, Users, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProjects } from '../../hooks/useProjects';
import { formatDistanceToNow } from 'date-fns';

const Dashboard: React.FC = () => {
  const { projects, deployProject } = useProjects();

  const handleRedeploy = async (projectId: string) => {
    await deployProject(projectId);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'building':
        return <Activity className="w-5 h-5 text-blue-400 animate-pulse" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Live';
      case 'building':
        return 'Building';
      case 'failed':
        return 'Failed';
      default:
        return 'Inactive';
    }
  };

  const totalDeployments = projects.reduce((acc, project) => acc + project.deployments.length, 0);
  const activeProjects = projects.filter(p => p.status === 'active').length;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-gray-400 mt-2">Manage and deploy your projects with ease</p>
          </div>
          <Link
            to="/new-project"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>New Project</span>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Projects</p>
                <p className="text-3xl font-bold text-white mt-1">{projects.length}</p>
                <p className="text-green-400 text-sm mt-1 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +2 this week
                </p>
              </div>
              <div className="bg-purple-600/20 p-3 rounded-xl">
                <Activity className="w-8 h-8 text-purple-400" />
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Active Sites</p>
                <p className="text-3xl font-bold text-white mt-1">{activeProjects}</p>
                <p className="text-green-400 text-sm mt-1 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  All healthy
                </p>
              </div>
              <div className="bg-green-600/20 p-3 rounded-xl">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Deployments</p>
                <p className="text-3xl font-bold text-white mt-1">{totalDeployments}</p>
                <p className="text-blue-400 text-sm mt-1 flex items-center">
                  <Zap className="w-4 h-4 mr-1" />
                  This month
                </p>
              </div>
              <div className="bg-blue-600/20 p-3 rounded-xl">
                <ExternalLink className="w-8 h-8 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Team Members</p>
                <p className="text-3xl font-bold text-white mt-1">1</p>
                <p className="text-gray-400 text-sm mt-1 flex items-center">
                  <Users className="w-4 h-4 mr-1" />
                  Just you
                </p>
              </div>
              <div className="bg-orange-600/20 p-3 rounded-xl">
                <Users className="w-8 h-8 text-orange-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Projects List */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700">
          <div className="p-6 border-b border-gray-700">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">Recent Projects</h2>
              {projects.length > 0 && (
                <Link
                  to="/new-project"
                  className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors"
                >
                  View all projects →
                </Link>
              )}
            </div>
          </div>
          
          {projects.length === 0 ? (
            <div className="p-12 text-center">
              <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Activity className="w-10 h-10 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Ready to deploy your first project?</h3>
              <p className="text-gray-400 mb-8 max-w-md mx-auto">
                Connect your GitHub repository and get your project live in seconds. 
                It's that simple!
              </p>
              <Link
                to="/new-project"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-all duration-200 inline-flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                <span>Create Your First Project</span>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-700">
              {projects.map((project) => (
                <div key={project.id} className="p-6 hover:bg-gray-800/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(project.status)}
                          <span className={`text-sm font-medium ${
                            project.status === 'active' ? 'text-green-400' :
                            project.status === 'building' ? 'text-blue-400' :
                            project.status === 'failed' ? 'text-red-400' :
                            'text-gray-400'
                          }`}>
                            {getStatusText(project.status)}
                          </span>
                        </div>
                        <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                          {project.framework}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-6 text-sm text-gray-400 mb-3">
                        <span className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>Last deployed {formatDistanceToNow(new Date(project.lastDeploy), { addSuffix: true })}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <ExternalLink className="w-4 h-4" />
                          <span>{project.deployments.length} deployments</span>
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <a
                          href={project.deploymentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-400 hover:text-purple-300 text-sm inline-flex items-center space-x-1 bg-purple-600/10 px-3 py-1 rounded-lg border border-purple-600/20 hover:border-purple-600/40 transition-colors"
                        >
                          <span>{project.deploymentUrl}</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 ml-6">
                      <Link
                        to={`/project/${project.id}`}
                        className="text-gray-300 hover:text-white transition-colors px-4 py-2 rounded-lg border border-gray-600 hover:border-gray-500 bg-gray-800 hover:bg-gray-700"
                      >
                        View Details
                      </Link>
                      <button
                        onClick={() => handleRedeploy(project.id)}
                        disabled={project.status === 'building'}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-all duration-200 font-medium"
                      >
                        {project.status === 'building' ? (
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            <span>Building...</span>
                          </div>
                        ) : (
                          'Redeploy'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;