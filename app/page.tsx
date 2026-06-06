"use client";

import Header from "@/components/ui/Header";
import { Button } from "@/components/ui/button";
import { SignInButton, SignedOut } from "@clerk/nextjs"; // Assuming these are from Clerk
import FeatureCard from "@/components/ui/FeatureCard"; // Assuming FeatureCard is a local component
import {MessageCircle,VideoIcon,Shield,Zap,Users,LucideIcon,} from "lucide-react";
export default function Home() {
  return (
    <div className="bg-white dark:bg-black text-foreground dark:text-foreground-dark flex flex-col min-h-screen">
      <main className="flex-1 flex flex-col items-center px-4 py-16 sm:px-6 text-center gap-20">
        <div className="max-w-4xl space-y-8 relative">
          {/*Background gradient*/}
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 opacity-30 blur-3xl" />
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
              connect instantly.
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 dark:from-pink-400 dark:via-red-400 dark:to-yellow-400">
                chat smarter.
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              THe modern messaging platform that combines lightning-fast chat and crystal-clear video calls in one seamless experience.
            </p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6">
          <SignedOut>
            <SignInButton mode="modal">
              <Button size="lg" className="text-lg px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                start chatting free
              </Button>
            </SignInButton>
          </SignedOut>
        </div>
        {/*social proof */}
        <div className="px-8">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by thousands of users worldwide
          </p>
          <div className="flex justify-center items-center gap-8 text-muted-foreground">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">50k+</div>
              <div className="text-sm">Active Users</div>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">1M+</div>
              <div className="text-sm">Messages Sent</div>
            </div>
            <div className="w-px h-8 bg-border"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">99.9%</div>
              <div className="text-sm">uptime</div>
            </div>
          </div>
        </div>
        {/* Enhanced features section */}
        <div className="w-full max-w-6xl">
          {/*section divider*/}
          <div className="w-full flex  items-center justify-center mb-16">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
            <div className="px-6">
              <div className="w-2 h-2 rounded-full bg-primary/60"></div>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
          </div>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">everything you need to stay connected</h2>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              powerful features designed for seamless communication and collaboration, whether you're chatting with friends or collaborating with teams.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            <FeatureCard
            icon={MessageCircle}
            title="instant messaging"
            description="lightning-fast text messaging with real-time delivery.
            chat with friends and colleagues seamlessly."
            />
            <FeatureCard
            icon={VideoIcon}
            title="HD video calls"
            description="crystal-clear video calls with high-definition quality.
            connect face-to-face from anywhere in the world."
            />
            <FeatureCard
            icon={Shield}
            title="privacy First"
            description="End-to-end encryption to ensure your conversations are secure and private.
            your data is safe with us.  "
            />
            <FeatureCard
            icon={Users}
            title="group chats"
            description="create and manage group chats for teams, projects, or social circles.
            collaborate and share ideas effortlessly."
            />
            <FeatureCard
              icon={Zap}
            title="lightning fast"
            description="optimized for speed and performance.
            experience lag-free messaging and video calls even on slower connections."
            />
          </div>
        </div>
        {/* Enhanced CTA Section */}
        <div className="w-full max-w-4xl ">
          <div className="rounded-2xl border bg-gradient-to-br form-primary/5 to-primary/10 p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to elevate your communication?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of users who trust our platform for their messaging and video call needs. Sign up now and experience the future of communication.
            </p>
            <SignedOut>
              <SignInButton mode="modal">
                <Button size="lg" className="text-lg px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                  Get started for free
                </Button>
              </SignInButton>
            </SignedOut>
          </div>
          <div className="flex judstify-center flex-col sm:flex-row items-center gap-6 mt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              No cradit card required
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              Free forever plan
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              Setup in 30 seconds
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
        </div>
        <span className="text-xl font-bold tracking-tight">Beam</span>
        <p className="text-sm text-muted-foreground text-center mt-1">
          The Future of communication
        </p>
      </div>
      <div className="flex items-center gap-8">
        <a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Polithe</a>
        <a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</a>
        <a href="#" className="text-sm text-muted-foreground hover:text-primary">Support</a>
      </div>
      


      <div className="border-t mt-8 pt-6 text-center">
        <p className="text-sm text-muted-foreground">
          2026 Beam. This is a Demo. we have no affiliation with any of the 
          brands mentioned in the video including Bean,-any usag is purely
          educational,- in  the event of any infringement,- please contact us
          and we will remove the content immediately.
        </p>
      </div>
    </footer>
    </div>
  );
}
