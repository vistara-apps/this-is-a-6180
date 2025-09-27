import React from 'react';
import { 
  Clock, 
  Users, 
  DollarSign, 
  Trophy, 
  FileImage,
  Eye,
  Play 
} from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export function DrawCard({ draw, onView, onEnter, variant = 'active' }) {
  const formatTimeRemaining = (endTime) => {
    const diff = endTime - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days}d ${hours % 24}h`;
    }
    return `${hours}h ${minutes}m`;
  };

  const isEndingSoon = draw.endTime - Date.now() < 6 * 60 * 60 * 1000; // Less than 6 hours

  return (
    <Card className={`p-6 hover:shadow-lg transition-all duration-200 ${
      variant === 'completed' ? 'opacity-75' : ''
    }`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              {draw.type === 'ip-backed' ? (
                <FileImage className="h-4 w-4 text-accent" />
              ) : (
                <DollarSign className="h-4 w-4 text-primary" />
              )}
              <span className="px-2 py-1 bg-muted rounded-full text-xs font-medium capitalize">
                {draw.type.replace('-', ' ')}
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-2 line-clamp-2">{draw.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{draw.description}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Entry Fee</p>
              <p className="font-semibold">{draw.entryFee} ETH</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Trophy className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Prize</p>
              <p className="font-semibold">{draw.prizeValue}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Participants</p>
              <p className="font-semibold">
                {draw.participants}/{draw.maxParticipants || '∞'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Clock className={`h-4 w-4 ${isEndingSoon ? 'text-red-500' : 'text-muted-foreground'}`} />
            <div>
              <p className="text-xs text-muted-foreground">Time Left</p>
              <p className={`font-semibold ${isEndingSoon ? 'text-red-500' : ''}`}>
                {variant === 'completed' ? 'Ended' : formatTimeRemaining(draw.endTime)}
              </p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {draw.maxParticipants && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Participation</span>
              <span>{Math.round((draw.participants / draw.maxParticipants) * 100)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300" 
                style={{ 
                  width: `${Math.min((draw.participants / draw.maxParticipants) * 100, 100)}%` 
                }}
              />
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex space-x-2 pt-2">
          <Button variant="outline" onClick={onView} className="flex-1">
            <Eye className="h-4 w-4 mr-2" />
            View
          </Button>
          {variant === 'active' && (
            <Button onClick={onEnter} className="flex-1">
              <Play className="h-4 w-4 mr-2" />
              Enter
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}