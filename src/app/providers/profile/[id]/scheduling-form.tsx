'use client';

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useState } from "react";
import { Loader2, Send, CheckCircle, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { getSuggestedTimes } from "@/app/actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const FormSchema = z.object({
  preferences: z
    .string()
    .min(10, {
      message: "Please describe your needs in at least 10 characters.",
    })
    .max(300, {
      message: "Description must not be longer than 300 characters.",
    }),
})

export function SchedulingForm({ providerAvailability }: { providerAvailability: string }) {
  const { toast } = useToast()
  const [suggestedTimes, setSuggestedTimes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  })

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsLoading(true);
    setSuggestedTimes([]);
    setSelectedTime(null);
    const result = await getSuggestedTimes(data.preferences, providerAvailability);
    setIsLoading(false);
    if (result.suggestedTimeslots && result.suggestedTimeslots.length > 0) {
      setSuggestedTimes(result.suggestedTimeslots);
      toast({
        title: "We found some available slots!",
        description: "Please select a time that works for you.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "No slots found",
        description: "We couldn't find any matching times. Please try adjusting your request.",
      })
    }
  }
  
  function handleConfirmBooking() {
    if(!selectedTime) return;
    
    toast({
      title: "Booking Confirmed!",
      description: `Your appointment is scheduled for ${selectedTime}.`,
    });
    // Reset form
    form.reset({preferences: ''});
    setSuggestedTimes([]);
    setSelectedTime(null);
  }

  return (
    <Card className="border-none shadow-none">
       <CardHeader className="p-0 mb-4">
        <CardTitle>Schedule an Appointment</CardTitle>
        <CardDescription>Describe your needs and we'll suggest available times.</CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="preferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What do you need help with?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'My kitchen sink is leaking. I'm available tomorrow afternoon.'"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Be as specific as possible for better results.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Finding Times...
                </>
              ) : (
                <>
                 <Send className="mr-2 h-4 w-4" />
                 Get AI Suggestions
                </>
              )}
            </Button>
          </form>
        </Form>
        {suggestedTimes.length > 0 && (
          <div className="mt-6 space-y-4">
            <h4 className="font-semibold">Suggested Times:</h4>
            <div className="grid grid-cols-1 gap-2">
              {suggestedTimes.map((time, index) => (
                <Button 
                  key={index} 
                  variant={selectedTime === time ? "default" : "outline"}
                  onClick={() => setSelectedTime(time)}
                  className="w-full justify-start"
                >
                  <Clock className="mr-2 h-4 w-4" />
                  {time}
                </Button>
              ))}
            </div>
            <Button onClick={handleConfirmBooking} disabled={!selectedTime} className="w-full">
              <CheckCircle className="mr-2 h-4 w-4" />
              Confirm Booking
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
