import { supabase } from '@/lib/supabase'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY_MAIN)

export default async function handler(req, res) {

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed'
    })
  }

  try {

    const {
      name,
      email,
      website,
      company,
      message
    } = req.body

    // Validate required fields
    if (!name || !email || !message) {

      return res.status(400).json({
        error: 'Missing required fields: name, email, and message are required'
      })

    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {

      return res.status(400).json({
        error: 'Invalid email address'
      })

    }

    // Insert into Supabase
    const { data, error } = await supabase
      .from('contact_submissions')
      .insert([
        {
          name,
          email,
          website: website || null,
          company: company || null,
          message,
          submitted_at: new Date().toISOString(),
        },
      ])
      .select()

    if (error) {

      console.error('Supabase error:', error)

      return res.status(500).json({
        error: 'Failed to save your message. Please try again later.'
      })

    }

    // SEND EMAIL NOTIFICATION
    await resend.emails.send({

      from: 'Brand Authority Builders <contact@brandauthoritybuilders.com>',

      to: ['raghunathsingh@brandauthoritybuilders.com'],

      subject: `New Contact Form Submission - ${name}`,

      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">

          <h2>New Contact Form Submission</h2>

          <p><strong>Name:</strong> ${name}</p>

          <p><strong>Email:</strong> ${email}</p>

          <p><strong>Website:</strong> ${website || 'N/A'}</p>

          <p><strong>Company:</strong> ${company || 'N/A'}</p>

          <p><strong>Message:</strong></p>

          <p>${message}</p>

        </div>
      `
    })

    // Success response
    return res.status(200).json({
      success: true,
      message: 'Your message has been received! We\'ll get back to you within 24 hours.',
      data
    })

  } catch (error) {

    console.error('Server error:', error)

    return res.status(500).json({
      error: 'An unexpected error occurred. Please try again later.'
    })

  }
}