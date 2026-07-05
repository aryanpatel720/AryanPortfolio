"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, MapPin, Calendar, Clock, Loader2, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { contactContent } from "@/content";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  company: z.string().optional(),
  budget: z.string().min(1, { message: "Please select a budget range." }),
  timeline: z.string().min(1, { message: "Please specify your target timeline." }),
  brief: z.string().min(10, { message: "Project details must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      budget: "",
      timeline: "",
      brief: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const text = `Hi Aryan,

My name is ${data.name}${data.company ? ` from ${data.company}` : ""}.
I would like to discuss a project:

*Budget:* ${data.budget}
*Timeline:* ${data.timeline}
*Brief:* ${data.brief}

You can contact me back at: ${data.email}`;

      const encodedText = encodeURIComponent(text);
      const whatsappUrl = `https://wa.me/917203001832?text=${encodedText}`;

      window.open(whatsappUrl, "_blank");
      toast.success("Redirecting to WhatsApp to send your project details!");
      reset();
    } catch (error: any) {
      toast.error("Something went wrong. Please try contacting via WhatsApp directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 section-bg-solid relative overflow-hidden transition-colors duration-200">
      <Container>
        {/* Section Header */}
        <SectionHeader
          badge="GET IN TOUCH"
          title={contactContent.heading}
          description={contactContent.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-12">
          {/* Left Column: Direct Contacts & Scheduling */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-card/30 border-border/80 p-6 md:p-8 space-y-6">
              <h3 className="text-xl font-bold text-foreground">
                Technical Partnership Options
              </h3>

              {/* Direct Info */}
              <div className="space-y-5 text-sm">
                <div className="flex items-center space-x-3 text-muted-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary border border-border/40 text-primary">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold">Direct Email</span>
                    <a href={`mailto:${contactContent.email}`} className="text-foreground font-semibold hover:underline">
                      {contactContent.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-muted-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary border border-border/40 text-primary">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold">Location</span>
                    <span className="text-foreground font-medium">{contactContent.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-muted-foreground">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary border border-border/40 text-primary">
                    <Clock className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold">Operating Times</span>
                    <span className="text-foreground font-medium">{contactContent.workingHours}</span>
                  </div>
                </div>
              </div>

              {/* Calendly Booking Trigger */}
              {contactContent.calendlyUrl && (
                <div className="pt-4 border-t border-border/20 space-y-3">
                  <div className="flex items-start space-x-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary border border-border/40 text-teal-500">
                      <Calendar className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold">Book a Video consultation</span>
                      <p className="text-xs text-muted-foreground leading-normal mt-0.5">
                        Prefer to jump straight onto a Google Meet / Zoom discovery session? Select a slot.
                      </p>
                    </div>
                  </div>
                  <Button
                    href={contactContent.calendlyUrl}
                    variant="outline"
                    className="w-full flex items-center justify-center text-xs py-3.5 border-border/60"
                  >
                    <span>Schedule 30-Min Discovery Meeting</span>
                    <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <Card className="bg-card/25 border-border/80 p-6 md:p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      placeholder="e.g. Sarah Jenkins"
                      {...register("name")}
                      className={errors.name ? "border-destructive focus:ring-destructive" : ""}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Work Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="e.g. sarah@company.com"
                      {...register("email")}
                      className={errors.email ? "border-destructive focus:ring-destructive" : ""}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Company / Organization
                  </label>
                  <Input
                    id="company"
                    placeholder="e.g. MedSync Solutions"
                    {...register("company")}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="budget" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Project Budget *
                    </label>
                    <select
                      id="budget"
                      {...register("budget")}
                      className="flex h-12 w-full rounded-xl border border-input bg-card/45 backdrop-blur-xs px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    >
                      <option value="" disabled>Select a range...</option>
                      <option value="<$5k">&lt; $5,000</option>
                      <option value="$5k-$15k">$5,000 - $15,000</option>
                      <option value="$15k-$30k">$15,000 - $30,000</option>
                      <option value="$30k+">$30,000+</option>
                    </select>
                    {errors.budget && (
                      <p className="text-xs text-destructive mt-1">{errors.budget.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="timeline" className="text-xs font-bold uppercase tracking-wider text-foreground">
                      Target Timeline *
                    </label>
                    <select
                      id="timeline"
                      {...register("timeline")}
                      className="flex h-12 w-full rounded-xl border border-input bg-card/45 backdrop-blur-xs px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    >
                      <option value="" disabled>Select a timeline...</option>
                      <option value="Immediate">Immediate (&lt; 1 month)</option>
                      <option value="1-2 Months">1 - 2 Months</option>
                      <option value="3-6 Months">3 - 6 Months</option>
                      <option value="Flexible">Flexible / Ongoing Support</option>
                    </select>
                    {errors.timeline && (
                      <p className="text-xs text-destructive mt-1">{errors.timeline.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="brief" className="text-xs font-bold uppercase tracking-wider text-foreground">
                    Project Brief & Objectives *
                  </label>
                  <Textarea
                    id="brief"
                    placeholder="Describe the product requirements, target audience, specific features, and technical constraints."
                    {...register("brief")}
                    className={errors.brief ? "border-destructive focus:ring-destructive font-sans" : "font-sans"}
                  />
                  {errors.brief && (
                    <p className="text-xs text-destructive mt-1">{errors.brief.message}</p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full flex items-center justify-center py-4 text-sm font-semibold rounded-xl cursor-pointer"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin mr-2 h-4 w-4" />
                      Processing Submission...
                    </>
                  ) : (
                    "Submit Project Proposal"
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
