"use client"

import type React from "react"
import { Clock, Sparkles, Palette } from "lucide-react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function HomePage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Check if email is valid
  const isValidEmail = (email: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regex.test(email);
  };

  // Disposable domain block
  const blockedDomains = [
  "mailinator.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  ];

  const isDisposableEmail = (email: string) => {
    const domain = email.split("@")[1]?.toLowerCase();
    return blockedDomains.includes(domain);
  };



  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate email
    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (isDisposableEmail(email)) {
      alert("Please use a real email address.");
      return;
    }

    // If email is valid
    setIsLoading(true);

    try {
      const res = await fetch("https://formspree.io/f/mnjqayjk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          source: "rescripa-landing-v1",
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setEmail("");
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 md:py-32 max-w-4xl mx-auto w-full">
        <div className="text-center space-y-8">
          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance leading-tight">
              Reply to reviews without the busywork
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              Rescripa generates thoughtful, natural replies to customer reviews—keeping your brand voice while you save
              time.
            </p>
          </div>

          {/* Email Signup */}
          <div className="w-full max-w-md mx-auto pt-4">
            {submitted ? (
              <div className="bg-muted p-4 rounded-lg text-center">
                <p className="text-foreground font-medium">Thanks for signing up!</p>
                <p className="text-muted-foreground text-sm mt-1">We'll be in touch soon with early access.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-card border-border"
                />
                <Button
                  type="submit"
                  disabled={isLoading || !email}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-6"
                >
                  {isLoading ? "Sending..." : "Get early access"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-card border-t border-border py-20 md:py-32 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {/* Benefit 1 */}
            <div className="space-y-3 text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Saves you time</h3>
              <p className="text-muted-foreground leading-relaxed">
                Stop spending hours crafting replies to every review. Let Rescripa handle the tedious part.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="space-y-3 text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Sounds natural</h3>
              <p className="text-muted-foreground leading-relaxed">
                Generated replies feel human and thoughtful—no robotic templates or generic responses.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="space-y-3 text-center md:text-left">
              <div className="flex justify-center md:justify-start">
                <Palette className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">Customize the tone</h3>
              <p className="text-muted-foreground leading-relaxed">
                Customize the tone to match your store's personality—professional, friendly, or somewhere in between.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Founder Note */}
      <section className="py-20 md:py-24 px-4 bg-background border-t border-border">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Social Proof */}
          <div className="text-center">
            <p className="text-muted-foreground italic">
              Built for real Shopify merchants who want better customer relationships, faster.
            </p>
          </div>

          {/* Founder Note */}
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <span className="font-medium text-foreground">Early days ahead:</span> We're building this for store
              owners like you. Feedback is welcome—we'll use it to make Rescripa better every single week.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 bg-card">
        <div className="max-w-4xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 Rescripa. Built for Shopify store owners.</p>
        </div>
      </footer>
    </main>
  )
}
