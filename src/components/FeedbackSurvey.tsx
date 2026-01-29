import { useState } from 'react';
import { Star, Send, SkipForward, MessageSquare, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface FeedbackSurveyProps {
  userId?: string;
  sessionId?: string;
  onComplete: () => void;
  onSkip: () => void;
}

interface SurveyPayload {
  user_id: string;
  session_id: string | null;
  satisfaction_rating: number;
  favorite_aspect: string | null;
  improvement_suggestion: string | null;
  would_recommend: boolean | null;
}

const FeedbackSurvey = ({ userId, sessionId, onComplete, onSkip }: FeedbackSurveyProps) => {
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [wouldRecommend, setWouldRecommend] = useState<boolean | null>(null);
  const [favoriteAspect, setFavoriteAspect] = useState('');
  const [improvementSuggestion, setImprovementSuggestion] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async () => {
    if (rating === 0) {
      toast.error('Please select a satisfaction rating');
      return;
    }

    if (!userId) {
      toast.error('User not authenticated');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: SurveyPayload = {
        user_id: userId,
        session_id: sessionId || null,
        satisfaction_rating: rating,
        favorite_aspect: favoriteAspect.trim() || null,
        improvement_suggestion: improvementSuggestion.trim() || null,
        would_recommend: wouldRecommend,
      };

      // Use raw SQL insert via RPC or direct table access
      const { error } = await supabase
        .from('survey_responses' as any)
        .insert(payload as any);

      if (error) throw error;

      toast.success('Thank you for your feedback!');
      onComplete();
    } catch (error) {
      console.error('Survey submission error:', error);
      toast.error('Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const ratingLabels = ['Poor', 'Fair', 'Good', 'Great', 'Excellent'];

  return (
    <Card className="w-full max-w-lg mx-auto border-primary/30 bg-card/90 backdrop-blur-xl">
      <CardHeader className="text-center pb-2">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
          <MessageSquare className="w-6 h-6 text-primary" />
        </div>
        <CardTitle className="font-display text-2xl">Quick Feedback</CardTitle>
        <p className="text-sm text-muted-foreground mt-1">
          Help us improve your experience (optional)
        </p>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* Star Rating */}
            <div className="text-center">
              <p className="text-sm font-medium mb-3">How satisfied are you with this simulation?</p>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="p-1 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  >
                    <Star
                      className={cn(
                        "w-10 h-10 transition-colors",
                        (hoveredRating || rating) >= star
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-muted-foreground"
                      )}
                    />
                  </button>
                ))}
              </div>
              {(rating > 0 || hoveredRating > 0) && (
                <p className="text-sm text-primary mt-2 font-medium animate-in fade-in">
                  {ratingLabels[(hoveredRating || rating) - 1]}
                </p>
              )}
            </div>

            {/* Would Recommend */}
            <div className="text-center">
              <p className="text-sm font-medium mb-3">Would you recommend this to a colleague?</p>
              <div className="flex justify-center gap-3">
                <Button
                  type="button"
                  variant={wouldRecommend === true ? "default" : "outline"}
                  size="sm"
                  onClick={() => setWouldRecommend(true)}
                  className="gap-2"
                >
                  <ThumbsUp className="w-4 h-4" />
                  Yes
                </Button>
                <Button
                  type="button"
                  variant={wouldRecommend === false ? "default" : "outline"}
                  size="sm"
                  onClick={() => setWouldRecommend(false)}
                  className="gap-2"
                >
                  <ThumbsUp className="w-4 h-4 rotate-180" />
                  No
                </Button>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="ghost" onClick={onSkip} size="sm">
                <SkipForward className="w-4 h-4 mr-2" />
                Skip
              </Button>
              <Button 
                onClick={() => rating > 0 ? setStep(2) : toast.error('Please select a rating')}
                size="sm"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            {/* Favorite Aspect */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                What did you enjoy most? (optional)
              </label>
              <Textarea
                value={favoriteAspect}
                onChange={(e) => setFavoriteAspect(e.target.value)}
                placeholder="The realistic scenarios, AI feedback, strategic challenges..."
                className="resize-none h-20"
                maxLength={500}
              />
            </div>

            {/* Improvement Suggestion */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                How can we improve? (optional)
              </label>
              <Textarea
                value={improvementSuggestion}
                onChange={(e) => setImprovementSuggestion(e.target.value)}
                placeholder="More industries, multiplayer mode, mobile app..."
                className="resize-none h-20"
                maxLength={500}
              />
            </div>

            <div className="flex justify-between pt-2">
              <Button variant="ghost" onClick={() => setStep(1)} size="sm">
                Back
              </Button>
              <Button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="gap-2"
              >
                {isSubmitting ? (
                  <>Submitting...</>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Feedback
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FeedbackSurvey;
