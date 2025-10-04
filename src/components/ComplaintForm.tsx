import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  DocumentArrowUpIcon,
  XMarkIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import { User } from '../types';

interface ComplaintFormProps {
  currentUser: User;
}

interface FormData {
  title: string;
  category: string;
  description: string;
  merchantName: string;
  transactionAmount: string;
  transactionDate: string;
  priority: string;
  preferredResolution: string;
}

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
}

export default function ComplaintForm({ currentUser }: ComplaintFormProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    title: '',
    category: '',
    description: '',
    merchantName: '',
    transactionAmount: '',
    transactionDate: '',
    priority: 'medium',
    preferredResolution: ''
  });
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const categories = [
    { value: 'defective_product', label: 'Defective Product' },
    { value: 'refund', label: 'Refund Issues' },
    { value: 'delayed_service', label: 'Delayed Service' },
    { value: 'billing', label: 'Billing Problems' },
    { value: 'warranty', label: 'Warranty Claims' },
    { value: 'other', label: 'Other' }
  ];

  const priorities = [
    { value: 'low', label: 'Low', description: 'Minor inconvenience' },
    { value: 'medium', label: 'Medium', description: 'Moderate impact' },
    { value: 'high', label: 'High', description: 'Significant impact' },
    { value: 'critical', label: 'Critical', description: 'Severe impact' }
  ];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (selectedFiles) {
      const newFiles: UploadedFile[] = Array.from(selectedFiles).map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type,
        size: file.size
      }));
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const generatePrediction = () => {
    // Mock AI prediction based on form data
    const predictions = {
      defective_product: {
        outcome: 'favorable',
        confidence: 78,
        estimatedDuration: '2-4 weeks',
        factors: ['Strong warranty laws', 'Clear defect documentation', 'Consumer-friendly jurisdiction'],
        recommendations: ['Gather service records', 'Document defect with photos', 'Keep all receipts']
      },
      refund: {
        outcome: 'favorable',
        confidence: 85,
        estimatedDuration: '1-3 weeks',
        factors: ['Clear refund policy violation', 'Good documentation', 'Strong consumer rights'],
        recommendations: ['Reference original purchase terms', 'Document all interactions', 'Consider chargeback']
      },
      delayed_service: {
        outcome: 'partial',
        confidence: 65,
        estimatedDuration: '2-5 weeks',
        factors: ['Service delay documented', 'Terms may have delays clause', 'Compensation possible'],
        recommendations: ['Document timeline', 'Calculate losses', 'Negotiate compensation']
      }
    };

    const categoryPrediction = predictions[formData.category as keyof typeof predictions] || {
      outcome: 'favorable',
      confidence: 70,
      estimatedDuration: '2-4 weeks',
      factors: ['Good documentation', 'Clear case details'],
      recommendations: ['Prepare supporting documents', 'Follow up regularly']
    };

    setPrediction(categoryPrediction);
  };

  const handleNext = () => {
    if (step === 2) {
      generatePrediction();
    }
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate complaint ID
    const complaintId = `CPL-2024-${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
    
    setIsSubmitting(false);
    
    // Navigate to complaint details with success message
    navigate(`/complaint/${complaintId}`, { 
      state: { 
        isNew: true, 
        formData,
        files,
        prediction 
      } 
    });
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.title && formData.category && formData.description;
      case 2:
        return formData.merchantName && formData.transactionDate;
      case 3:
        return true;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="lg:pl-72">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">File a Complaint</h1>
          <p className="mt-1 text-sm text-gray-500">
            Our AI will guide you through the process and predict your case outcome
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((stepNum) => (
              <div
                key={stepNum}
                className={`flex items-center ${stepNum < 4 ? 'flex-1' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    stepNum < step
                      ? 'bg-primary-600 text-white'
                      : stepNum === step
                      ? 'bg-primary-100 text-primary-600 ring-2 ring-primary-600'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {stepNum < step ? (
                    <CheckCircleIcon className="w-5 h-5" />
                  ) : (
                    stepNum
                  )}
                </div>
                {stepNum < 4 && (
                  <div
                    className={`flex-1 h-1 mx-4 ${
                      stepNum < step ? 'bg-primary-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-gray-500">Basic Info</span>
            <span className="text-xs text-gray-500">Details</span>
            <span className="text-xs text-gray-500">Documents</span>
            <span className="text-xs text-gray-500">Review</span>
          </div>
        </div>

        {/* Form Steps */}
        <div className="card">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Complaint Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="input-field"
                  placeholder="Brief summary of your issue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="input-field"
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className="input-field"
                  placeholder="Provide detailed description of your issue..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {priorities.map((priority) => (
                    <label
                      key={priority.value}
                      className={`flex flex-col p-3 border rounded-lg cursor-pointer transition-colors ${
                        formData.priority === priority.value
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        value={priority.value}
                        checked={formData.priority === priority.value}
                        onChange={(e) => handleInputChange('priority', e.target.value)}
                        className="sr-only"
                      />
                      <span className="font-medium text-sm">{priority.label}</span>
                      <span className="text-xs text-gray-500 mt-1">{priority.description}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Transaction Details</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Merchant/Service Provider Name *
                </label>
                <input
                  type="text"
                  value={formData.merchantName}
                  onChange={(e) => handleInputChange('merchantName', e.target.value)}
                  className="input-field"
                  placeholder="Name of the business or service provider"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction Amount
                  </label>
                  <input
                    type="number"
                    value={formData.transactionAmount}
                    onChange={(e) => handleInputChange('transactionAmount', e.target.value)}
                    className="input-field"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction Date *
                  </label>
                  <input
                    type="date"
                    value={formData.transactionDate}
                    onChange={(e) => handleInputChange('transactionDate', e.target.value)}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Resolution
                </label>
                <textarea
                  value={formData.preferredResolution}
                  onChange={(e) => handleInputChange('preferredResolution', e.target.value)}
                  rows={3}
                  className="input-field"
                  placeholder="What outcome are you seeking? (refund, replacement, compensation, etc.)"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Supporting Documents</h2>
              <p className="text-sm text-gray-600">
                Upload any relevant documents such as receipts, warranties, contracts, or correspondence.
              </p>

              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                <div className="text-center">
                  <DocumentArrowUpIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4">
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <span className="mt-2 block text-sm font-medium text-gray-900">
                        Click to upload files
                      </span>
                      <span className="mt-1 block text-sm text-gray-500">
                        PDF, JPG, PNG up to 10MB each
                      </span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                        className="sr-only"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {files.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-gray-900">Uploaded Files</h3>
                  {files.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <DocumentArrowUpIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFile(file.id)}
                        className="p-1 text-gray-400 hover:text-red-500"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-900">Review & AI Prediction</h2>

              {/* AI Prediction */}
              {prediction && (
                <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <InformationCircleIcon className="h-6 w-6 text-primary-600 mr-2" />
                    <h3 className="text-lg font-semibold text-primary-900">AI Case Analysis</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        prediction.outcome === 'favorable' ? 'bg-success-100 text-success-800' :
                        prediction.outcome === 'partial' ? 'bg-warning-100 text-warning-800' :
                        'bg-error-100 text-error-800'
                      }`}>
                        {prediction.outcome === 'favorable' ? 'Favorable' :
                         prediction.outcome === 'partial' ? 'Partial Success' : 'Challenging'}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">Predicted Outcome</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{prediction.confidence}%</div>
                      <p className="text-xs text-gray-600">Confidence Level</p>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-900">{prediction.estimatedDuration}</div>
                      <p className="text-xs text-gray-600">Est. Duration</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Favorable Factors</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {prediction.factors.map((factor: string, index: number) => (
                          <li key={index} className="flex items-start">
                            <CheckCircleIcon className="h-4 w-4 text-success-500 mr-2 mt-0.5 flex-shrink-0" />
                            {factor}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Recommendations</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {prediction.recommendations.map((rec: string, index: number) => (
                          <li key={index} className="flex items-start">
                            <ExclamationTriangleIcon className="h-4 w-4 text-warning-500 mr-2 mt-0.5 flex-shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Summary */}
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900">Complaint Summary</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div>
                    <span className="font-medium text-gray-700">Title:</span>
                    <span className="ml-2 text-gray-900">{formData.title}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Category:</span>
                    <span className="ml-2 text-gray-900">
                      {categories.find(c => c.value === formData.category)?.label}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Merchant:</span>
                    <span className="ml-2 text-gray-900">{formData.merchantName}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Amount:</span>
                    <span className="ml-2 text-gray-900">${formData.transactionAmount}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Documents:</span>
                    <span className="ml-2 text-gray-900">{files.length} files attached</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={step === 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {step < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </div>
                ) : (
                  'Submit Complaint'
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}