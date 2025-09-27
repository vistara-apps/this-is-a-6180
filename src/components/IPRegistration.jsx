import React, { useState } from 'react';
import { 
  Upload, 
  FileImage, 
  Shield, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  ArrowLeft 
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function IPRegistration({ onNavigate }) {
  const [step, setStep] = useState('upload'); // upload, details, payment, confirm
  const [file, setFile] = useState(null);
  const [assetData, setAssetData] = useState({
    title: '',
    description: '',
    assetType: 'image'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [registrationHash, setRegistrationHash] = useState(null);
  const { createSession } = usePaymentContext();

  const handleFileUpload = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStep('details');
    }
  };

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    if (assetData.title && assetData.description) {
      setStep('payment');
    }
  };

  const handlePayment = async () => {
    try {
      setIsLoading(true);
      await createSession();
      // Simulate IP registration process
      setTimeout(() => {
        setRegistrationHash('0x' + Math.random().toString(16).substr(2, 64));
        setStep('confirm');
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      setIsLoading(false);
    }
  };

  const renderUploadStep = () => (
    <Card className="p-8">
      <div className="text-center">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Upload className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold mb-2">Upload Your IP Asset</h2>
        <p className="text-muted-foreground mb-6">
          Select the digital asset you want to register and protect
        </p>
        
        <div className="border-2 border-dashed border-border rounded-lg p-8 mb-4">
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept="image/*,.pdf,.txt,.doc,.docx"
            onChange={handleFileUpload}
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <FileImage className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">Choose a file to upload</p>
            <p className="text-sm text-muted-foreground">
              Support for images, documents, and text files
            </p>
          </label>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center">
            <Shield className="h-4 w-4 mr-2" />
            Secure Blockchain Storage
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            Immutable Timestamp
          </div>
        </div>
      </div>
    </Card>
  );

  const renderDetailsStep = () => (
    <Card className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Asset Details</h2>
      
      <div className="mb-6">
        <h3 className="font-medium mb-2">Selected File:</h3>
        <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
          <FileImage className="h-5 w-5 text-muted-foreground" />
          <span className="text-sm">{file?.name}</span>
          <span className="text-xs text-muted-foreground">
            ({(file?.size / 1024 / 1024).toFixed(2)} MB)
          </span>
        </div>
      </div>

      <form onSubmit={handleDetailsSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Asset Title *</label>
          <Input
            type="text"
            placeholder="Enter a descriptive title for your asset"
            value={assetData.title}
            onChange={(e) => setAssetData({ ...assetData, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description *</label>
          <textarea
            className="input min-h-[100px] resize-y"
            placeholder="Describe your asset and its significance"
            value={assetData.description}
            onChange={(e) => setAssetData({ ...assetData, description: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Asset Type</label>
          <select
            className="input"
            value={assetData.assetType}
            onChange={(e) => setAssetData({ ...assetData, assetType: e.target.value })}
          >
            <option value="image">Image</option>
            <option value="document">Document</option>
            <option value="text">Text</option>
            <option value="design">Design</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="flex space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={() => setStep('upload')}>
            Back
          </Button>
          <Button type="submit" className="flex-1">
            Continue to Payment
          </Button>
        </div>
      </form>
    </Card>
  );

  const renderPaymentStep = () => (
    <Card className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Registration Payment</h2>
      
      <div className="space-y-4 mb-6">
        <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
          <span>IP Registration Fee</span>
          <span className="font-semibold">$0.001 ETH</span>
        </div>
        <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
          <span>IPFS Storage</span>
          <span className="font-semibold">Included</span>
        </div>
        <div className="flex justify-between items-center p-4 bg-primary/10 rounded-lg">
          <span className="font-semibold">Total</span>
          <span className="font-bold text-primary">$0.001 ETH</span>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
          <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-blue-900">What you get:</p>
            <ul className="mt-2 space-y-1 text-blue-700">
              <li>• Immutable blockchain timestamp</li>
              <li>• Decentralized IPFS storage</li>
              <li>• Proof of authorship certificate</li>
              <li>• Public verification link</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex space-x-3">
        <Button type="button" variant="outline" onClick={() => setStep('details')}>
          Back
        </Button>
        <Button 
          onClick={handlePayment} 
          disabled={isLoading}
          className="flex-1"
        >
          {isLoading ? 'Processing...' : 'Register IP Asset'}
        </Button>
      </div>
    </Card>
  );

  const renderConfirmStep = () => (
    <Card className="p-8 text-center">
      <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
        <CheckCircle className="h-8 w-8 text-green-500" />
      </div>
      
      <h2 className="text-2xl font-semibold mb-2">Registration Complete!</h2>
      <p className="text-muted-foreground mb-6">
        Your IP asset has been successfully registered on the blockchain
      </p>

      <div className="space-y-4 mb-6">
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">Asset Title</p>
          <p className="font-medium">{assetData.title}</p>
        </div>
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">Registration Hash</p>
          <p className="font-mono text-sm break-all">{registrationHash}</p>
        </div>
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">Registration Time</p>
          <p className="font-medium">{new Date().toLocaleString()}</p>
        </div>
      </div>

      <div className="flex space-x-3">
        <Button variant="outline" onClick={() => onNavigate('my-assets')}>
          View My Assets
        </Button>
        <Button onClick={() => {
          setStep('upload');
          setFile(null);
          setAssetData({ title: '', description: '', assetType: 'image' });
          setRegistrationHash(null);
        }}>
          Register Another Asset
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8 max-w-2xl">
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={() => onNavigate('dashboard')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold">Register IP Asset</h1>
          <div className="text-sm text-muted-foreground">
            Step {
              step === 'upload' ? 1 :
              step === 'details' ? 2 :
              step === 'payment' ? 3 : 4
            } of 4
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300" 
            style={{ 
              width: `${
                step === 'upload' ? 25 :
                step === 'details' ? 50 :
                step === 'payment' ? 75 : 100
              }%` 
            }}
          />
        </div>
      </div>

      {step === 'upload' && renderUploadStep()}
      {step === 'details' && renderDetailsStep()}
      {step === 'payment' && renderPaymentStep()}
      {step === 'confirm' && renderConfirmStep()}
    </div>
  );
}