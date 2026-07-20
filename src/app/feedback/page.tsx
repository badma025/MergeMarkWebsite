"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, CheckCircle, AlertCircle, Loader2, MessageSquare, ThumbsUp } from "lucide-react";

export default function FeedbackPage() {
  // Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("bug");
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Threads State
  const [threads, setThreads] = useState<any[]>([]);
  const [availableTags, setAvailableTags] = useState<any[]>([]);
  const [threadsLoading, setThreadsLoading] = useState(true);
  const [threadsError, setThreadsError] = useState("");

  useEffect(() => {
    async function fetchThreads() {
      try {
        const res = await fetch("/api/threads");
        if (!res.ok) throw new Error("Failed to load threads");
        const data = await res.json();
        setThreads(data.threads || []);
        setAvailableTags(data.availableTags || []);
      } catch (err) {
        console.error(err);
        setThreadsError("Could not load community feedback at this time.");
      } finally {
        setThreadsLoading(false);
      }
    }
    fetchThreads();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !feedback.trim()) return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title.trim(),
          category,
          feedback: feedback.trim()
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.error || "Failed to send feedback");
      }

      setStatus("success");
      setTitle("");
      setFeedback("");
      setCategory("bug");

      // Reset after 3 seconds
      setTimeout(() => {
        setStatus("idle");
      }, 3000);

    } catch (error: any) {
      console.error(error);
      setStatus("error");
      setErrorMessage(error.message || "Something went wrong. Please try again.");
    }
  };

  const inputClasses = "flex w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] py-12 px-4 sm:px-6">
      <div className="w-full max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Community Feedback & Roadmap
          </h1>
          <p className="text-muted-foreground md:text-lg max-w-[700px]">
            See live feature requests and bug reports from our Discord server. Found an issue or have a suggestion? Let us know below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="w-full">
            <Card className="bg-background/50 backdrop-blur border-border/50 w-full overflow-hidden">
              <CardHeader>
                <CardTitle className="text-xl">Feedback Form</CardTitle>
                <CardDescription>
                  Your feedback is sent directly to our development team for review.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    {/* Title Input */}
                    <div className="space-y-2">
                      <label htmlFor="title" className="text-sm font-medium leading-none">
                        Feedback Title
                      </label>
                      <input
                        id="title"
                        name="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="E.g., LaTeX parsing fails on fractional equations"
                        className={`h-10 ${inputClasses}`}
                        required
                        disabled={status === "sending" || status === "success"}
                      />
                    </div>

                    {/* Category Dropdown */}
                    <div className="space-y-2">
                      <label htmlFor="category" className="text-sm font-medium leading-none">
                        Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className={`h-10 ${inputClasses} appearance-none`}
                        required
                        disabled={status === "sending" || status === "success"}
                      >
                        <option value="bug">Bug Report</option>
                        <option value="feature">Feature Request</option>
                      </select>
                    </div>

                    {/* Description Textarea */}
                    <div className="space-y-2">
                      <label htmlFor="feedback" className="text-sm font-medium leading-none">
                        Description
                      </label>
                      <textarea
                        id="feedback"
                        name="feedback"
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Describe your issue or feature request in detail..."
                        className={`min-h-[200px] resize-y ${inputClasses}`}
                        required
                        disabled={status === "sending" || status === "success"}
                      />
                    </div>
                  </div>

                  {status === "error" && (
                    <div className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 p-3 rounded-md border border-destructive/20">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <p>{errorMessage}</p>
                    </div>
                  )}

                  {status === "success" && (
                    <div className="flex items-center gap-2 text-green-500 text-sm bg-green-500/10 p-3 rounded-md border border-green-500/20">
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <p>Feedback sent successfully! Thank you.</p>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <Button
                      type="submit"
                      disabled={!title.trim() || !feedback.trim() || status === "sending" || status === "success"}
                      className="w-full sm:w-auto min-w-[150px]"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : status === "success" ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Sent
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Submit Feedback
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Live Threads */}
          <div className="w-full space-y-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="font-semibold leading-none tracking-tight text-xl">Live Discussions</h3>
              <p className="text-sm text-muted-foreground">
                Top requested features and active bug reports from our community forum.
              </p>
            </div>

            <div className="space-y-4">
              {threadsLoading ? (
                // Skeleton Loader
                [...Array(3)].map((_, i) => (
                  <div key={i} className="w-full p-5 rounded-xl border border-border/50 bg-background/50 backdrop-blur animate-pulse">
                    <div className="h-5 bg-border/50 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-border/50 rounded w-1/4"></div>
                  </div>
                ))
              ) : threadsError ? (
                // Error State
                <div className="flex flex-col items-center justify-center p-8 text-center border border-border/50 rounded-xl bg-background/50">
                  <AlertCircle className="w-8 h-8 text-muted-foreground mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">{threadsError}</p>
                </div>
              ) : threads.length === 0 ? (
                // Empty State
                <div className="flex flex-col items-center justify-center p-8 text-center border border-border/50 rounded-xl bg-background/50">
                  <MessageSquare className="w-8 h-8 text-muted-foreground mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">No active threads found.</p>
                </div>
              ) : (
                // Loaded Threads
                threads.map((thread) => (
                  <div key={thread.id} className="w-full p-5 flex flex-col justify-between rounded-xl border border-border/50 bg-background/50 backdrop-blur hover:bg-background/80 transition-colors">
                    <h4 className="font-medium mb-3 text-foreground/90">{thread.name}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex flex-wrap gap-2">
                        {thread.applied_tags?.map((tagId: string) => {
                          const tag = availableTags.find((t: any) => t.id === tagId);
                          if (!tag) return null;
                          
                          // Dynamically style based on common tag names
                          const isBug = tag.name.toLowerCase().includes("bug");
                          const isFeature = tag.name.toLowerCase().includes("feature");
                          const className = isBug 
                            ? "text-destructive border-destructive/20 bg-destructive/10"
                            : isFeature
                            ? "text-green-500 border-green-500/20 bg-green-500/10"
                            : "text-muted-foreground border-border bg-accent/50";
                            
                          return (
                            <span key={tagId} className={`flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full border font-medium ${className}`}>
                              {tag.emoji_name && <span>{tag.emoji_name}</span>}
                              {tag.name}
                            </span>
                          );
                        })}
                        {(!thread.applied_tags || thread.applied_tags.length === 0) && (
                          <span className="text-xs px-2.5 py-0.5 rounded-full border font-medium text-muted-foreground border-border bg-accent/50">
                            Discussion
                          </span>
                        )}
                      </div>
                      
                      {/* Upvotes */}
                      {thread.upvotes !== undefined && (
                        <div className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground bg-accent/30 px-2 py-1 rounded-md border border-border/50">
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{thread.upvotes}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
