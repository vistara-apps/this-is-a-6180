import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileImage, 
  Calendar, 
  Hash, 
  ExternalLink,
  Plus,
  Eye,
  Download,
  Share2
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { IPAssetCard } from './ui/IPAssetCard';

export function MyAssets({ onNavigate }) {
  const [selectedAsset, setSelectedAsset] = useState(null);

  // Mock user IP assets
  const assets = [
    {
      id: '1',
      title: 'Digital Art Collection #142',
      description: 'A unique collection of blockchain-inspired digital artwork featuring futuristic themes and cryptographic patterns.',
      assetType: 'image',
      registrationDate: '2024-01-15T10:30:00Z',
      hash: '0xabc123def456789abcdef123456789abcdef123456789abcdef123456789abcdef',
      ipfsHash: 'QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o',
      metadataUrl: 'https://ipfs.io/ipfs/QmYjtig7VJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE7o',
      fileSize: '2.4 MB',
      status: 'active',
      used_in_draws: 3,
      total_earnings: '0.75 ETH'
    },
    {
      id: '2',
      title: 'Music Track "Blockchain Dreams"',
      description: 'An original electronic music composition inspired by the innovation and potential of blockchain technology.',
      assetType: 'audio',
      registrationDate: '2024-01-10T14:20:00Z',
      hash: '0xdef456789abcdef123456789abcdef123456789abcdef123456789abcdef123456',
      ipfsHash: 'QmR4dD3g7FJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE8p',
      metadataUrl: 'https://ipfs.io/ipfs/QmR4dD3g7FJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE8p',
      fileSize: '8.1 MB',
      status: 'active',
      used_in_draws: 1,
      total_earnings: '0.32 ETH'
    },
    {
      id: '3',
      title: 'Smart Contract Documentation',
      description: 'Comprehensive technical documentation for a novel DeFi protocol including architecture diagrams and code examples.',
      assetType: 'document',
      registrationDate: '2024-01-08T09:15:00Z',
      hash: '0x789abcdef123456789abcdef123456789abcdef123456789abcdef123456789abc',
      ipfsHash: 'QmT5eE4h8GJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE9q',
      metadataUrl: 'https://ipfs.io/ipfs/QmT5eE4h8GJQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE9q',
      fileSize: '1.2 MB',
      status: 'active',
      used_in_draws: 0,
      total_earnings: '0.00 ETH'
    },
    {
      id: '4',
      title: 'Logo Design Series',
      description: 'A collection of modern logo designs for blockchain and cryptocurrency projects with various color schemes.',
      assetType: 'design',
      registrationDate: '2024-01-05T16:45:00Z',
      hash: '0x456789abcdef123456789abcdef123456789abcdef123456789abcdef123456789',
      ipfsHash: 'QmV6fF5i9HKQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE0r',
      metadataUrl: 'https://ipfs.io/ipfs/QmV6fF5i9HKQ6XsnUjqqJvj7QaMcCAwtrgNdahSiFofrE0r',
      fileSize: '5.6 MB',
      status: 'active',
      used_in_draws: 2,
      total_earnings: '0.48 ETH'
    }
  ];

  const getAssetTypeIcon = (type) => {
    return FileImage; // Simplified for this example
  };

  const getAssetTypeColor = (type) => {
    const colors = {
      image: 'text-blue-500',
      audio: 'text-purple-500',
      document: 'text-green-500',
      design: 'text-orange-500',
      other: 'text-gray-500'
    };
    return colors[type] || colors.other;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderAssetDetail = () => {
    if (!selectedAsset) return null;

    const Icon = getAssetTypeIcon(selectedAsset.assetType);

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">{selectedAsset.title}</h2>
              <Button variant="outline" onClick={() => setSelectedAsset(null)}>
                ×
              </Button>
            </div>

            <div className="space-y-6">
              {/* Asset Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Asset Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Icon className={`h-5 w-5 ${getAssetTypeColor(selectedAsset.assetType)}`} />
                      <div>
                        <p className="text-sm text-muted-foreground">Type</p>
                        <p className="font-medium capitalize">{selectedAsset.assetType}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Registered</p>
                        <p className="font-medium">{formatDate(selectedAsset.registrationDate)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <FileImage className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">File Size</p>
                        <p className="font-medium">{selectedAsset.fileSize}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3">Usage Statistics</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Used in Draws</p>
                      <p className="text-2xl font-bold">{selectedAsset.used_in_draws}</p>
                    </div>
                    
                    <div className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">Total Earnings</p>
                      <p className="text-2xl font-bold text-green-600">{selectedAsset.total_earnings}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Description</h3>
                <p className="text-muted-foreground">{selectedAsset.description}</p>
              </div>

              {/* Blockchain Information */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Blockchain Information</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Hash className="h-4 w-4" />
                        <span className="text-sm font-medium">Registration Hash</span>
                      </div>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="font-mono text-sm mt-2 break-all">{selectedAsset.hash}</p>
                  </div>
                  
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FileImage className="h-4 w-4" />
                        <span className="text-sm font-medium">IPFS Hash</span>
                      </div>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="font-mono text-sm mt-2 break-all">{selectedAsset.ipfsHash}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-4 border-t">
                <Button className="flex-1 sm:flex-none">
                  <Eye className="h-4 w-4 mr-2" />
                  View Asset
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => {
                    setSelectedAsset(null);
                    onNavigate('create-draw');
                  }}
                >
                  Use in Draw
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  };

  const totalEarnings = assets.reduce((sum, asset) => sum + parseFloat(asset.total_earnings), 0);
  const totalDraws = assets.reduce((sum, asset) => sum + asset.used_in_draws, 0);

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button 
          variant="outline" 
          onClick={() => onNavigate('dashboard')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <h1 className="text-3xl font-bold mb-4 sm:mb-0">My IP Assets</h1>
          <Button onClick={() => onNavigate('register-ip')}>
            <Plus className="h-4 w-4 mr-2" />
            Register New Asset
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <FileImage className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{assets.length}</p>
                <p className="text-sm text-muted-foreground">Total Assets</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <Eye className="h-8 w-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">{totalDraws}</p>
                <p className="text-sm text-muted-foreground">Used in Draws</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-bold text-sm">Ξ</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{totalEarnings.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground">Total Earnings</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Assets Grid */}
      {assets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assets.map((asset) => (
            <IPAssetCard
              key={asset.id}
              asset={asset}
              onView={() => setSelectedAsset(asset)}
              onUseInDraw={() => {
                // Store selected asset in state/context and navigate
                onNavigate('create-draw');
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <FileImage className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No IP assets registered</h3>
          <p className="text-muted-foreground mb-4">
            Start protecting your intellectual property by registering your first asset
          </p>
          <Button onClick={() => onNavigate('register-ip')}>
            <Plus className="h-4 w-4 mr-2" />
            Register Your First Asset
          </Button>
        </div>
      )}

      {/* Asset Detail Modal */}
      {renderAssetDetail()}
    </div>
  );
}