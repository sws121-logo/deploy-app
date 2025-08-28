export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  githubUsername: string;
}

export interface Repository {
  id: string;
  name: string;
  fullName: string;
  description: string;
  private: boolean;
  defaultBranch: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  repository: Repository;
  framework: string;
  buildCommand: string;
  outputDirectory: string;
  deploymentUrl: string;
  status: 'active' | 'building' | 'failed' | 'inactive';
  lastDeploy: string;
  deployments: Deployment[];
}

export interface Deployment {
  id: string;
  projectId: string;
  status: 'building' | 'ready' | 'failed' | 'cancelled';
  branch: string;
  commit: string;
  message: string;
  createdAt: string;
  completedAt?: string;
  url: string;
  buildTime?: number;
  logs: BuildLog[];
}

export interface BuildLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
}