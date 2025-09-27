import React from 'react';
import { 
  FileImage, 
  Calendar, 
  Hash, 
  Eye, 
  Dice6,
  TrendingUp 
} from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export function IPAssetCard({ asset, onView, onUseInDraw, variant = 'display' }) {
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
      month: 'short',
      day: 'numeric'
    });
  };

  const Icon = getAssetTypeIcon(asset.assetType);

  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-200">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg bg-muted`}>
              <Icon className={`h-6 w-6 ${getAssetTypeColor(asset.assetType)}`} />
            </div>
            <div>
              <span className="px-2 py-1 bg-muted rounded-full text-xs font-medium capitalize">
                {asset.assetType}
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <span className={`inline-block w-2 h-2 rounded-full ${
              asset.status === 'active' ? 'bg-green-500' : 'bg-gray-500'
            }`} />
            <span className="text-xs text-muted-foreground capitalize">{asset.status}</span>
          </div>
        </div>

        {/* Content */}
        <div>
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">{asset.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-3">{asset.description}</p>
        </div>

        {/* Metadata */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>Registered {formatDate(asset.registrationDate)}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Hash className="h-4 w-4" />
            <span className="font-mono truncate">{asset.hash.substring(0, 20)}...</span>
          </div>
        </div>

        {/* Stats */}
        {variant === 'display' && (
          <div className="grid grid-cols-2 gap-3 pt-2 border-t">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <Dice6 className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Draws</span>
              </div>
              <p className="text-lg font-bold">{asset.used_in_draws}</p>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Earnings</span>
              </div>
              <p className="text-lg font-bold text-green-600">{asset.total_earnings}</p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-2 pt-2">
          <Button variant="outline" onClick={onView} className="flex-1">
            <Eye className="h-4 w-4 mr-2" />
            View
          </Button>
          {variant === 'stakeable' ? (
            <Button onClick={onUseInDraw} className="flex-1">
              Select
            </Button>
          ) : (
            <Button onClick={onUseInDraw} className="flex-1">
              <Dice6 className="h-4 w-4 mr-2" />
              Use in Draw
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}