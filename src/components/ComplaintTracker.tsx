import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  CalendarIcon,
  UserIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { User, Complaint } from '../types';
import { mockComplaints, getComplaintsByUser } from '../data/mockData';

interface ComplaintTrackerProps {
  currentUser: User;
}

export default function ComplaintTracker({ currentUser }: ComplaintTrackerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  
  // Get complaints based on user role
  const allComplaints = currentUser.role === 'consumer' 
    ? getComplaintsByUser(currentUser.id)
    : mockComplaints;

  // Filter and sort complaints
  const filteredComplaints = allComplaints
    .filter(complaint => {
      const matchesSearch = complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           complaint.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           complaint.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || complaint.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || complaint.category === categoryFilter;
      
      return matchesSearch && matchesStatus && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'createdAt':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'updatedAt':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case 'priority':
          const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

  const getStatusBadge = (status: string) => {
    const badges = {
      draft: 'badge-info',
      submitted: 'badge-info',
      under_review: 'badge-warning',
      investigating: 'badge-warning',
      resolved: 'badge-success',
      closed: 'badge-error'
    };
    return badges[status as keyof typeof badges] || 'badge-info';
  };

  const getPriorityBadge = (priority: string) => {
    const badges = {
      low: 'badge-info',
      medium: 'badge-warning',
      high: 'badge-error',
      critical: 'badge-error'
    };
    return badges[priority as keyof typeof badges] || 'badge-info';
  };

  const getCategoryIcon = (category: string) => {
    // Return appropriate icon based on category
    return TagIcon;
  };

  return (
    <div className="lg:pl-72">
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="sm:flex sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {currentUser.role === 'consumer' ? 'My Complaints' : 'All Complaints'}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Track the status and progress of complaints
            </p>
          </div>
          {currentUser.role === 'consumer' && (
            <div className="mt-4 sm:mt-0">
              <Link to="/file-complaint" className="btn-primary">
                File New Complaint
              </Link>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search complaints..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 input-field"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-field"
              >
                <option value="all">All Statuses</option>
                <option value="draft">Draft</option>
                <option value="submitted">Submitted</option>
                <option value="under_review">Under Review</option>
                <option value="investigating">Investigating</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field"
              >
                <option value="createdAt">Newest First</option>
                <option value="updatedAt">Recently Updated</option>
                <option value="priority">Priority</option>
                <option value="title">Title A-Z</option>
              </select>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                categoryFilter === 'all'
                  ? 'bg-primary-100 text-primary-800'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Categories
            </button>
            {['defective_product', 'refund', 'delayed_service', 'billing', 'warranty', 'other'].map(category => (
              <button
                key={category}
                onClick={() => setCategoryFilter(category)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  categoryFilter === category
                    ? 'bg-primary-100 text-primary-800'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing {filteredComplaints.length} of {allComplaints.length} complaints
          </p>
        </div>

        {/* Complaints List */}
        <div className="space-y-4">
          {filteredComplaints.length === 0 ? (
            <div className="card text-center py-12">
              <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-sm font-semibold text-gray-900">No complaints found</h3>
              <p className="mt-2 text-sm text-gray-500">
                {searchQuery || statusFilter !== 'all' || categoryFilter !== 'all'
                  ? 'Try adjusting your search criteria.'
                  : currentUser.role === 'consumer'
                  ? 'You haven\'t filed any complaints yet.'
                  : 'No complaints in the system.'}
              </p>
              {currentUser.role === 'consumer' && !searchQuery && statusFilter === 'all' && categoryFilter === 'all' && (
                <Link to="/file-complaint" className="mt-4 btn-primary">
                  File Your First Complaint
                </Link>
              )}
            </div>
          ) : (
            filteredComplaints.map((complaint) => (
              <div key={complaint.id} className="card hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {complaint.title}
                      </h3>
                      <span className={`${getStatusBadge(complaint.status)} flex-shrink-0`}>
                        {complaint.status.replace('_', ' ')}
                      </span>
                      <span className={`${getPriorityBadge(complaint.priority)} flex-shrink-0`}>
                        {complaint.priority}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {complaint.description}
                    </p>

                    <div className="flex items-center space-x-6 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <TagIcon className="h-4 w-4" />
                        <span className="capitalize">{complaint.category.replace('_', ' ')}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <CalendarIcon className="h-4 w-4" />
                        <span>Created {new Date(complaint.createdAt).toLocaleDateString()}</span>
                      </div>
                      {currentUser.role !== 'consumer' && (
                        <div className="flex items-center space-x-1">
                          <UserIcon className="h-4 w-4" />
                          <span>User {complaint.userId}</span>
                        </div>
                      )}
                    </div>

                    {/* AI Prediction */}
                    {complaint.prediction && (
                      <div className="mt-3 p-3 bg-primary-50 rounded-lg">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3 text-sm">
                            <span className="font-medium text-primary-900">AI Prediction:</span>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              complaint.prediction.outcome === 'favorable' ? 'bg-success-100 text-success-800' :
                              complaint.prediction.outcome === 'partial' ? 'bg-warning-100 text-warning-800' :
                              'bg-error-100 text-error-800'
                            }`}>
                              {complaint.prediction.confidence}% {complaint.prediction.outcome}
                            </span>
                            <span className="text-primary-700">
                              Est. {complaint.prediction.estimatedDuration}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-3 ml-4">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{complaint.id}</p>
                      <p className="text-xs text-gray-500">
                        Updated {new Date(complaint.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Link 
                      to={`/complaint/${complaint.id}`}
                      className="p-2 text-primary-600 hover:text-primary-800 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}