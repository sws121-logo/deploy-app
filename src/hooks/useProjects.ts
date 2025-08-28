import { useState, useEffect } from 'react';
import { Project, Repository, Deployment, BuildLog } from '../types';

const mockRepositories: Repository[] = [
  {
    id: '1',
    name: 'my-react-app',
    fullName: 'johndoe/my-react-app',
    description: 'A modern React application with TypeScript and Tailwind CSS',
    private: false,
    defaultBranch: 'main',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'portfolio-site',
    fullName: 'johndoe/portfolio-site',
    description: 'Personal portfolio website built with Next.js',
    private: false,
    defaultBranch: 'main',
    updatedAt: '2024-01-14T15:45:00Z'
  },
  {
    id: '3',
    name: 'nextjs-blog',
    fullName: 'johndoe/nextjs-blog',
    description: 'Blog built with Next.js and MDX for content management',
    private: true,
    defaultBranch: 'main',
    updatedAt: '2024-01-13T09:20:00Z'
  },
  {
    id: '4',
    name: 'vue-dashboard',
    fullName: 'johndoe/vue-dashboard',
    description: 'Admin dashboard built with Vue.js and Chart.js',
    private: false,
    defaultBranch: 'main',
    updatedAt: '2024-01-12T14:30:00Z'
  },
  {
    id: '5',
    name: 'static-landing',
    fullName: 'johndoe/static-landing',
    description: 'Static landing page with vanilla HTML, CSS, and JavaScript',
    private: false,
    defaultBranch: 'main',
    updatedAt: '2024-01-11T11:15:00Z'
  },
  {
    id: '6',
    name: 'e-commerce-app',
    fullName: 'johndoe/e-commerce-app',
    description: 'Full-stack e-commerce application with React and Node.js',
    private: true,
    defaultBranch: 'main',
    updatedAt: '2024-01-10T16:20:00Z'
  }
];

