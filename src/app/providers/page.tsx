'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Search, ChevronRight } from 'lucide-react';

import { providers as allProviders, serviceCategories } from '@/lib/data';
import type { Provider } from '@/lib/types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            'h-4 w-4',
            rating > i ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
          )}
        />
      ))}
    </div>
  );
}

export default function ProvidersPage() {
  const searchParams = useSearchParams();
  const serviceQuery = searchParams.get('service');
  const searchQuery = searchParams.get('search');
  const [searchTerm, setSearchTerm] = useState(searchQuery || '');
  const [selectedService, setSelectedService] = useState(serviceQuery || 'All');

  const filteredProviders = useMemo(() => {
    return allProviders.filter(provider => {
      const serviceMatch = selectedService === 'All' || provider.service === selectedService;
      const searchMatch = searchTerm === '' ||
        provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        provider.description.toLowerCase().includes(searchTerm.toLowerCase());
      return serviceMatch && searchMatch;
    });
  }, [selectedService, searchTerm]);

  useEffect(() => {
    setSelectedService(serviceQuery || 'All');
  }, [serviceQuery]);

  useEffect(() => {
    setSearchTerm(searchQuery || '');
  }, [searchQuery]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Find a Pro</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our network of trusted service providers.
        </p>
      </div>
      
      <div className="sticky top-16 bg-background/95 z-40 py-4 mb-8">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name or keyword..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full h-12 pl-10"
          />
        </div>
        
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          <Button 
            variant={selectedService === 'All' ? 'default' : 'outline'}
            onClick={() => setSelectedService('All')}
            className="rounded-full flex-shrink-0"
          >
            All Services
          </Button>
          {serviceCategories.map(category => (
            <Button
              key={category.id}
              variant={selectedService === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedService(category.name)}
              className="rounded-full flex-shrink-0"
            >
              <category.icon className="mr-2 h-4 w-4" />
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {filteredProviders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProviders.map(provider => {
            const avatarImage = PlaceHolderImages.find(img => img.id === provider.imageId);
            return (
              <Card key={provider.id} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
                <div className="p-6 flex-grow">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="h-16 w-16 border-2 border-primary/20">
                      {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={provider.name} data-ai-hint={avatarImage.imageHint}/>}
                      <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold font-headline">{provider.name}</h2>
                      <Badge variant="secondary" className="mt-1">{provider.service}</Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <StarRating rating={provider.rating} />
                    <span className="text-sm text-muted-foreground">({provider.reviewsCount} reviews)</span>
                  </div>

                  <p className="text-muted-foreground text-sm flex-grow">{provider.description}</p>
                </div>

                <div className="p-6 pt-0 bg-secondary/30">
                  <Button asChild className="w-full" variant="outline">
                    <Link href={`/providers/profile/${provider.id}`}>
                      View Profile & Schedule
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">No providers found. Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
