"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, Globe, Search, ShoppingBag, Smartphone, BookOpen, LayoutDashboard, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { appCategories, applications } from "@/content/portfolio";

const pageSize = 12;
type Platform = "" | "android" | "ios" | "web";

export function AppCatalog() {
  const searchId = useId();
  const filterId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [platform, setPlatform] = useState<Platform>("");
  const [limit, setLimit] = useState(pageSize);
  const searchInput = useRef<HTMLInputElement>(null);
  const appList = useRef<HTMLDivElement>(null);
  const nextFocusIndex = useRef<number | null>(null);

  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = applications.filter((app) => {
    const searchable = [app.name, app.knownAs, app.category, app.summary, ...(app.features ?? [])]
      .join(" ")
      .toLowerCase();
    const platforms = { android: app.googlePlay, ios: app.ios, web: app.website ?? app.caseStudy };
    return (
      terms.every((term) => searchable.includes(term)) &&
      (!category || app.category === category) &&
      (!platform || platforms[platform])
    );
  });

  const visible = matches.slice(0, limit);

  useEffect(() => {
    if (nextFocusIndex.current !== null) {
      const card = appList.current?.children.item(nextFocusIndex.current);
      if (card instanceof HTMLElement) card.focus();
    }
    nextFocusIndex.current = null;
  }, [limit]);

  function reset() {
    searchInput.current?.focus();
    setQuery("");
    setCategory("");
    setPlatform("");
    setLimit(pageSize);
  }

  return (
    <div className="space-y-8">
      {/* Category Pill Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => {
            setCategory("");
            setLimit(pageSize);
          }}
          className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${
            category === ""
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
          }`}
        >
          All Projects ({applications.length})
        </button>
        {appCategories.map((cat) => {
          const isActive = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(isActive ? "" : cat);
                setLimit(pageSize);
              }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer border ${
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search & Platform Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center max-w-4xl mx-auto">
        <div className="md:col-span-8 relative">
          <label className="sr-only" htmlFor={searchId}>
            Search applications
          </label>
          <Search className="h-4 w-4 text-muted-foreground absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            ref={searchInput}
            id={searchId}
            type="search"
            placeholder="Search apps by name, category, or feature…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(pageSize);
            }}
            className="pl-11"
          />
        </div>
        <div className="md:col-span-4 relative">
          <label className="sr-only" htmlFor={filterId}>
            Filter by platform
          </label>
          <select
            id={filterId}
            value={platform}
            onChange={(e) => {
              setPlatform(e.target.value as Platform);
              setLimit(pageSize);
            }}
            className="flex h-12 w-full appearance-none rounded-xl border border-input bg-card/60 backdrop-blur-xs px-4 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
          >
            <option value="">All platforms</option>
            <option value="android">Google Play</option>
            <option value="ios">App Store</option>
            <option value="web">Web &amp; case studies</option>
          </select>
          <ChevronDown className="h-4 w-4 text-muted-foreground absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-mono text-muted-foreground border-b border-border/40 pb-3">
        <p role="status">
          {matches.length === 1 ? "1 application" : `${matches.length} applications`}
          {visible.length < matches.length && ` · Showing ${visible.length}`}
        </p>
        {(query || category || platform) && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-primary font-semibold hover:underline cursor-pointer"
          >
            <span>Clear filters</span>
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* 1-to-4 Column Card Grid */}
      {visible.length ? (
        <div
          ref={appList}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {visible.map((app, index) => (
            <Card
              key={app.android ?? app.name}
              tabIndex={-1}
              style={{ animationDelay: `${Math.min(index % pageSize, 8) * 45}ms` }}
              className="animate-card-in group card-lift h-full flex flex-col overflow-hidden bg-card/85 backdrop-blur-xs border-border/80 hover:border-primary/45 transition-all duration-300"
            >
              <CardContent className="p-5 flex flex-col flex-1 space-y-4">
                <div className="flex items-start gap-3.5">
                  {app.icon ? (
                    <Image
                      src={app.icon}
                      width={48}
                      height={48}
                      alt=""
                      className="w-12 h-12 rounded-xl border border-border/70 bg-secondary object-cover shrink-0 group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <span className="w-12 h-12 rounded-xl border border-border/70 bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <Smartphone className="h-5 w-5" />
                    </span>
                  )}
                  <div className="min-w-0 space-y-1">
                    <Badge variant="secondary" className="text-[10px] px-2 py-0.5">
                      {app.category}
                    </Badge>
                    <h3 className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors break-words">
                      {app.name}
                    </h3>
                  </div>
                </div>

                {app.summary && (
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {app.summary}
                  </p>
                )}

                {app.features && (
                  <details className="text-xs text-muted-foreground group/details">
                    <summary className="inline-flex items-center gap-1 font-semibold text-primary cursor-pointer list-none select-none">
                      <span>Project details</span>
                      <ChevronDown className="h-3.5 w-3.5 transition-transform group-open/details:rotate-180" />
                    </summary>
                    <ul className="mt-2 space-y-1 list-disc pl-4 text-muted-foreground">
                      {app.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    {app.note && <p className="mt-2 text-[11px] italic text-muted-foreground/80">{app.note}</p>}
                  </details>
                )}

                {(app.googlePlay || app.ios || app.website || app.admin || app.caseStudy) && (
                  <div className="mt-auto pt-3 border-t border-border/30 flex flex-wrap gap-3">
                    {app.googlePlay && (
                      <a
                        href={app.googlePlay}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={app.name + " on Google Play"}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        <span>Play Store</span>
                      </a>
                    )}
                    {app.ios && (
                      <a
                        href={app.ios}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={app.name + " on the App Store"}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <Smartphone className="h-3 w-3" />
                        <span>App Store</span>
                      </a>
                    )}
                    {app.website && (
                      <a
                        href={app.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={app.name + " website"}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <Globe className="h-3 w-3" />
                        <span>Website</span>
                      </a>
                    )}
                    {app.admin && (
                      <a
                        href={app.admin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={app.name + " admin portal"}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <LayoutDashboard className="h-3 w-3" />
                        <span>Admin</span>
                      </a>
                    )}
                    {app.caseStudy && (
                      <a
                        href={app.caseStudy}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={app.name + " case study"}
                        className="inline-flex items-center space-x-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <BookOpen className="h-3 w-3" />
                        <span>Case study</span>
                      </a>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          No applications match your search. Try a different name, category, or platform.
        </div>
      )}

      {visible.length < matches.length && (
        <div className="flex justify-center pt-4">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => {
              nextFocusIndex.current = visible.length;
              setLimit(limit + pageSize);
            }}
          >
            Show more applications ({matches.length - visible.length} remaining)
            <ChevronDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
