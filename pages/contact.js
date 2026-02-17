import { useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import SEO from '../components/seo/SEO'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, Calendar, CheckCircle2, AlertCircle, MapPin } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    company: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' | 'error' | null
  const [statusMessage, setStatusMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setStatusMessage(data.message || 'Thank you! We\'ll be in touch soon.')
        // Reset form
        setFormData({
          name: '',
          email: '',
          website: '',
          company: '',
          message: ''
        })
      } else {
        setSubmitStatus('error')
        setStatusMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
      setStatusMessage('Network error. Please check your connection and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }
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
                  {/* Success/Error Messages */}
                  {submitStatus === 'success' && (
                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-green-800 font-medium">Success!</p>
                        <p className="text-green-700 text-sm">{statusMessage}</p>
                      </div>
                    </div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-red-800 font-medium">Error</p>
                        <p className="text-red-700 text-sm">{statusMessage}</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input 
                          id="name" 
                          placeholder="John Doe" 
                          value={formData.name}
                          onChange={handleChange}
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input 
                          id="email" 
                          type="email"
                          placeholder="john@company.com" 
                          value={formData.email}
                          onChange={handleChange}
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="website">Website (optional)</Label>
                      <Input 
                        id="website" 
                        type="url"
                        placeholder="https://yourwebsite.com" 
                        value={formData.website}
                        onChange={handleChange}
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input 
                        id="company" 
                        placeholder="Your Company Name" 
                        value={formData.company}
                        onChange={handleChange}
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Tell us about your goals *</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about your current challenges and what you're hoping to achieve..."
                        className="min-h-[150px]"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg"
                      className="w-full bg-[var(--brand-red)] hover:bg-[var(--brand-red-dark)]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="mr-2">Submitting...</span>
                          <span className="animate-spin">⏳</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="mr-2 h-4 w-4" />
                          Book a Strategy Call
                        </>
                      )}
                    </Button>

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
                        href="mailto:contact@brandauthoritybuilders.com" 
                        className="text-sm text-gray-600 hover:text-[var(--brand-red)] transition"
                      >
                        contact@brandauthoritybuilders.com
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
                        href="tel:+917006615176" 
                        className="text-sm text-gray-600 hover:text-[var(--brand-red)] transition"
                      >
                        +91 7006615176
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--brand-red-soft)] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[var(--brand-red)]" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Address</div>
                      <p className="text-sm text-gray-600">
                        Building Q2, Aurum Q Parc, Thane - Belapur Rd, Reliance Corporate Park, MIDC Industrial Area, Ghansoli, Navi Mumbai, Maharashtra 400710
                      </p>
                    </div>
                  </div>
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
