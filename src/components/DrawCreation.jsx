import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Dice6, 
  Clock, 
  DollarSign, 
  Users,
  Trophy,
  FileImage,
  Plus,
  CheckCircle
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function DrawCreation({ onNavigate }) {
  const [step, setStep] = useState('type'); // type, details, stake, review, confirm
  const [drawData, setDrawData] = useState({
    type: 'token', // token, ip-backed
    title: '',
    description: '',
    entryFee: '',
    maxParticipants: '',
    duration: '24', // hours
    prizePool: '',
    stakeAsset: null
  });
  const [isLoading, setIsLoading] = useState(false);
  const [drawId, setDrawId] = useState(null);
  const { createSession } = usePaymentContext();

  // Mock IP assets for selection
  const userAssets = [
    {
      id: '1',
      title: 'Digital Art Collection #142',
      type: 'image',
      registrationDate: '2024-01-15',
      hash: '0xabc123...'
    },
    {
      id: '2',
      title: 'Music Track "Blockchain Dreams"',
      type: 'audio',
      registrationDate: '2024-01-10',
      hash: '0xdef456...'
    },
    {
      id: '3',
      title: 'Smart Contract Documentation',
      type: 'document',
      registrationDate: '2024-01-08',
      hash: '0x789ghi...'
    }
  ];

  const handleTypeSelection = (type) => {
    setDrawData({ ...drawData, type });
    setStep('details');
  };

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    if (drawData.type === 'ip-backed') {
      setStep('stake');
    } else {
      setStep('review');
    }
  };

  const handleStakeSelection = (asset) => {
    setDrawData({ ...drawData, stakeAsset: asset });
    setStep('review');
  };

  const handleCreateDraw = async () => {
    try {
      setIsLoading(true);
      await createSession();
      // Simulate draw creation
      setTimeout(() => {
        setDrawId('DRAW-' + Math.random().toString(36).substr(2, 9).toUpperCase());
        setStep('confirm');
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      console.error('Draw creation failed:', error);
      setIsLoading(false);
    }
  };

  const renderTypeStep = () => (
    <div className="space-y-6">
      <Card className="p-6 cursor-pointer hover:border-primary transition-colors" onClick={() => handleTypeSelection('token')}>
        <div className="flex items-start space-x-4">
          <div className="bg-primary/10 p-3 rounded-lg">
            <DollarSign className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">Token-Based Draw</h3>
            <p className="text-muted-foreground mb-4">
              Create a traditional lottery where participants pay an entry fee in tokens and win from a shared prize pool.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-muted rounded-full text-xs">Simple Setup</span>
              <span className="px-2 py-1 bg-muted rounded-full text-xs">Immediate Payout</span>
              <span className="px-2 py-1 bg-muted rounded-full text-xs">Flexible Stakes</span>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 cursor-pointer hover:border-accent transition-colors" onClick={() => handleTypeSelection('ip-backed')}>
        <div className="flex items-start space-x-4">
          <div className="bg-accent/10 p-3 rounded-lg">
            <FileImage className="h-6 w-6 text-accent" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">IP-Backed Draw</h3>
            <p className="text-muted-foreground mb-4">
              Use your registered IP assets as prizes. Winners can receive partial ownership or licensing rights to your creative works.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-muted rounded-full text-xs">Unique Prizes</span>
              <span className="px-2 py-1 bg-muted rounded-full text-xs">IP Monetization</span>
              <span className="px-2 py-1 bg-muted rounded-full text-xs">Creative Value</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderDetailsStep = () => (
    <Card className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Draw Details</h2>
      
      <form onSubmit={handleDetailsSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Draw Title *</label>
          <Input
            type="text"
            placeholder="Enter an attractive title for your draw"
            value={drawData.title}
            onChange={(e) => setDrawData({ ...drawData, title: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description *</label>
          <textarea
            className="input min-h-[100px] resize-y"
            placeholder="Describe your draw and what participants can win"
            value={drawData.description}
            onChange={(e) => setDrawData({ ...drawData, description: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Entry Fee (ETH) *</label>
            <Input
              type="number"
              step="0.001"
              placeholder="0.01"
              value={drawData.entryFee}
              onChange={(e) => setDrawData({ ...drawData, entryFee: e.target.value })}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Max Participants</label>
            <Input
              type="number"
              placeholder="100"
              value={drawData.maxParticipants}
              onChange={(e) => setDrawData({ ...drawData, maxParticipants: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Draw Duration (hours) *</label>
          <select
            className="input"
            value={drawData.duration}
            onChange={(e) => setDrawData({ ...drawData, duration: e.target.value })}
            required
          >
            <option value="1">1 Hour</option>
            <option value="6">6 Hours</option>
            <option value="12">12 Hours</option>
            <option value="24">24 Hours</option>
            <option value="48">48 Hours</option>
            <option value="168">1 Week</option>
          </select>
        </div>

        {drawData.type === 'token' && (
          <div>
            <label className="block text-sm font-medium mb-2">Prize Pool (ETH) *</label>
            <Input
              type="number"
              step="0.001"
              placeholder="1.0"
              value={drawData.prizePool}
              onChange={(e) => setDrawData({ ...drawData, prizePool: e.target.value })}
              required
            />
          </div>
        )}

        <div className="flex space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={() => setStep('type')}>
            Back
          </Button>
          <Button type="submit" className="flex-1">
            Continue
          </Button>
        </div>
      </form>
    </Card>
  );

  const renderStakeStep = () => (
    <Card className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Select IP Asset to Stake</h2>
      
      <div className="space-y-4">
        {userAssets.map((asset) => (
          <div 
            key={asset.id}
            className="p-4 border rounded-lg cursor-pointer hover:border-accent transition-colors"
            onClick={() => handleStakeSelection(asset)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileImage className="h-8 w-8 text-muted-foreground" />
                <div>
                  <h3 className="font-medium">{asset.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Registered: {new Date(asset.registrationDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="px-2 py-1 bg-muted rounded-full text-xs capitalize">
                  {asset.type}
                </span>
              </div>
            </div>
          </div>
        ))}

        <div className="flex space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={() => setStep('details')}>
            Back
          </Button>
          <Button 
            variant="outline" 
            onClick={() => onNavigate('register-ip')}
            className="flex-1"
          >
            <Plus className="h-4 w-4 mr-2" />
            Register New Asset
          </Button>
        </div>
      </div>
    </Card>
  );

  const renderReviewStep = () => (
    <Card className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Review & Create Draw</h2>
      
      <div className="space-y-6">
        {/* Draw Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Dice6 className="h-4 w-4" />
              <span className="text-sm font-medium">Draw Type</span>
            </div>
            <p className="capitalize">{drawData.type.replace('-', ' ')}</p>
          </div>
          
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="h-4 w-4" />
              <span className="text-sm font-medium">Duration</span>
            </div>
            <p>{drawData.duration} hours</p>
          </div>
          
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm font-medium">Entry Fee</span>
            </div>
            <p>{drawData.entryFee} ETH</p>
          </div>
          
          <div className="p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">Max Participants</span>
            </div>
            <p>{drawData.maxParticipants || 'Unlimited'}</p>
          </div>
        </div>

        {/* Prize Information */}
        <div className="p-4 bg-primary/5 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Trophy className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Prize</span>
          </div>
          {drawData.type === 'token' ? (
            <p>{drawData.prizePool} ETH Prize Pool</p>
          ) : (
            <p>IP Asset: {drawData.stakeAsset?.title}</p>
          )}
        </div>

        {/* Creation Fee */}
        <div className="p-4 border rounded-lg">
          <div className="flex justify-between items-center">
            <span>Draw Creation Fee</span>
            <span className="font-semibold">$0.001 ETH</span>
          </div>
        </div>

        <div className="flex space-x-3">
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => setStep(drawData.type === 'ip-backed' ? 'stake' : 'details')}
          >
            Back
          </Button>
          <Button 
            onClick={handleCreateDraw} 
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? 'Creating Draw...' : 'Create Draw'}
          </Button>
        </div>
      </div>
    </Card>
  );

  const renderConfirmStep = () => (
    <Card className="p-8 text-center">
      <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
        <CheckCircle className="h-8 w-8 text-green-500" />
      </div>
      
      <h2 className="text-2xl font-semibold mb-2">Draw Created Successfully!</h2>
      <p className="text-muted-foreground mb-6">
        Your draw is now live and participants can start entering
      </p>

      <div className="space-y-4 mb-6">
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">Draw ID</p>
          <p className="font-mono text-lg">{drawId}</p>
        </div>
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">Draw Title</p>
          <p className="font-medium">{drawData.title}</p>
        </div>
        <div className="p-4 bg-muted rounded-lg">
          <p className="text-sm text-muted-foreground">Ends At</p>
          <p className="font-medium">
            {new Date(Date.now() + parseInt(drawData.duration) * 60 * 60 * 1000).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex space-x-3">
        <Button variant="outline" onClick={() => onNavigate('browse-draws')}>
          View All Draws
        </Button>
        <Button onClick={() => {
          setStep('type');
          setDrawData({
            type: 'token',
            title: '',
            description: '',
            entryFee: '',
            maxParticipants: '',
            duration: '24',
            prizePool: '',
            stakeAsset: null
          });
          setDrawId(null);
        }}>
          Create Another Draw
        </Button>
      </div>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8 max-w-4xl">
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
          <h1 className="text-3xl font-bold">Create New Draw</h1>
          <div className="text-sm text-muted-foreground">
            Step {
              step === 'type' ? 1 :
              step === 'details' ? 2 :
              step === 'stake' ? 3 :
              step === 'review' ? (drawData.type === 'ip-backed' ? 4 : 3) : 
              (drawData.type === 'ip-backed' ? 5 : 4)
            } of {drawData.type === 'ip-backed' ? 5 : 4}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300" 
            style={{ 
              width: `${
                step === 'type' ? 20 :
                step === 'details' ? 40 :
                step === 'stake' ? 60 :
                step === 'review' ? 80 : 100
              }%` 
            }}
          />
        </div>
      </div>

      {step === 'type' && renderTypeStep()}
      {step === 'details' && renderDetailsStep()}
      {step === 'stake' && renderStakeStep()}
      {step === 'review' && renderReviewStep()}
      {step === 'confirm' && renderConfirmStep()}
    </div>
  );
}