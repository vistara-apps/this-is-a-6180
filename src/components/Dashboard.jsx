import React from 'react';
import { 
  Shield, 
  Dice6, 
  TrendingUp, 
  Users, 
  DollarSign,
  FileImage,
  Play,
  Eye,
  ArrowRight
} from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

export function Dashboard({ onNavigate }) {
  const stats = [
    {
      title: 'Total IP Assets',
      value: '1,234',
      change: '+12%',
      icon: FileImage,
      color: 'text-primary'
    },
    {
      title: 'Active Draws',
      value: '48',
      change: '+8%',
      icon: Play,
      color: 'text-accent'
    },
    {
      title: 'Total Users',
      value: '5,678',
      change: '+15%',
      icon: Users,
      color: 'text-blue-500'
    },
    {
      title: 'Total Value Locked',
      value: '$2.1M',
      change: '+23%',
      icon: DollarSign,
      color: 'text-green-500'
    }
  ];

  const quickActions = [
    {
      title: 'Register IP Asset',
      description: 'Secure your intellectual property with blockchain timestamping',
      icon: Shield,
      action: () => onNavigate('register-ip'),
      color: 'bg-primary',
      textColor: 'text-primary-foreground'
    },
    {
      title: 'Create New Draw',
      description: 'Start a provably fair lottery with your assets',
      icon: Dice6,
      action: () => onNavigate('create-draw'),
      color: 'bg-accent',
      textColor: 'text-accent-foreground'
    },
    {
      title: 'Browse Active Draws',
      description: 'Participate in ongoing lottery draws',
      icon: Eye,
      action: () => onNavigate('browse-draws'),
      color: 'bg-blue-500',
      textColor: 'text-white'
    }
  ];

  const recentActivity = [
    {
      type: 'IP Registration',
      description: 'Digital Art Collection #142 registered',
      time: '2 hours ago',
      status: 'completed'
    },
    {
      type: 'Draw Created',
      description: 'NFT Lottery Draw #891 started',
      time: '4 hours ago',
      status: 'active'
    },
    {
      type: 'Bet Placed',
      description: 'Participated in Draw #889',
      time: '6 hours ago',
      status: 'pending'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="mb-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Welcome to <span className="text-primary">IPDRAWS</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Secure your intellectual property and participate in provably fair blockchain-based draws
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-green-500">{stat.change}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="flex items-start space-x-4">
                  <div className={`${action.color} ${action.textColor} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{action.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{action.description}</p>
                    <Button 
                      onClick={action.action}
                      className="w-full group-hover:translate-x-1 transition-transform"
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
          <Card className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                  <div>
                    <p className="font-medium">{activity.type}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                      activity.status === 'completed' ? 'bg-green-100 text-green-800' :
                      activity.status === 'active' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">Platform Statistics</h2>
          <Card className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">IP Assets Registered</span>
                  <span className="text-sm font-medium">87%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '87%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">Draw Participation</span>
                  <span className="text-sm font-medium">64%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '64%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-muted-foreground">User Satisfaction</span>
                  <span className="text-sm font-medium">92%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}