"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Your AI-Powered Health & Nutrition Advisor
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
                Get personalized nutrition recommendations, calorie predictions, and diet suggestions powered by
                artificial intelligence.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto">
                    Get Started
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">Why Choose FitMate?</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Personalized Recommendations",
                  description: "Get nutrition advice tailored to your age, weight, height, and activity level.",
                },
                {
                  title: "Calorie Predictions",
                  description: "Accurate calorie intake predictions based on your personal health metrics.",
                },
                {
                  title: "AI Chat Support",
                  description: "Chat with our AI advisor for instant diet suggestions and health tips.",
                },
              ].map((feature, idx) => (
                <div key={idx} className="p-6 border border-border rounded-lg hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-primary mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Health?</h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of users who are already achieving their health goals with NutriAI.
            </p>
            <Link href="/signup">
              <Button size="lg" variant="secondary">
                Start Your Journey Today
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
