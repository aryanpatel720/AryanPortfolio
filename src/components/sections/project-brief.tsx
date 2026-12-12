"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export function ProjectBrief() {
  return (
    <Card className="bg-card/75 backdrop-blur-xs border-border/80 p-6 sm:p-8 md:p-10 shadow-sm">
      <form
        className="space-y-5"
        aria-labelledby="brief-title"
        method="post"
        onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const entries = [
            ["Name", fields.get("contactName")],
            ["Email", fields.get("email")],
            ["Company", fields.get("company")],
            ["Target budget", fields.get("budget")],
            ["Timeline", fields.get("timeline")],
            ["Project brief", fields.get("brief")],
          ];
          const message = entries
            .map(([label, value]) => {
              const text = String(value ?? "").trim();
              return text ? `${label}: ${text}` : "";
            })
            .filter(Boolean)
            .join("\n");
          const draft = new URL(site.whatsapp);
          draft.searchParams.set("text", message);
          window.location.assign(draft.href);
        }}
      >
        <div className="space-y-1">
          <h3 id="brief-title" className="text-2xl font-bold text-foreground tracking-tight">
            Share a Project Brief
          </h3>
          <p className="text-sm text-muted-foreground">
            Opens a prefilled WhatsApp draft for you to review and send.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5 text-sm font-medium text-foreground">
            <span>Name</span>
            <Input name="contactName" autoComplete="name" placeholder="Your name" required maxLength={100} />
          </label>
          <label className="block space-y-1.5 text-sm font-medium text-foreground">
            <span>Email</span>
            <Input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={200} />
          </label>
        </div>

        <label className="block space-y-1.5 text-sm font-medium text-foreground">
          <span>
            Company <span className="text-xs text-muted-foreground font-normal">(optional)</span>
          </span>
          <Input name="company" autoComplete="organization" placeholder="Company or project name" maxLength={120} />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5 text-sm font-medium text-foreground">
            <span>
              Budget <span className="text-xs text-muted-foreground font-normal">(optional)</span>
            </span>
            <Input name="budget" placeholder="e.g. ₹80,000" maxLength={100} />
          </label>
          <label className="block space-y-1.5 text-sm font-medium text-foreground">
            <span>
              Timeline <span className="text-xs text-muted-foreground font-normal">(optional)</span>
            </span>
            <Input name="timeline" placeholder="e.g. 8 weeks" maxLength={100} />
          </label>
        </div>

        <label className="block space-y-1.5 text-sm font-medium text-foreground">
          <span>Project brief</span>
          <Textarea
            name="brief"
            placeholder="Tell me what you are building, target platforms (Android, iOS, Web, ERP), and key workflows..."
            rows={4}
            required
            minLength={10}
            maxLength={1200}
          />
        </label>

        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto glow-ring">
          <span>Continue to WhatsApp</span>
          <ArrowUpRight className="ml-2 h-4 w-4" />
        </Button>
      </form>
    </Card>
  );
}
