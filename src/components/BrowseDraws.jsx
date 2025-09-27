import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Dice6, 
  Clock, 
  Users, 
  DollarSign,
  Trophy,
  FileImage,
  Play,
  Eye
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { DrawCard } from './ui/DrawCard';

export function BrowseDraws({ onNavigate }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, ending-soon, ip-backed
  const [selectedDraw, setSelectedDraw] = useState(null);

  // Mock draws data
  const draws = [
    {
      id: 'DRAW-ABC123',
      title: 'NFT Art Collection Lottery',
      description: 'Win a share of an exclusive digital art collection featuring blockchain-inspired artwork.',
      type: 'ip-backed',
      entryFee: '0.05',
      participants: 24,
      maxParticipants: 100,
      endTime: Date.now() + 6 * 60 * 60 * 1000, // 6 hours
      prize: 'Digital Art Collection #142',
      prizeValue: '2.5 ETH',
      creator: '0x742d35...4d8f',
      status: 'active'
    },
    {
      id: 'DRAW-DEF456',
      title: 'Weekly ETH Prize Pool',
      description: 'Join our weekly Ethereum lottery with a guaranteed minimum prize pool.',
      type: 'token',
      entryFee: '0.01',
      participants: 156,
      maxParticipants: 200,
      endTime: Date.now() + 23 * 60 * 60 * 1000, // 23 hours
      prize: 'ETH Prize Pool',
      prizeValue: '3.2 ETH',
      creator: '0x123abc...def789',
      status: 'active'
    },
    {
      id: 'DRAW-GHI789',
      title: 'Music Rights Lottery',
      description: 'Win licensing rights to "Blockchain Dreams" - an original composition.',
      type: 'ip-backed',
      entryFee: '0.02',
      participants: 8,
      maxParticipants: 50,
      endTime: Date.now() + 2 * 60 * 60 * 1000, // 2 hours
      prize: 'Music Track "Blockchain Dreams"',
      prizeValue: '1.0 ETH',
      creator: '0x456def...abc123',
      status: 'active'
    },
    {
      id: 'DRAW-JKL012',
      title: 'Big Winner Draw',
      description: 'Our biggest draw yet with multiple winners and substantial prizes.',
      type: 'token',
      entryFee: '0.1',
      participants: 89,
      maxParticipants: 500,
      endTime: Date.now() + 48 * 60 * 60 * 1000, // 48 hours
      prize: 'ETH Prize Pool',
      prizeValue: '15.6 ETH',
      creator: '0x789ghi...012jkl',
      status: 'active'
    }
  ];

  const filteredDraws = draws.filter(draw => {
    const matchesSearch = draw.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         draw.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === 'all' || 
                         (filter === 'active' && draw.status === 'active') ||
                         (filter === 'ending-soon' && draw.endTime - Date.now() < 6 * 60 * 60 * 1000) ||
                         (filter === 'ip-backed' && draw.type === 'ip-backed');
    
    return matchesSearch && matchesFilter;
  });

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

  const renderDrawDetail = () => {
    if (!selectedDraw) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">{selectedDraw.title}</h2>
              <Button variant="outline" onClick={() => setSelectedDraw(null)}>
                ×
              </Button>
            </div>

            <div className="space-y-6">
              {/* Draw Info */}
              <div>
                <p className="text-muted-foreground mb-4">{selectedDraw.description}</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <DollarSign className="h-4 w-4" />
                      <span className="text-sm font-medium">Entry Fee</span>
                    </div>
                    <p className="text-lg font-bold">{selectedDraw.entryFee} ETH</p>
                  </div>
                  
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <Trophy className="h-4 w-4" />
                      <span className="text-sm font-medium">Prize Value</span>
                    </div>
                    <p className="text-lg font-bold">{selectedDraw.prizeValue}</p>
                  </div>
                  
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <Users className="h-4 w-4" />
                      <span className="text-sm font-medium">Participants</span>
                    </div>
                    <p className="text-lg font-bold">
                      {selectedDraw.participants}/{selectedDraw.maxParticipants || '∞'}
                    </p>
                  </div>
                  
                  <div className="p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">Time Left</span>
                    </div>
                    <p className="text-lg font-bold">{formatTimeRemaining(selectedDraw.endTime)}</p>
                  </div>
                </div>
              </div>

              {/* Prize Details */}
              <div className="p-4 bg-primary/5 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  {selectedDraw.type === 'ip-backed' ? (
                    <FileImage className="h-5 w-5 text-primary" />
                  ) : (
                    <DollarSign className="h-5 w-5 text-primary" />
                  )}
                  <span className="font-medium">Prize Details</span>
                </div>
                <p className="text-lg font-semibold">{selectedDraw.prize}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Created by: {selectedDraw.creator}
                </p>
              </div>

              {/* Participation */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span>Entry Fee</span>
                  <span className="font-semibold">{selectedDraw.entryFee} ETH</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span>Win Probability</span>
                  <span className="font-semibold">
                    {(1 / (selectedDraw.participants + 1) * 100).toFixed(2)}%
                  </span>
                </div>
                <Button className="w-full" size="lg">
                  <Play className="h-4 w-4 mr-2" />
                  Enter Draw
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  };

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
        
        <h1 className="text-3xl font-bold mb-4">Browse Active Draws</h1>
        
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search draws..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              className="input w-auto"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Draws</option>
              <option value="active">Active</option>
              <option value="ending-soon">Ending Soon</option>
              <option value="ip-backed">IP-Backed</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <Play className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{draws.length}</p>
                <p className="text-sm text-muted-foreground">Active Draws</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">
                  {draws.reduce((sum, draw) => sum + draw.participants, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Participants</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <Trophy className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">
                  {draws.reduce((sum, draw) => sum + parseFloat(draw.prizeValue), 0).toFixed(1)}
                </p>
                <p className="text-sm text-muted-foreground">Total Prize Pool</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center space-x-3">
              <FileImage className="h-8 w-8 text-purple-500" />
              <div>
                <p className="text-2xl font-bold">
                  {draws.filter(draw => draw.type === 'ip-backed').length}
                </p>
                <p className="text-sm text-muted-foreground">IP-Backed Draws</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Draws Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDraws.map((draw) => (
          <DrawCard
            key={draw.id}
            draw={draw}
            onView={() => setSelectedDraw(draw)}
            onEnter={() => setSelectedDraw(draw)}
          />
        ))}
      </div>

      {filteredDraws.length === 0 && (
        <div className="text-center py-12">
          <Dice6 className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No draws found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm ? 'Try adjusting your search terms' : 'No draws match your current filter'}
          </p>
          <Button onClick={() => onNavigate('create-draw')}>
            Create Your Own Draw
          </Button>
        </div>
      )}

      {/* Draw Detail Modal */}
      {renderDrawDetail()}
    </div>
  );
}