import { NextResponse } from "next/server";
import { Resource } from "sst";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const ses = new SESv2Client({});

function buildEmailContent(source: string) {
  if (source === "resume-waitlist") {
    return {
      subject: "You are on the Priority Waitlist — 1-on-1 Resume Re-Architecture",
      text: [
        "You are on the priority waitlist for a 1-on-1 Resume Re-Architecture session with Brandyn Ewanek.",
        "",
        "Monthly consultation slots are limited and offered first-come, first-served to this list.",
        "",
        "While you wait, you also have full access to the 90-Day Orchestrator Vault:",
        "https://skillshift.work/toolkit/vault",
        "",
        "— Brandyn Ewanek",
        "The Skill Shift: From Execution to Orchestration",
      ].join("\n"),
      html: [
        '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;max-width:560px;margin:0 auto;color:#18181b;line-height:1.6;">',
        '<p style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#dc2626;font-weight:700;">The Skill Shift</p>',
        '<h1 style="font-size:22px;margin:8px 0 16px;">You are on the Priority Waitlist</h1>',
        '<p>Thanks for joining the waitlist for a <strong>1-on-1 Resume Re-Architecture</strong> session. Monthly slots are limited and go to this list first.</p>',
        '<p>While you wait, you can access all six interactive frameworks in the <strong>90-Day Orchestrator Vault</strong> anytime:</p>',
        '<p style="margin:24px 0;"><a href="https://skillshift.work/toolkit/vault" style="background:#dc2626;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:6px;font-weight:600;display:inline-block;">Open the Orchestrator Vault &rarr;</a></p>',
        '<p style="color:#52525b;font-size:14px;">— Brandyn Ewanek<br/>Author of <em>The Skill Shift: From Execution to Orchestration</em></p>',
        "</div>",
      ].join(""),
    };
  }

  if (source.includes("bulk") || source.includes("speaking")) {
    return {
      subject: "Received: The Skill Shift Bulk Orders & Executive Workshop Inquiry",
      text: [
        "Thanks for reaching out regarding Corporate Bulk Orders or Executive Workshops for The Skill Shift.",
        "",
        "Brandyn has received your inquiry and will follow up directly with bulk pricing, workshop outlines, and available dates.",
        "",
        "In the meantime, feel free to explore the interactive 90-Day Toolkit Vault:",
        "https://skillshift.work/toolkit/vault",
        "",
        "— Brandyn Ewanek",
        "skillshift.work",
      ].join("\n"),
      html: [
        '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;max-width:560px;margin:0 auto;color:#18181b;line-height:1.6;">',
        '<p style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#2563eb;font-weight:700;">The Skill Shift &middot; Advisory</p>',
        '<h1 style="font-size:22px;margin:8px 0 16px;">Inquiry Received</h1>',
        '<p>Thanks for reaching out about corporate bulk copies or executive workshops. I will follow up directly with pricing, workshop outlines, and upcoming availability.</p>',
        '<p>In the meantime, you can preview the frameworks we use with leadership teams inside the vault:</p>',
        '<p style="margin:24px 0;"><a href="https://skillshift.work/toolkit/vault" style="background:#18181b;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:6px;font-weight:600;display:inline-block;">Preview the 90-Day Vault &rarr;</a></p>',
        '<p style="color:#52525b;font-size:14px;">— Brandyn Ewanek, CFA<br/>skillshift.work</p>',
        "</div>",
      ].join(""),
    };
  }

  return {
    subject: "Your Permanent Link: The 90-Day Orchestrator Toolkit Vault",
    text: [
      "Welcome to the control room.",
      "",
      "Here is your permanent link to the interactive 90-Day Orchestrator Toolkit Vault:",
      "https://skillshift.work/toolkit/vault",
      "",
      "Inside the vault:",
      "01. 80/20 AI Audit Matrix & 60-Minute Ctrl+C Tracker",
      "02. 4-Pillar Taste Rubric Scorecard",
      "03. Context Engineering Constraint Test & 3-Node Fracture Builder",
      "04. Orchestrator OKR Matrix & IT Compliance Pitch Scripts",
      "05. First 90 Days Action Plan Checklist (Weeks 1-12)",
      "06. Biological API vs. Orchestrator Resume Checklist",
      "",
      "Quick start: Open Tab 01 and run the 60-minute Ctrl+C Audit during your next work block.",
      "",
      "Ready to test your resume? Run the free AI Orchestrator Audit here:",
      "https://skillshift.work/resumeconsultation",
      "",
      "— Brandyn Ewanek",
      "Author of The Skill Shift: From Execution to Orchestration",
      "",
      "P.S. When you reach Month 3 (The Sovereign Megaphone) and want your Brand DNA and Taste Rubric enforced automatically, check out Resonate Campaigns: https://resonatecampaigns.com",
    ].join("\n"),
    html: [
      '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;max-width:560px;margin:0 auto;color:#18181b;line-height:1.6;">',
      '<p style="font-size:12px;letter-spacing:0.1em;text-transform:uppercase;color:#dc2626;font-weight:700;">The Skill Shift &middot; Companion Vault</p>',
      '<h1 style="font-size:24px;margin:8px 0 16px;">Your 90-Day Orchestrator Toolkit Is Unlocked</h1>',
      '<p>Bookmark this link — it is your permanent access to all six interactive frameworks from <em>The Skill Shift: From Execution to Orchestration</em>:</p>',
      '<p style="margin:24px 0;"><a href="https://skillshift.work/toolkit/vault" style="background:#dc2626;color:#ffffff;text-decoration:none;padding:14px 22px;border-radius:6px;font-weight:600;display:inline-block;">Open the 90-Day Toolkit Vault &rarr;</a></p>',
      '<ul style="padding-left:18px;color:#3f3f46;font-size:14px;">',
      '<li><strong>01.</strong> 80/20 AI Audit Matrix &amp; Ctrl+C Tracker</li>',
      '<li><strong>02.</strong> 4-Pillar Taste Rubric Scorecard</li>',
      '<li><strong>03.</strong> Context Engineering &amp; 3-Node Fracture Builder</li>',
      '<li><strong>04.</strong> Orchestrator OKR Matrix &amp; IT Pitch Scripts</li>',
      '<li><strong>05.</strong> First 90 Days Action Plan (Weeks 1-12)</li>',
      '<li><strong>06.</strong> Biological API vs. Orchestrator Resume Checklist</li>',
      '</ul>',
      '<p style="margin-top:20px;font-size:14px;"><strong>Your first 15-minute win:</strong> Open Tab 01 and run the Ctrl+C Audit during your next work block, or run your experience bullets through the free <a href="https://skillshift.work/resumeconsultation" style="color:#2563eb;">AI Resume Audit</a>.</p>',
      '<p style="color:#52525b;font-size:14px;margin-top:24px;">— Brandyn Ewanek<br/>Published by DataSimple.education</p>',
      '<p style="color:#71717a;font-size:13px;border-top:1px solid #e4e4e7;padding-top:14px;margin-top:20px;"><strong>P.S.</strong> Ready for Month 3 (The Sovereign Megaphone)? Enforce your Brand DNA and Taste Rubric automatically with <a href="https://resonatecampaigns.com" style="color:#2563eb;">Resonate Campaigns</a>.</p>',
      "</div>",
    ].join(""),
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const source = typeof body?.source === "string" ? body.source.trim().slice(0, 64) : "unknown";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const now = new Date().toISOString();

    // 1. Persist lead in DynamoDB
    await ddb.send(
      new PutCommand({
        TableName: Resource.LeadsTable.name,
        Item: {
          email,
          source,
          createdAt: now,
          updatedAt: now,
          status: "active",
        },
      })
    );

    const senderDomain = Resource.SkillShiftEmail.sender;
    const fromAddress = senderDomain.includes("@")
      ? senderDomain
      : "Brandyn Ewanek <hello@" + senderDomain + ">";

    // 2. Send welcome email via Amazon SES (fail-soft if SES is still in Sandbox mode)
    let emailSent = false;
    try {
      const content = buildEmailContent(source);

      await ses.send(
        new SendEmailCommand({
          FromEmailAddress: fromAddress,
          Destination: { ToAddresses: [email] },
          Content: {
            Simple: {
              Subject: { Data: content.subject, Charset: "UTF-8" },
              Body: {
                Text: { Data: content.text, Charset: "UTF-8" },
                Html: { Data: content.html, Charset: "UTF-8" },
              },
            },
          },
        })
      );
      emailSent = true;
    } catch (sesErr) {
      console.warn("[SKILL_SHIFT_SES_WARNING]", sesErr instanceof Error ? sesErr.message : String(sesErr));
    }

    // 3. Send instant owner alert for high-intent leads (waitlist, bulk orders, workshops)
    const isHighIntent = source === "resume-waitlist" || source.includes("bulk") || source.includes("speaking");
    if (isHighIntent) {
      const ownerEmail = process.env.OWNER_ALERT_EMAIL || "brandyn.ewanek@gmail.com";
      try {
        await ses.send(
          new SendEmailCommand({
            FromEmailAddress: fromAddress,
            Destination: { ToAddresses: [ownerEmail] },
            ReplyToAddresses: [email],
            Content: {
              Simple: {
                Subject: { Data: "[Skill Shift Lead] " + source + " — " + email, Charset: "UTF-8" },
                Body: {
                  Text: {
                    Data: [
                      "New high-intent lead on skillshift.work:",
                      "",
                      "Email: " + email,
                      "Source: " + source,
                      "Timestamp: " + now,
                      "",
                      "Hit Reply in your inbox to respond directly to this lead.",
                    ].join("\n"),
                    Charset: "UTF-8",
                  },
                },
              },
            },
          })
        );
      } catch (alertErr) {
        console.warn("[SKILL_SHIFT_OWNER_ALERT_WARNING]", alertErr instanceof Error ? alertErr.message : String(alertErr));
      }
    }

    return NextResponse.json({ ok: true, emailSent });
  } catch (err) {
    console.error("[SKILL_SHIFT_SUBSCRIBE_ERROR]", err);
    return NextResponse.json({ error: "Unable to process signup right now. Please try again." }, { status: 500 });
  }
}
