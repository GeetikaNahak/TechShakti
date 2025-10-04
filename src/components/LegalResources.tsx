import React, { useState } from 'react';
import { 
  MagnifyingGlassIcon,
  DocumentTextIcon,
  BookOpenIcon,
  ScaleIcon,
  DocumentArrowDownIcon,
  CalendarIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import { User, LegalResource } from '../types';
import { mockLegalResources } from '../data/mockData';

interface LegalResourcesProps {
  currentUser: User;
}

export default function LegalResources({ currentUser }: LegalResourcesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  // Extended mock data for better demonstration
  const allResources: LegalResource[] = [
    ...mockLegalResources,
    {
      id: 'lr4',
      title: 'E-commerce Return Policy Rights',
      type: 'law',
      category: 'Online Shopping',
      description: 'Understanding your rights when returning products purchased online',
      lastUpdated: '2024-01-12T00:00:00Z'
    },
    {
      id: 'lr5',
      title: 'Airline Passenger Rights Checklist',
      type: 'template',
      category: 'Travel',
      description: 'Comprehensive checklist for claiming compensation for flight delays and cancellations',
      lastUpdated: '2024-01-14T00:00:00Z'
    },
    {
      id: 'lr6',
      title: 'Warranty Claim Letter Template',
      type: 'template',
      category: 'Product Issues',
      description: 'Professional template for warranty claim letters',
      lastUpdated: '2024-01-16T00:00:00Z'
    },
    {
      id: 'lr7',
      title: 'Consumer Court Filing Process',
      type: 'guide',
      category: 'Legal Process',
      description: 'Step-by-step guide to filing complaints in consumer court',
      lastUpdated: '2024-01-18T00:00:00Z'
    },
    {
      id: 'lr8',
      title: 'Recent Consumer Protection Judgments',
      type: 'precedent',
      category: 'Case Law',
      description: 'Collection of recent landmark consumer protection cases',
      lastUpdated: '2024-01-20T00:00:00Z'
    }
  ];

  const filteredResources = allResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || resource.category === categoryFilter;
    const matchesType = typeFilter === 'all' || resource.type === typeFilter;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'template':
        return DocumentTextIcon;
      case 'guide':
        return BookOpenIcon;
      case 'law':
        return ScaleIcon;
      case 'precedent':
        return ScaleIcon;
      default:
        return DocumentTextIcon;
    }
  };

  const getTypeBadge = (type: string) => {
    const badges = {
      template: 'badge-info',
      guide: 'badge-success',
      law: 'badge-warning',
      precedent: 'badge-error'
    };
    return badges[type as keyof typeof badges] || 'badge-info';
  };

  const categories = [...new Set(allResources.map(r => r.category))];

  return (
    <div className="lg:pl-72">
      <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Legal Resources</h1>
          <p className="mt-1 text-sm text-gray-500">
            Access templates, guides, laws, and precedents to strengthen your consumer protection case
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          {[
            { name: 'Templates', count: allResources.filter(r => r.type === 'template').length, icon: DocumentTextIcon },
            { name: 'Guides', count: allResources.filter(r => r.type === 'guide').length, icon: BookOpenIcon },
            { name: 'Laws', count: allResources.filter(r => r.type === 'law').length, icon: ScaleIcon },
            { name: 'Precedents', count: allResources.filter(r => r.type === 'precedent').length, icon: ScaleIcon }
          ].map((stat) => (
            <div key={stat.name} className="card text-center">
              <div className="flex items-center justify-center mb-2">
                <stat.icon className="h-6 w-6 text-primary-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.count}</div>
              <div className="text-sm text-gray-500">{stat.name}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Search */}
            <div className="lg:col-span-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 input-field"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="input-field"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="input-field"
              >
                <option value="all">All Types</option>
                <option value="template">Templates</option>
                <option value="guide">Guides</option>
                <option value="law">Laws</option>
                <option value="precedent">Precedents</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing {filteredResources.length} of {allResources.length} resources
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredResources.length === 0 ? (
            <div className="col-span-2 card text-center py-12">
              <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-sm font-semibold text-gray-900">No resources found</h3>
              <p className="mt-2 text-sm text-gray-500">
                Try adjusting your search criteria or filters.
              </p>
            </div>
          ) : (
            filteredResources.map((resource) => {
              const Icon = getTypeIcon(resource.type);
              return (
                <div key={resource.id} className="card hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary-50 rounded-lg">
                        <Icon className="h-6 w-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{resource.title}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={getTypeBadge(resource.type)}>
                            {resource.type}
                          </span>
                          <span className="text-sm text-gray-500">•</span>
                          <span className="text-sm text-gray-500">{resource.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {resource.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      Updated {new Date(resource.lastUpdated).toLocaleDateString()}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="btn-secondary text-sm">
                        View
                      </button>
                      <button className="btn-primary text-sm">
                        <DocumentArrowDownIcon className="w-4 h-4 mr-1" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Popular Resources */}
        {currentUser.role === 'consumer' && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Popular This Week</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {allResources.slice(0, 3).map((resource, index) => {
                const Icon = getTypeIcon(resource.type);
                return (
                  <div key={resource.id} className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg p-4 border border-primary-200">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="flex items-center justify-center w-6 h-6 bg-primary-600 text-white text-xs font-bold rounded-full">
                        {index + 1}
                      </span>
                      <Icon className="h-5 w-5 text-primary-600" />
                    </div>
                    <h3 className="font-medium text-gray-900 text-sm mb-1">{resource.title}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2">{resource.description}</p>
                    <button className="mt-2 text-xs text-primary-600 hover:text-primary-800 font-medium">
                      View Resource →
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* AI Recommendations */}
        <div className="mt-12 card bg-gradient-to-r from-primary-50 to-success-50">
          <div className="flex items-center mb-4">
            <div className="p-2 bg-primary-100 rounded-lg mr-3">
              <BookOpenIcon className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
              <p className="text-sm text-gray-600">Based on your complaint history and current cases</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-primary-200">
              <h4 className="font-medium text-gray-900 mb-2">For Defective Product Claims</h4>
              <p className="text-sm text-gray-600 mb-3">
                Based on your smartphone complaint, these resources can strengthen your case.
              </p>
              <div className="space-y-2">
                <button className="w-full text-left text-sm text-primary-600 hover:text-primary-800 font-medium">
                  → Warranty Claim Letter Template
                </button>
                <button className="w-full text-left text-sm text-primary-600 hover:text-primary-800 font-medium">
                  → Consumer Protection Act Guide
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border border-success-200">
              <h4 className="font-medium text-gray-900 mb-2">Trending Resources</h4>
              <p className="text-sm text-gray-600 mb-3">
                Most accessed resources by users with similar cases.
              </p>
              <div className="space-y-2">
                <button className="w-full text-left text-sm text-success-600 hover:text-success-800 font-medium">
                  → Service Delay Compensation Guidelines
                </button>
                <button className="w-full text-left text-sm text-success-600 hover:text-success-800 font-medium">
                  → Consumer Court Filing Process
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}