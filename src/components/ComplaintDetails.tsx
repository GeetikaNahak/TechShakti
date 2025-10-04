import React, { useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  DocumentTextIcon,
  CalendarIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  SparklesIcon,
  DocumentArrowDownIcon
} from '@heroicons/react/24/outline';
import { User, Complaint, TimelineEvent } from '../types';
import { getComplaintById } from '../data/mockData';

interface ComplaintDetailsProps {
  currentUser: User;
}

export default function ComplaintDetails({ currentUser }: ComplaintDetailsProps) {
  const { id } = useParams();
  const location = useLocation();
  const [newComment, setNewComment] = useState('');
  const [activeTab, setActiveTab] = useState('details');

  // Get complaint data (either from route state for new complaints or from mock data)
  const complaint = location.state?.isNew 
    ? {
        id: id!,
        ...location.state.formData,
        status: 'submitted' as const,
        priority: location.state.formData.priority as 'low' | 'medium' | 'high' | 'critical',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        userId: currentUser.id,
        documents: location.state.files || [],
        timeline: [
          {
            id: 'tl1',
            timestamp: new Date().toISOString(),
            type: 'status_change' as const,
            description: 'Complaint submitted successfully',
            actor: currentUser.name
          }
        ],
        prediction: location.state.prediction,
        estimatedResolution: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        tags: []
      }
    : getComplaintById(id!);

  if (!complaint) {
    return (
      <div className="lg:pl-72">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">Complaint Not Found</h2>
            <p className="mt-2 text-gray-600">The complaint you're looking for doesn't exist.</p>
            <Link to="/track-complaints" className="mt-4 btn-primary">
              Back to Complaints
            </Link>
          </div>
        </div>
      </div>
    );
  }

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

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'status_change':
        return CheckCircleIcon;
      case 'comment':
        return ChatBubbleLeftRightIcon;
      case 'document_upload':
        return DocumentTextIcon;
      case 'assignment':
        return UserIcon;
      default:
        return ClockIcon;
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const newTimelineEvent: TimelineEvent = {
      id: `tl${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: 'comment',
      description: newComment,
      actor: currentUser.name
    };

    // In a real app, this would update the backend
    complaint.timeline.push(newTimelineEvent);
    setNewComment('');
  };

  return (
    <div className="lg:pl-72">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Message for New Complaints */}
        {location.state?.isNew && (
          <div className="mb-6 bg-success-50 border border-success-200 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircleIcon className="h-6 w-6 text-success-600 mr-3" />
              <div>
                <h3 className="text-sm font-semibold text-success-800">
                  Complaint Submitted Successfully!
                </h3>
                <p className="text-sm text-success-700 mt-1">
                  Your complaint has been submitted and assigned ID: <strong>{complaint.id}</strong>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Link 
              to="/track-complaints" 
              className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeftIcon className="h-5 w-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{complaint.title}</h1>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-sm text-gray-500">ID: {complaint.id}</span>
                <span className={getStatusBadge(complaint.status)}>
                  {complaint.status.replace('_', ' ')}
                </span>
                <span className={getPriorityBadge(complaint.priority)}>
                  {complaint.priority} priority
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'details', name: 'Details', icon: DocumentTextIcon },
                { id: 'timeline', name: 'Timeline', icon: ClockIcon },
                { id: 'prediction', name: 'AI Prediction', icon: SparklesIcon },
                { id: 'documents', name: 'Documents', icon: DocumentArrowDownIcon }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'details' && (
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Complaint Details</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <p className="text-gray-900 bg-gray-50 p-4 rounded-lg">
                      {complaint.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <p className="text-gray-900 capitalize">
                        {complaint.category.replace('_', ' ')}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Created Date
                      </label>
                      <p className="text-gray-900">
                        {new Date(complaint.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  {complaint.preferredResolution && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Resolution
                      </label>
                      <p className="text-gray-900 bg-gray-50 p-4 rounded-lg">
                        {complaint.preferredResolution}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Case Timeline</h2>
                
                <div className="space-y-4">
                  {complaint.timeline.map((event, index) => {
                    const Icon = getTimelineIcon(event.type);
                    return (
                      <div key={event.id} className="flex">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-8 h-8 bg-primary-100 rounded-full">
                            <Icon className="w-4 h-4 text-primary-600" />
                          </div>
                          {index < complaint.timeline.length - 1 && (
                            <div className="w-px h-8 bg-gray-200 mx-auto mt-2" />
                          )}
                        </div>
                        <div className="ml-4 pb-8">
                          <p className="text-sm font-medium text-gray-900">
                            {event.description}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {event.actor} • {new Date(event.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Add Comment */}
                {(currentUser.role === 'admin' || currentUser.role === 'legal') && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-medium text-gray-900 mb-3">Add Update</h3>
                    <div className="flex space-x-3">
                      <div className="flex-1">
                        <textarea
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Add an update or comment..."
                          className="input-field"
                          rows={2}
                        />
                      </div>
                      <button
                        onClick={handleAddComment}
                        disabled={!newComment.trim()}
                        className="self-end btn-primary disabled:opacity-50"
                      >
                        <PaperAirplaneIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'prediction' && complaint.prediction && (
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">AI Case Prediction</h2>
                
                <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                        complaint.prediction.outcome === 'favorable' ? 'bg-success-100 text-success-800' :
                        complaint.prediction.outcome === 'partial' ? 'bg-warning-100 text-warning-800' :
                        'bg-error-100 text-error-800'
                      }`}>
                        {complaint.prediction.outcome === 'favorable' ? 'Favorable' :
                         complaint.prediction.outcome === 'partial' ? 'Partial Success' : 'Challenging'}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">Predicted Outcome</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary-600">
                        {complaint.prediction.confidence}%
                      </div>
                      <p className="text-sm text-gray-600 mt-2">Confidence Level</p>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-semibold text-gray-900">
                        {complaint.prediction.estimatedDuration}
                      </div>
                      <p className="text-sm text-gray-600 mt-2">Est. Duration</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Favorable Factors</h4>
                      <ul className="space-y-2">
                        {complaint.prediction.factors.map((factor, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircleIcon className="h-5 w-5 text-success-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{factor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Recommendations</h4>
                      <ul className="space-y-2">
                        {complaint.prediction.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start">
                            <ExclamationTriangleIcon className="h-5 w-5 text-warning-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {complaint.prediction.similarCases && (
                    <div className="mt-6 pt-6 border-t border-primary-200">
                      <p className="text-sm text-primary-700">
                        <strong>Similar Cases:</strong> Based on analysis of {complaint.prediction.similarCases} similar cases in our database
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="card">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Supporting Documents</h2>
                
                {complaint.documents.length > 0 ? (
                  <div className="space-y-3">
                    {complaint.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <DocumentTextIcon className="h-6 w-6 text-gray-400" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                            <p className="text-xs text-gray-500">
                              {doc.type} • Uploaded {new Date(doc.uploadedAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <button className="btn-secondary text-sm">
                          <DocumentArrowDownIcon className="w-4 h-4 mr-1" />
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-4 text-sm text-gray-500">No documents uploaded</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full btn-primary text-sm">
                  <ChatBubbleLeftRightIcon className="w-4 h-4 mr-2" />
                  Get AI Help
                </button>
                <button className="w-full btn-secondary text-sm">
                  <DocumentTextIcon className="w-4 h-4 mr-2" />
                  Generate Report
                </button>
                <button className="w-full btn-secondary text-sm">
                  <PaperAirplaneIcon className="w-4 h-4 mr-2" />
                  Send Update
                </button>
              </div>
            </div>

            {/* Case Summary */}
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Case Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className={getStatusBadge(complaint.status)}>
                    {complaint.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Priority:</span>
                  <span className={getPriorityBadge(complaint.priority)}>
                    {complaint.priority}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Created:</span>
                  <span className="text-gray-900">
                    {new Date(complaint.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Last Update:</span>
                  <span className="text-gray-900">
                    {new Date(complaint.updatedAt).toLocaleDateString()}
                  </span>
                </div>
                {complaint.estimatedResolution && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Est. Resolution:</span>
                    <span className="text-gray-900">
                      {new Date(complaint.estimatedResolution).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Progress</h3>
              <div className="space-y-3">
                {['submitted', 'under_review', 'investigating', 'resolved'].map((status, index) => {
                  const isCompleted = ['submitted', 'under_review', 'investigating', 'resolved'].indexOf(complaint.status) >= index;
                  const isCurrent = complaint.status === status;
                  
                  return (
                    <div key={status} className="flex items-center">
                      <div
                        className={`w-4 h-4 rounded-full mr-3 ${
                          isCompleted
                            ? 'bg-primary-600'
                            : isCurrent
                            ? 'bg-primary-200 ring-2 ring-primary-600'
                            : 'bg-gray-200'
                        }`}
                      />
                      <span
                        className={`text-sm capitalize ${
                          isCompleted || isCurrent ? 'text-gray-900 font-medium' : 'text-gray-500'
                        }`}
                      >
                        {status.replace('_', ' ')}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}