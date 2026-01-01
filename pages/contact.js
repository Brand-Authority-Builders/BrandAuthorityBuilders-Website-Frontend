import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Calendar, Send } from "lucide-react"

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col">
      <SEO title="Contact — Brand Authority Builders" />
      <Header />
      
      <main className="flex-1 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-12">
          
          {/* Header Section */}
          <div className="text-center mb-12">
            <Badge 
              variant="secondary" 
              className="mb-4 bg-[var(--brand-red-soft)] text-[var(--brand-red)]"
            >
              Get in Touch
            </Badge>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Contact / Book a Call
            </h1>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
              Ready to grow your organic traffic? Book a strategy call and we&apos;ll show you 3 quick wins you can implement in 30 days.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Contact Form - Takes 2 columns */}
            <div className="md:col-span-2">
              <Card className="shadow-lg border-gray-200">
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we&apos;ll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input 
                          id="name" 
                          placeholder="John Doe" 
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input 
                          id="email" 
                          type="email"
                          placeholder="john@company.com" 
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="website">Website (optional)</Label>
                      <Input 
                        id="website" 
                        type="url"
                        placeholder="https://yourwebsite.com" 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input 
                        id="company" 
                        placeholder="Your Company Name" 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Tell us about your goals *</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about your current SEO challenges and what you're hoping to achieve..."
                        className="min-h-[150px]"
                        required
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button 
                        type="submit" 
                        size="lg"
                        className="flex-1 bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
                      >
                        <Calendar className="mr-2 h-4 w-4" />
                        Book a Strategy Call
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline"
                        size="lg"
                        className="flex-1"
                      >
                        <Send className="mr-2 h-4 w-4" />
                        Get Free SEO Plan
                      </Button>
                    </div>

                    <p className="text-xs text-gray-500 text-center">
                      By submitting this form, you agree to our privacy policy. We&apos;ll never share your information.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info Sidebar - Takes 1 column */}
            <div className="space-y-6">
              
              {/* Contact Details Card */}
              <Card className="shadow-lg border-gray-200">
                <CardHeader>
                  <CardTitle className="text-xl">Contact Details</CardTitle>
                  <CardDescription>
                    Reach out to us directly
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--brand-red-soft)] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[var(--brand-red)]" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Email</div>
                      <a 
                        href="mailto:hello@example.com" 
                        className="text-sm text-gray-600 hover:text-[var(--brand-red)] transition"
                      >
                        hello@example.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--brand-red-soft)] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[var(--brand-red)]" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Phone</div>
                      <a 
                        href="tel:+1234567890" 
                        className="text-sm text-gray-600 hover:text-[var(--brand-red)] transition"
                      >
                        +1 (234) 567-890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--brand-red-soft)] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[var(--brand-red)]" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Location</div>
                      <p className="text-sm text-gray-600">
                        US & UK Timezones
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Info Card */}
              <Card className="shadow-lg border-[var(--brand-red)] bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-3">What to expect</h3>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Response within 24 hours</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Free SEO audit included</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>No commitment required</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Custom strategy roadmap</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
