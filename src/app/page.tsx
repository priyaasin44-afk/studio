import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { serviceCategories } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-1');

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section className="relative h-[60vh] min-h-[400px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 px-4 text-center text-white">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-headline">
            Local Ace
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-primary-foreground/80">
            Your trusted partner for home services. Quality, reliability, and convenience at your fingertips.
          </p>
          <div className="w-full max-w-md">
            <form action="/providers">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  name="search"
                  placeholder="Search for a service or provider..."
                  className="h-12 pl-10 pr-24 rounded-full text-base"
                />
                <Button type="submit" className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full h-9">
                  Search
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline">
            Browse by Category
          </h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Find the right professional for every job around the house.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {serviceCategories.map((category) => (
            <Link key={category.id} href={category.href} className="group">
              <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 hover:border-primary">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-headline">{category.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{category.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 my-16">
        <Card className="bg-primary/5 border-primary/20">
          <div className="grid md:grid-cols-2 items-center">
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-bold tracking-tight font-headline">Ready to get started?</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Explore top-rated professionals in your area and book your next home service in just a few clicks.
              </p>
              <Button asChild size="lg" className="mt-6">
                <Link href="/providers">
                  Find a Provider <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="hidden md:block h-full">
              <div className="h-full w-full rounded-r-lg bg-gradient-to-l from-primary/10 to-transparent p-4">
                  <div className="h-full w-full rounded-md bg-cover bg-center" style={{backgroundImage: `url(${heroImage?.imageUrl})`}} />
              </div>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