const generateBuildLogs = (framework: string): BuildLog[] => {
  const baseLogs = [
    { id: '1', timestamp: new Date().toISOString(), level: 'info', message: '🚀 Starting deployment process...' },
    { id: '2', timestamp: new Date(Date.now() + 1000).toISOString(), level: 'info', message: '📦 Cloning repository from GitHub...' },
    { id: '3', timestamp: new Date(Date.now() + 2000).toISOString(), level: 'success', message: '✅ Repository cloned successfully' },
    { id: '4', timestamp: new Date(Date.now() + 3000).toISOString(), level: 'info', message: '📋 Installing dependencies...' },
    { id: '5', timestamp: new Date(Date.now() + 5000).toISOString(), level: 'info', message: 'npm install completed successfully' },
  ];

  const frameworkSpecificLogs = {
    'React': [
      { id: '6', timestamp: new Date(Date.now() + 6000).toISOString(), level: 'info', message: '⚛️ Detected React application' },
      { id: '7', timestamp: new Date(Date.now() + 7000).toISOString(), level: 'info', message: '🔨 Running build command: npm run build' },
      { id: '8', timestamp: new Date(Date.now() + 10000).toISOString(), level: 'info', message: '📦 Creating optimized production build...' },
      { id: '9', timestamp: new Date(Date.now() + 12000).toISOString(), level: 'success', message: '✅ React build completed successfully' },
    ],
    'Next.js': [
      { id: '6', timestamp: new Date(Date.now() + 6000).toISOString(), level: 'info', message: '▲ Detected Next.js application' },
      { id: '7', timestamp: new Date(Date.now() + 7000).toISOString(), level: 'info', message: '🔨 Running build command: npm run build' },
      { id: '8', timestamp: new Date(Date.now() + 10000).toISOString(), level: 'info', message: '📦 Creating optimized production build...' },
      { id: '9', timestamp: new Date(Date.now() + 12000).toISOString(), level: 'success', message: '✅ Next.js build completed successfully' },
    ],
    'Vue.js': [
      { id: '6', timestamp: new Date(Date.now() + 6000).toISOString(), level: 'info', message: '💚 Detected Vue.js application' },
      { id: '7', timestamp: new Date(Date.now() + 7000).toISOString(), level: 'info', message: '🔨 Running build command: npm run build' },
      { id: '8', timestamp: new Date(Date.now() + 10000).toISOString(), level: 'info', message: '📦 Creating optimized production build...' },
      { id: '9', timestamp: new Date(Date.now() + 12000).toISOString(), level: 'success', message: '✅ Vue.js build completed successfully' },
    ],
    'Static Site': [
      { id: '6', timestamp: new Date(Date.now() + 6000).toISOString(), level: 'info', message: '📄 Detected static site' },
      { id: '7', timestamp: new Date(Date.now() + 7000).toISOString(), level: 'info', message: '🔨 Processing static files...' },
      { id: '8', timestamp: new Date(Date.now() + 9000).toISOString(), level: 'success', message: '✅ Static files processed successfully' },
    ]
  };

  const endLogs = [
    { id: '10', timestamp: new Date(Date.now() + 13000).toISOString(), level: 'info', message: '🌐 Deploying to global CDN...' },
    { id: '11', timestamp: new Date(Date.now() + 14000).toISOString(), level: 'info', message: '🔒 Configuring HTTPS certificate...' },
    { id: '12', timestamp: new Date(Date.now() + 15000).toISOString(), level: 'success', message: '🎉 Deployment successful! Site is live and ready to share.' }
  ];

  return [
    ...baseLogs,
    ...(frameworkSpecificLogs[framework as keyof typeof frameworkSpecificLogs] || frameworkSpecificLogs['Static Site']),
    ...endLogs
  ];
};

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load projects from localStorage
    const savedProjects = localStorage.getItem('deployfast_projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  const saveProjects = (updatedProjects: Project[]) => {
    localStorage.setItem('deployfast_projects', JSON.stringify(updatedProjects));
    setProjects(updatedProjects);
  };

  const fetchRepositories = async () => {
    setLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    setRepositories(mockRepositories);
    setLoading(false);
  };

  const createProject = async (repository: Repository, settings: any): Promise<Project> => {
    const projectId = Date.now().toString();
    const deploymentUrl = `https://${repository.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Math.random().toString(36).substr(2, 6)}.deployfast.app`;
    
    const newProject: Project = {
      id: projectId,
      name: repository.name,
      repository,
      framework: settings.framework || 'React',
      buildCommand: settings.buildCommand || 'npm run build',
      outputDirectory: settings.outputDirectory || 'dist',
      deploymentUrl,
      status: 'building',
      lastDeploy: new Date().toISOString(),
      deployments: []
    };

    const updatedProjects = [...projects, newProject];
    saveProjects(updatedProjects);

    // Start initial deployment
    setTimeout(() => {
      deployProject(projectId);
    }, 1000);

    return newProject;
  };

  const deployProject = async (projectId: string): Promise<Deployment> => {
    const project = projects.find(p => p.id === projectId);
    if (!project) throw new Error('Project not found');

    const deploymentId = Date.now().toString();
    const deployment: Deployment = {
      id: deploymentId,
      projectId,
      status: 'building',
      branch: 'main',
      commit: Math.random().toString(36).substr(2, 8),
      message: 'Update components and styling',
      createdAt: new Date().toISOString(),
      url: `https://deploy-${Math.random().toString(36).substr(2, 6)}.deployfast.app`,
      logs: []
    };

    // Update project status to building
    let updatedProjects = projects.map(p => 
      p.id === projectId 
        ? { 
            ...p, 
            status: 'building' as const,
            deployments: [deployment, ...p.deployments]
          }
        : p
    );
    saveProjects(updatedProjects);

    // Simulate build process with logs
    const logs = generateBuildLogs(project.framework);
    let logIndex = 0;
    
    const addLog = () => {
      if (logIndex < logs.length) {
        const log = logs[logIndex];
        updatedProjects = updatedProjects.map(project => 
          project.id === projectId 
            ? {
                ...project,
                deployments: project.deployments.map(dep => 
                  dep.id === deploymentId 
                    ? { ...dep, logs: [...dep.logs, log] }
                    : dep
                )
              }
            : project
        );
        saveProjects(updatedProjects);
        logIndex++;
        setTimeout(addLog, 1000 + Math.random() * 500); // Variable delay for realism
      } else {
        // Complete deployment
        updatedProjects = updatedProjects.map(project => 
          project.id === projectId 
            ? {
                ...project,
                status: 'active' as const,
                lastDeploy: new Date().toISOString(),
                deployments: project.deployments.map(dep => 
                  dep.id === deploymentId 
                    ? { 
                        ...dep, 
                        status: 'ready' as const,
                        completedAt: new Date().toISOString(),
                        buildTime: 15000 + Math.random() * 10000
                      }
                    : dep
                )
              }
            : project
        );
        saveProjects(updatedProjects);
      }
    };

    setTimeout(addLog, 1000);

    return deployment;
  };

  const deleteProject = async (projectId: string): Promise<void> => {
    const updatedProjects = projects.filter(p => p.id !== projectId);
    saveProjects(updatedProjects);
  };

  return {
    projects,
    repositories,
    loading,
    fetchRepositories,
    createProject,
    deployProject,
    deleteProject
  };
};