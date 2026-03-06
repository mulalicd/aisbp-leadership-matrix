import { useState } from 'react';
import { Trophy, Calendar, DollarSign, Target, Medal, ArrowUp, ArrowDown, Loader2, X, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLeaderboard, SortBy, LeaderboardEntry } from '@/hooks/useLeaderboard';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface LeaderboardProps {
  onClose: () => void;
}

const Leaderboard = ({ onClose }: LeaderboardProps) => {
  const [sortBy, setSortBy] = useState<SortBy>('days_survived');
  const { entries, isLoading, error } = useLeaderboard(sortBy, 50);

  const formatCurrency = (value: number): string => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toFixed(0)}`;
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) {
      return (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg">
          <Trophy className="w-4 h-4 text-amber-950" />
        </div>
      );
    } else if (rank === 2) {
      return (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 shadow-lg">
          <Medal className="w-4 h-4 text-slate-700" />
        </div>
      );
    } else if (rank === 3) {
      return (
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 shadow-lg">
          <Medal className="w-4 h-4 text-amber-200" />
        </div>
      );
    }
    return (
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-muted-foreground font-mono text-sm font-bold">
        {rank}
      </div>
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toUpperCase()) {
      case 'BEGINNER':
        return 'text-accent-green';
      case 'MEDIUM':
        return 'text-accent-amber';
      case 'LEADER_EXPERT':
        return 'text-accent-magenta';
      default:
        return 'text-muted-foreground';
    }
  };

  const sortOptions: { key: SortBy; label: string; icon: React.ReactNode }[] = [
    { key: 'days_survived', label: 'Days', icon: <Calendar className="w-4 h-4" /> },
    { key: 'financial_value', label: 'Value', icon: <DollarSign className="w-4 h-4" /> },
    { key: 'accuracy', label: 'Accuracy', icon: <Target className="w-4 h-4" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-auto">
      <div className="w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent-cyan flex items-center justify-center shadow-glow">
              <Trophy className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">LEADERBOARD</h1>
              <p className="text-muted-foreground">Top performers across all simulations</p>
            </div>
          </div>
          <Button variant="outline" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Sort Options */}
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-sm text-muted-foreground self-center mr-2">Sort by:</span>
          {sortOptions.map((option) => (
            <Button
              key={option.key}
              variant={sortBy === option.key ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy(option.key)}
              className="gap-2"
            >
              {option.icon}
              {option.label}
              {sortBy === option.key && <ArrowDown className="w-3 h-3" />}
            </Button>
          ))}
        </div>

        {/* Leaderboard Content */}
        <Card variant="glass" className="border-primary/20">
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <span className="ml-3 text-muted-foreground">Loading rankings...</span>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <p>{error}</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => window.location.reload()}>
                  Try Again
                </Button>
              </div>
            ) : entries.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                <TrendingUp className="w-12 h-12 mb-4 opacity-50" />
                <p className="text-lg font-medium">No completed simulations yet</p>
                <p className="text-sm">Be the first to complete a simulation and claim the top spot!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b border-border/50 hover:bg-transparent">
                      <TableHead className="w-16 text-center">Rank</TableHead>
                      <TableHead>Operator</TableHead>
                      <TableHead className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Calendar className="w-4 h-4" />
                          Days
                        </div>
                      </TableHead>
                      <TableHead className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          Final Value
                        </div>
                      </TableHead>
                      <TableHead className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Target className="w-4 h-4" />
                          Accuracy
                        </div>
                      </TableHead>
                      <TableHead className="text-center hidden md:table-cell">Industry</TableHead>
                      <TableHead className="text-center hidden lg:table-cell">Difficulty</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entries.map((entry, index) => (
                      <TableRow 
                        key={entry.session_id} 
                        className={`
                          border-b border-border/30 transition-colors
                          ${index < 3 ? 'bg-primary/5' : ''}
                          hover:bg-primary/10
                        `}
                      >
                        <TableCell className="text-center">
                          {getRankBadge(entry.rank || index + 1)}
                        </TableCell>
                        <TableCell>
                          <span className="font-medium text-foreground">
                            {entry.display_name || 'Anonymous'}
                          </span>
                          <span className="block text-xs text-muted-foreground md:hidden">
                            {entry.industry}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className={`font-mono font-bold ${sortBy === 'days_survived' ? 'text-primary' : 'text-foreground'}`}>
                            {entry.days_survived}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className={`font-mono font-bold ${sortBy === 'financial_value' ? 'text-accent-green' : 'text-foreground'}`}>
                            {formatCurrency(entry.financial_value)}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          <span className={`font-mono font-bold ${sortBy === 'accuracy' ? 'text-accent-cyan' : 'text-foreground'}`}>
                            {entry.accuracy_percent}%
                          </span>
                        </TableCell>
                        <TableCell className="text-center hidden md:table-cell">
                          <span className="text-sm text-muted-foreground capitalize">
                            {entry.industry?.toLowerCase().replace('_', ' ')}
                          </span>
                        </TableCell>
                        <TableCell className="text-center hidden lg:table-cell">
                          <span className={`text-sm font-medium capitalize ${getDifficultyColor(entry.difficulty)}`}>
                            {entry.difficulty?.toLowerCase().replace('_', ' ')}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer Stats */}
        {entries.length > 0 && (
          <div className="mt-6 grid grid-cols-3 gap-4">
            <Card variant="glass" className="p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Avg Days</p>
              <p className="font-mono text-xl font-bold text-primary">
                {Math.round(entries.reduce((sum, e) => sum + e.days_survived, 0) / entries.length)}
              </p>
            </Card>
            <Card variant="glass" className="p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Avg Value</p>
              <p className="font-mono text-xl font-bold text-accent-green">
                {formatCurrency(entries.reduce((sum, e) => sum + e.financial_value, 0) / entries.length)}
              </p>
            </Card>
            <Card variant="glass" className="p-4 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Avg Accuracy</p>
              <p className="font-mono text-xl font-bold text-accent-cyan">
                {Math.round(entries.reduce((sum, e) => sum + e.accuracy_percent, 0) / entries.length)}%
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
