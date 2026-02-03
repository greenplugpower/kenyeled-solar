import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

/**
 * Terms of Service Page
 * A2P 10DLC Compliance - SMS Terms & Conditions
 */

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <ArrowLeft className="w-5 h-5 text-primary" />
            <span className="text-xl font-bold text-primary">Kenyeled Solar</span>
          </Link>
        </div>
      </nav>

      {/* Content */}
      <div className="container py-16 max-w-4xl">
        <h1 className="text-5xl font-bold text-primary mb-2">Terms of Service</h1>
        <p className="text-foreground/70 mb-8">
          Last Updated: February 2026
        </p>

        <div className="prose prose-lg max-w-none text-foreground space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing and using the Kenyeled Solar website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              2. Use License
            </h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on Kenyeled Solar's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on the website</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              3. SMS Terms & Conditions
            </h2>
            <p>
              <strong>Consent to SMS Communications:</strong> By providing your phone number through our website contact forms or inquiry processes, you expressly consent to receive SMS (text message) communications from Kenyeled Solar.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>
                <strong>Permitted Uses:</strong> SMS communications are limited to solar consultation inquiries, appointment confirmations, project updates, service notifications, and related business communications.
              </li>
              <li>
                <strong>Message Frequency:</strong> Message frequency will vary based on your inquiry and service needs. You will not receive more than necessary communications related to your solar project.
              </li>
              <li>
                <strong>Standard Rates Apply:</strong> Message and data rates may apply according to your mobile carrier's plan. Kenyeled Solar is not responsible for any charges imposed by your carrier.
              </li>
              <li>
                <strong>No Third-Party Sharing:</strong> Your phone number will not be shared with third parties for marketing or any other purpose without your explicit consent.
              </li>
              <li>
                <strong>Opt-Out Instructions:</strong> To opt-out of SMS communications, reply "STOP" to any text message from Kenyeled Solar, or contact us at info@kenyeledsolar.com or call our office.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              4. Disclaimer
            </h2>
            <p>
              The materials on Kenyeled Solar's website are provided on an 'as is' basis. Kenyeled Solar makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              5. Limitations
            </h2>
            <p>
              In no event shall Kenyeled Solar or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Kenyeled Solar's website, even if Kenyeled Solar or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              6. Accuracy of Materials
            </h2>
            <p>
              The materials appearing on Kenyeled Solar's website could include technical, typographical, or photographic errors. Kenyeled Solar does not warrant that any of the materials on its website are accurate, complete, or current. Kenyeled Solar may make changes to the materials contained on its website at any time without notice.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              7. Links
            </h2>
            <p>
              Kenyeled Solar has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Kenyeled Solar of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              8. Modifications
            </h2>
            <p>
              Kenyeled Solar may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              9. Governing Law
            </h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of the State of Nevada, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-primary mb-4">
              10. Contact Information
            </h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <div className="bg-card p-6 rounded-lg mt-4">
              <p className="font-semibold text-primary">Kenyeled Solar</p>
              <p>Ken-Yeled LLC</p>
              <p>10490 Linnington Court</p>
              <p>Las Vegas, Nevada 89135</p>
              <p className="mt-2">
                Email:{" "}
                <a href="mailto:info@kenyeledsolar.com" className="text-primary hover:underline">
                  info@kenyeledsolar.com
                </a>
              </p>
            </div>
          </section>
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
