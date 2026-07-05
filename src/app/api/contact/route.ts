import { NextResponse } from "next/server";
import { Resend } from "resend";
import * as z from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  brief: z.string().min(10),
});

const resendApiKey = process.env.RESEND_API_KEY;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate request body
    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form data.", details: result.error.format() },
        { status: 400 }
      );
    }

    const { name, email, company, budget, timeline, brief } = result.data;

    // Send email via Resend if API key is provided
    if (resendApiKey) {
      const resend = new Resend(resendApiKey);

      const emailResult = await resend.emails.send({
        from: "Aryan Portfolio <onboarding@resend.dev>", // Replace with verified domain in production
        to: "partner@aryan.dev", // Target destination
        replyTo: email,
        subject: `[Portfolio Link] New Project Brief: ${name}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e4e4e7; border-radius: 12px; background-color: #fafafa; color: #18181b;">
            <h2 style="color: #0d9488; margin-top: 0;">New Project Proposal</h2>
            <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 15px 0;" />
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Company:</strong> ${company || "N/A"}</p>
            <p><strong>Estimated Budget:</strong> ${budget}</p>
            <p><strong>Required Timeline:</strong> ${timeline}</p>
            <div style="margin-top: 20px; padding: 15px; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 8px;">
              <h4 style="margin: 0 0 10px 0; color: #71717a; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em;">Project Brief Details</h4>
              <p style="margin: 0; line-height: 1.6; white-space: pre-wrap; font-size: 14px;">${brief}</p>
            </div>
          </div>
        `,
      });

      return NextResponse.json({ success: true, data: emailResult });
    } else {
      // Mock response for development environments
      console.log("Local Dev Contact Form Submission:", result.data);
      return NextResponse.json({
        success: true,
        message: "Development Mock Success. To receive actual emails, set RESEND_API_KEY in your environment.",
      });
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to process message." },
      { status: 500 }
    );
  }
}
