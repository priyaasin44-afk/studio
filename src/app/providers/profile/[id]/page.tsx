import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, ShieldCheck, MessageSquare } from 'lucide-react';
import { providers, reviews as allReviews } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { SchedulingForm } from './scheduling-form';
import { cn } from '@/lib/utils';

function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' }) {
  const starSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  return (
    <div className="flex items-center">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            starSize,
            rating > i ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          )}
        />
      ))}
    </div>
  );
}

export default function ProviderProfilePage({ params }: { params: { id: string } }) {
  const provider = providers.find((p) => p.id === params.id);
  const reviews = allReviews.filter((r) => r.providerId === params.id);

  if (!provider) {
    notFound();
  }

  const heroImage = PlaceHolderImages.find((img) => img.id === provider.heroImageId);
  const avatarImage = PlaceHolderImages.find((img) => img.id === provider.imageId);

  return (
    <div className="bg-background">
      <div className="relative h-64 md:h-80 w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={provider.name}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4 md:p-8 text-white">
          <Badge variant="secondary" className="mb-2">{provider.service}</Badge>
          <h1 className="text-3xl md:text-5xl font-bold font-headline">{provider.name}</h1>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>About {provider.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{provider.longDescription}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-6 w-6 text-primary" />
                  Reviews ({reviews.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {reviews.map((review, index) => {
                  const userImage = PlaceHolderImages.find((img) => img.id === review.userImageId);
                  return (
                    <div key={review.id}>
                      <div className="flex items-start gap-4">
                        <Avatar>
                          {userImage && <AvatarImage src={userImage.imageUrl} alt={review.userName} data-ai-hint={userImage.imageHint}/>}
                          <AvatarFallback>{review.userName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">{review.userName}</p>
                              <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</p>
                            </div>
                            <StarRating rating={review.rating} size="sm"/>
                          </div>
                          <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                      {index < reviews.length - 1 && <Separator className="mt-6" />}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-1 space-y-8">
            <Card className="sticky top-24">
              <CardHeader className="items-center">
                 <Avatar className="h-24 w-24 border-4 border-background outline outline-1 outline-border -mt-16">
                    {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={provider.name} data-ai-hint={avatarImage.imageHint}/>}
                    <AvatarFallback className="text-3xl">{provider.name.charAt(0)}</AvatarFallback>
                 </Avatar>
                 <div className="text-center pt-2">
                    <div className="flex justify-center items-center gap-2">
                        <StarRating rating={provider.rating} />
                        <span className="text-sm text-muted-foreground">({provider.reviewsCount} reviews)</span>
                    </div>
                 </div>
              </CardHeader>
              <CardContent>
                <SchedulingForm providerAvailability={provider.availability} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
