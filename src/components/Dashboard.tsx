import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ChartBarIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { User } from '../types';
import { mockDashboardStats, mockComplaints } from '../data/mockData';

interface DashboardProps {
  currentUser: User;
}

const monthlyData = [
  { month: 'Jan', complaints: 45, resolved: 42 },
  { month: 'Feb', complaints: 52, resolved: 48 },
  { month: 'Mar', complaints: 48, resolved: 45 },
  { month: 'Apr', complaints: 61, resolved: 58 },
  { month: 'May', complaints: 55, resolved: 52 },
  { month: 'Jun', complaints: 67, resolved: 63 }
];

const categoryData = [
  { name: 'Defective Products', value: 35, color: '#ef4444' },
  { name: 'Refunds', value: 28, color: '#f59e0b' },
  { name: 'Delayed Service', value: 22, color: '#3b82f6' },
  { name: 'Billing Issues', value: 15, color: '#10b981' }
];

const recentComplaints = mockComplaints.slice(0, 3);

export default function Dashboard({ currentUser }: DashboardProps) {
  const stats = mockDashboardStats;

  const getStatsForRole = () => {
    if (currentUser.role === 'consumer') {
      return [
        { name: 'My Complaints', value: '3', icon: DocumentTextIcon, color: 'text-primary-600', bg: 'bg-primary-50' },
        { name: 'Resolved', value: '1', icon: CheckCircleIcon, color: 'text-success-600', bg: 'bg-success-50' },
        { name: 'In Progress', value: '2', icon: ClockIcon, color: 'text-warning-600', bg: 'bg-warning-50' },
        { name: 'Avg. Resolution', value: '12 days', icon: ArrowTrendingUpIcon, color: 'text-primary-600', bg: 'bg-primary-50' }
      ];
    } else if (currentUser.role === 'admin') {
      return [
        { name: 'Total Complaints', value: stats.totalComplaints.toLocaleString(), icon: DocumentTextIcon, color: 'text-primary-600', bg: 'bg-primary-50' },
        { name: 'Active Cases', value: stats.activeComplaints.toString(), icon: ClockIcon, color: 'text-warning-600', bg: 'bg-warning-50' },
        { name: 'Resolved', value: stats.resolvedComplaints.toLocaleString(), icon: CheckCircleIcon, color: 'text-success-600', bg: 'bg-success-50' },
        { name: 'Success Rate', value: `${stats.successRate}%`, icon: ArrowTrendingUpIcon, color: 'text-success-600', bg: 'bg-success-50' }
      ];
    } else {
      return [
        { name: 'Assigned Cases', value: '12', icon: DocumentTextIcon, color: 'text-primary-600', bg: 'bg-primary-50' },
        { name: 'Pending Review', value: '5', icon: ExclamationTriangleIcon, color: 'text-warning-600', bg: 'bg-warning-50' },
        { name: 'Completed', value: '42', icon: CheckCircleIcon, color: 'text-success-600', bg: 'bg-success-50' },
        { name: 'Win Rate', value: '89%', icon: ArrowTrendingUpIcon, color: 'text-success-600', bg: 'bg-success-50' }
      ];
    }
  };

  const dashboardStats = getStatsForRole();

  return (
    <div className="lg:pl-72">
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            {currentUser.role === 'consumer' ? 'My Dashboard' : 
             currentUser.role === 'admin' ? 'Admin Dashboard' : 
             'Legal Dashboard'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {currentUser.role === 'consumer' ? 'Track your complaints and get AI-powered assistance' : 
             currentUser.role === 'admin' ? 'Manage complaints and monitor system performance' : 
             'Review assigned cases and provide legal expertise'}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat) => (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className={`flex-shrink-0 ${stat.bg} p-3 rounded-lg`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        {currentUser.role !== 'consumer' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Monthly Trends */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="complaints" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="New Complaints"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="resolved" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Resolved"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Category Distribution */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Complaint Categories</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Complaints */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {currentUser.role === 'consumer' ? 'My Recent Complaints' : 'Recent Complaints'}
              </h3>
              <Link 
                to="/track-complaints" 
                className="text-sm text-primary-600 hover:text-primary-800 font-medium"
              >
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {recentComplaints.map((complaint) => (
                <div key={complaint.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-shrink-0">
                    <DocumentTextIcon className="h-6 w-6 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {complaint.title}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      {complaint.id} • {new Date(complaint.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex-shrink-0 flex items-center space-x-2">
                    <span className={`badge-${
                      complaint.status === 'resolved' ? 'success' : 
                      complaint.status === 'under_review' || complaint.status === 'investigating' ? 'warning' : 
                      'info'
                    }`}>
                      {complaint.status.replace('_', ' ')}
                    </span>
                    <Link 
                      to={`/complaint/${complaint.id}`}
                      className="text-primary-600 hover:text-primary-800"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {currentUser.role === 'consumer' ? (
                <>
                  <Link 
                    to="/file-complaint" 
                    className="block w-full btn-primary text-center"
                  >
                    File New Complaint
                  </Link>
                  <Link 
                    to="/chat" 
                    className="block w-full btn-secondary text-center"
                  >
                    Get AI Help
                  </Link>
                  <Link 
                    to="/resources" 
                    className="block w-full btn-secondary text-center"
                  >
                    Legal Resources
                  </Link>
                </>
              ) : (
                <>
                  <button className="w-full btn-primary">
                    Review Pending Cases
                  </button>
                  <button className="w-full btn-secondary">
                    Generate Reports
                  </button>
                  <button className="w-full btn-secondary">
                    Update Policies
                  </button>
                </>
              )}
            </div>

            {/* AI Insights */}
            <div className="mt-6 p-4 bg-primary-50 rounded-lg">
              <h4 className="text-sm font-semibold text-primary-800 mb-2">AI Insights</h4>
              <p className="text-sm text-primary-700">
                {currentUser.role === 'consumer' 
                  ? "Your complaint about the defective smartphone has a 78% success probability based on similar cases."
                  : "Product defect complaints have increased 15% this month. Consider updating quality guidelines."
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}