import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Users, TrendingUp, Shield, Camera, Vote } from "lucide-react";
import heroImage from "@/assets/hero-civic.jpg";

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-civic-blue-light to-civic-green-light opacity-50" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Your Voice Matters
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Report community issues, gain support, and drive real change. 
              Connect directly with authorities and fellow citizens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start Reporting Issues
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-6"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful Features for Community Change</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to raise issues, build support, and create meaningful impact
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/20">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-blue-light rounded-lg flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Easy Issue Reporting</CardTitle>
                <CardDescription>
                  Post issues with rich descriptions, photos, and precise location data
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/20">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-green-light rounded-lg flex items-center justify-center mb-4">
                  <Vote className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Community Support</CardTitle>
                <CardDescription>
                  Upvote important issues to increase visibility and priority
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/20">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-orange-light rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-civic-orange" />
                </div>
                <CardTitle>Track Progress</CardTitle>
                <CardDescription>
                  Monitor issue status and see real progress updates from authorities
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/20">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-blue-light rounded-lg flex items-center justify-center mb-4">
                  <Camera className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Rich Media Support</CardTitle>
                <CardDescription>
                  Add photos and videos to provide clear evidence of issues
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/20">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-green-light rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Community Connect</CardTitle>
                <CardDescription>
                  Connect with neighbors and build a stronger community voice
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/20">
              <CardHeader>
                <div className="w-12 h-12 bg-civic-orange-light rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-civic-orange" />
                </div>
                <CardTitle>Verified & Secure</CardTitle>
                <CardDescription>
                  Secure platform with verified users and content moderation
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How Unity Grid Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple steps to make your voice heard and drive community change
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">Report Issues</h3>
              <p className="text-muted-foreground">
                Create an account and start reporting local issues with photos, descriptions, and location
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">Gain Support</h3>
              <p className="text-muted-foreground">
                Community members upvote important issues, increasing their visibility and priority
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-civic-orange rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Drive Change</h3>
              <p className="text-muted-foreground">
                Authorities respond to high-priority issues, creating real impact in your community
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">About Unity Grid</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Unity Grid is a community-driven platform that empowers citizens to report issues, 
                connect with their neighbors, and drive meaningful change in their local communities.
              </p>
              <p>
                Built with transparency and civic engagement at its core, Unity Grid bridges the gap 
                between citizens and authorities, ensuring every voice is heard and every issue matters.
              </p>
              <p>
                Our mission is to strengthen democracy at the grassroots level by providing a digital 
                space where community issues can be raised, supported, and resolved collaboratively.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of citizens already using Unity Grid to improve their communities
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            onClick={onGetStarted}
            className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Get Started Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;