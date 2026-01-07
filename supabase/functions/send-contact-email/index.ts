import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  name: string;
  email: string;
  message: string;
  portfolioOwnerEmail?: string;
  portfolioTitle: string;
  portfolioSlug: string;
}

async function sendEmail(to: string[], subject: string, html: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to,
      subject,
      html,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Failed to send email: ${error}`);
  }

  return response.json();
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      name,
      email,
      message,
      portfolioOwnerEmail,
      portfolioTitle,
      portfolioSlug,
    }: ContactEmailRequest = await req.json();

    console.log("Received contact form submission:", {
      name,
      email,
      portfolioTitle,
      portfolioSlug,
    });

    // Validate required fields
    if (!name || !email || !message) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.error("Invalid email format");
      return new Response(JSON.stringify({ error: "Invalid email format" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Send notification email to portfolio owner
    if (portfolioOwnerEmail) {
      console.log("Sending notification to portfolio owner:", portfolioOwnerEmail);
      
      const ownerEmailResponse = await sendEmail(
        [portfolioOwnerEmail],
        `New message from ${name} via your portfolio`,
        `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
            <div style="background: linear-gradient(135deg, #FF6B35 0%, #FF8B5E 100%); padding: 30px; border-radius: 12px 12px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 24px;">New Contact Message</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0 0;">From your portfolio: ${portfolioTitle}</p>
            </div>
            
            <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
              <div style="margin-bottom: 24px; padding-bottom: 24px; border-bottom: 1px solid #e5e7eb;">
                <p style="margin: 0 0 8px 0; font-size: 14px; color: #6b7280;">From:</p>
                <p style="margin: 0; font-size: 16px; color: #111827; font-weight: 600;">${name}</p>
                <p style="margin: 4px 0 0 0; font-size: 14px; color: #FF6B35;">${email}</p>
              </div>
              
              <div>
                <p style="margin: 0 0 12px 0; font-size: 14px; color: #6b7280;">Message:</p>
                <div style="background: #f9fafb; padding: 16px; border-radius: 8px; border-left: 4px solid #FF6B35;">
                  <p style="margin: 0; font-size: 15px; color: #374151; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                </div>
              </div>
              
              <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e5e7eb;">
                <a href="mailto:${email}" style="display: inline-block; background: #FF6B35; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Reply to ${name}</a>
              </div>
            </div>
            
            <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 24px;">
              This message was sent via your portfolio contact form.
            </p>
          </body>
          </html>
        `
      );

      console.log("Owner notification sent:", ownerEmailResponse);
    }

    // Send confirmation email to the sender
    console.log("Sending confirmation to sender:", email);
    
    const senderEmailResponse = await sendEmail(
      [email],
      `Thanks for reaching out, ${name}!`,
      `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9fafb;">
          <div style="background: linear-gradient(135deg, #FF6B35 0%, #FF8B5E 100%); padding: 30px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Message Received!</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
            <p style="font-size: 16px; color: #374151; line-height: 1.6;">Hi ${name},</p>
            
            <p style="font-size: 16px; color: #374151; line-height: 1.6;">
              Thank you for reaching out through the portfolio. Your message has been received and will be reviewed shortly.
            </p>
            
            <div style="background: #f9fafb; padding: 16px; border-radius: 8px; margin: 24px 0;">
              <p style="margin: 0 0 8px 0; font-size: 14px; color: #6b7280;">Your message:</p>
              <p style="margin: 0; font-size: 14px; color: #374151; line-height: 1.6; white-space: pre-wrap;">${message}</p>
            </div>
            
            <p style="font-size: 16px; color: #374151; line-height: 1.6;">
              You can expect a response soon!
            </p>
            
            <p style="font-size: 16px; color: #374151; line-height: 1.6; margin-top: 24px;">
              Best regards,<br>
              <strong style="color: #FF6B35;">${portfolioTitle}</strong>
            </p>
          </div>
          
          <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 24px;">
            This is an automated confirmation email.
          </p>
        </body>
        </html>
      `
    );

    console.log("Sender confirmation sent:", senderEmailResponse);

    return new Response(
      JSON.stringify({ success: true, message: "Emails sent successfully" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
};

serve(handler);
