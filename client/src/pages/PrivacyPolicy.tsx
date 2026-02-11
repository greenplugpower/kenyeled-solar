import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

/**
 * Privacy Policy Page
 * A2P 10DLC Compliance - SMS Data Sharing Disclosure
 */

export default function PrivacyPolicy() {
  const [smsForm, setSmsForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    optIn: false,
    optOut: false,
  });

  const handleSmsChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setSmsForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleOptInChange = (checked: boolean) => {
    setSmsForm((prev) => ({
      ...prev,
      optIn: checked,
      optOut: false, // Uncheck opt-out if opting in
    }));
  };

  const handleOptOutChange = (checked: boolean) => {
    setSmsForm((prev) => ({
      ...prev,
      optOut: checked,
      optIn: false, // Uncheck opt-in if opting out
    }));
  };

  const handleSmsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsForm.optIn && !smsForm.optOut) {
      alert("Please select either Opt-In or Opt-Out.");
      return;
    }
    console.log("SMS preference submitted:", smsForm);
    if (smsForm.optIn) {
      alert("Thank you for subscribing! You will receive updates via SMS.");
    } else {
      alert("You have been unsubscribed from SMS messages.");
    }
    setSmsForm({ firstName: "", lastName: "", phone: "", optIn: false, optOut: false });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <ArrowLeft className="w-5 h-5 text-primary" />
            <span className="text-xl font-bold text-primary">Kenyeled</span>
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="container py-16 max-w-4xl">
        <h1 className="text-5xl font-bold text-primary mb-2">Privacy Policy</h1>
        <p className="text-foreground/70 mb-8">
          Last Updated: February 2026
        </p>

        <div className="prose prose-lg max-w-none text-foreground space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              1. Introduction
            </h2>
            <p>
              Kenyeled ("we," "us," "our," or "Company") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and interact with our services.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              2. Information We Collect
            </h2>
            <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Personal Data:</strong> Name, email address, phone number, mailing address, and any other information you voluntarily provide through contact forms or inquiries.
              </li>
              <li>
                <strong>Device Information:</strong> Information about your device, including IP address, browser type, operating system, and pages visited.
              </li>
              <li>
                <strong>Usage Data:</strong> Information about how you interact with our website and services.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              3. SMS Communications & A2P 10DLC Compliance
            </h2>
            <p>
              <strong>Important SMS Disclosure:</strong> By providing your phone number through our contact forms or inquiry processes, you explicitly consent to receive SMS (text message) communications from Kenyeled Solar regarding:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Solar consultation inquiries and appointment confirmations</li>
              <li>Updates about your solar project</li>
              <li>Service notifications and important updates</li>
              <li>Marketing communications about our services (with your consent)</li>
            </ul>
            <p className="mt-4">
              <strong>No Data Sharing for Marketing:</strong> We do NOT share your mobile phone number or SMS data with third parties for marketing purposes. Your phone number is used exclusively for communications related to your inquiry and service with Kenyeled.
            </p>
            <p>
              <strong>Message Frequency:</strong> Message frequency varies. Standard message and data rates may apply. You can opt-out of SMS communications at any time by replying "STOP" to any message or contacting us directly.
            </p>
            <p>
              <strong>Opt-Out:</strong> To opt-out of SMS communications, reply "STOP" to any text message from us, or contact us at support@kenyeled.com or call us with your request.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              4. How We Use Your Information
            </h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Respond to your inquiries and provide customer service</li>
              <li>Send you SMS communications about your consultation and services</li>
              <li>Process and fulfill your requests for consultations and quotes</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations and regulations</li>
              <li>Send marketing communications (only with your explicit consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              5. Data Security
            </h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              6. Third-Party Disclosure
            </h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We may share information with service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              7. Your Rights
            </h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, or delete your data. To exercise these rights, please contact us at info@kenyeledsolar.com.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              8. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <div className="bg-card p-6 rounded-lg mt-4">
              <p className="font-semibold text-primary">Kenyeled Solar</p>
              <p>Ken-Yeled LLC</p>
              <p>10490 Linnington Court</p>
              <p>Las Vegas, Nevada 89135</p>
              <p className="mt-2">
                Email:{" "}
                <a href="mailto:support@kenyeled.com" className="text-primary hover:underline">
                  support@kenyeled.com
                </a>
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              9. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by updating the "Last Updated" date at the top of this page.
            </p>
          </section>
        </div>

        {/* SMS Opt-In Form */}
        <div className="mt-16 pt-12 border-t border-border">
          <h2 className="text-3xl font-bold text-primary mb-6">Subscribe to SMS Updates</h2>
          <p className="text-foreground/80 mb-6">
            Get exclusive updates and offers delivered directly to your phone.
          </p>
          
          <form onSubmit={handleSmsSubmit} className="bg-card p-8 rounded-lg border border-border max-w-md">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  First Name *
                </label>
                <Input
                  type="text"
                  name="firstName"
                  value={smsForm.firstName}
                  onChange={handleSmsChange}
                  placeholder="First name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Last Name *
                </label>
                <Input
                  type="text"
                  name="lastName"
                  value={smsForm.lastName}
                  onChange={handleSmsChange}
                  placeholder="Last name"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number *
                </label>
                <Input
                  type="tel"
                  name="phone"
                  value={smsForm.phone}
                  onChange={handleSmsChange}
                  placeholder="(702) 000-0000"
                  required
                />
              </div>

              <div className="space-y-3 py-4">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="sms-optin"
                    checked={smsForm.optIn}
                    onCheckedChange={handleOptInChange}
                  />
                  <label htmlFor="sms-optin" className="text-sm text-foreground/80 cursor-pointer">
                    ✓ Opt-In: I agree to receive recurring SMS messages from Kenyeled. Message frequency varies. Message and data rates may apply. Reply STOP to opt-out or HELP for help.
                  </label>
                </div>
                
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="sms-optout"
                    checked={smsForm.optOut}
                    onCheckedChange={handleOptOutChange}
                  />
                  <label htmlFor="sms-optout" className="text-sm text-foreground/80 cursor-pointer">
                    ✗ Opt-Out: I do NOT want to receive SMS messages from Kenyeled.
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold"
              >
                Subscribe Now
              </Button>
            </div>
          </form>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <Link href="/">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
