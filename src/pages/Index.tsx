import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, TrendingUp, CheckCircle } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Fedex Loans and Investments
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Hero Section */}
        <section className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent-foreground px-6 py-3 rounded-full border border-accent/20 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <CheckCircle className="w-5 h-5" />
            <span className="font-semibold">Congratulations! You're Eligible</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-foreground leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            Fast, Reliable Investment Solutions
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Get started with our proven investment plans designed to help you achieve your financial goals quickly and securely.
          </p>
        </section>

        {/* Investment Plans */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold text-foreground mb-3 flex items-center justify-center gap-2">
              <TrendingUp className="w-8 h-8 text-accent" />
              Investment Plans
            </h3>
            <p className="text-muted-foreground">Choose the plan that works best for you</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Plan 1 */}
            <Card className="relative overflow-hidden border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-in fade-in slide-in-from-left duration-700 delay-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-full" />
              <CardHeader>
                <CardTitle className="text-2xl">Standard Plan</CardTitle>
                <CardDescription className="text-base">Quick returns in 6 hours</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-muted-foreground">Investment:</span>
                    <span className="font-bold text-2xl text-foreground">$500</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-muted-foreground">Return:</span>
                    <span className="font-bold text-3xl text-accent">$15,000</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-2 border-t">
                    <span className="text-muted-foreground">Timeframe:</span>
                    <span className="font-semibold text-primary">6 Hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Plan 2 */}
            <Card className="relative overflow-hidden border-2 hover:border-accent/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-in fade-in slide-in-from-right duration-700 delay-400">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full" />
              <CardHeader>
                <CardTitle className="text-2xl">Premium Plan</CardTitle>
                <CardDescription className="text-base">Higher returns, same speed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-muted-foreground">Investment:</span>
                    <span className="font-bold text-2xl text-foreground">$700</span>
                  </div>
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-muted-foreground">Return:</span>
                    <span className="font-bold text-3xl text-accent">$25,000</span>
                  </div>
                  <div className="flex justify-between items-center text-sm pt-2 border-t">
                    <span className="text-muted-foreground">Timeframe:</span>
                    <span className="font-semibold text-primary">6 Hours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Contact Section */}
        <section className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-700 delay-500">
          <Card className="border-2 shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Get Started Today</CardTitle>
              <CardDescription className="text-base">
                Contact Bobbi for your appointment, more information, and disbursement of your funds
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <a
                  href="tel:+18654659716"
                  className="flex items-center gap-3 p-4 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/5 transition-all group"
                >
                  <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-muted-foreground font-medium">Call Bobbi</div>
                    <div className="font-semibold text-foreground">+1 (865) 465‑9716</div>
                  </div>
                </a>

                <a
                  href="mailto:Fedexloans1@gmail.com"
                  className="flex items-center gap-3 p-4 rounded-lg border-2 border-border hover:border-accent hover:bg-accent/5 transition-all group"
                >
                  <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm text-muted-foreground font-medium">Email Us</div>
                    <div className="font-semibold text-foreground break-all">Fedexloans1@gmail.com</div>
                  </div>
                </a>
              </div>

              <div className="pt-4 text-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
                  asChild
                >
                  <a href="tel:+18654659716">Schedule Your Appointment</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t mt-20 py-8 bg-card/50">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Fedex Loans and Investments. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
