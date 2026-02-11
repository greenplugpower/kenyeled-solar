import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Sun, Zap, Leaf, DollarSign, CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

/**
 * Kenyeled - Home Page
 * Design: Modern Minimalist with Sustainability Focus
 * Color Palette: Forest Green (#1B5E20) + Solar Gold (#FFA500)
 * Typography: Poppins (headings) + Inter (body)
 */

export default function Home() {
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    privacyConsent: false,
  });

  const handleContactChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setContactForm((prev) => ({ ...prev, [name]: checked }));
    } else {
      setContactForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.privacyConsent) {
      alert("Please agree to the privacy notice to continue.");
      return;
    }
    // Form submission would be handled here
    console.log("Contact form submitted:", contactForm);
    alert("Thank you for your interest! We'll contact you soon.");
    setContactForm({ name: "", phone: "", email: "", message: "", privacyConsent: false });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Sun className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-primary">Kenyeled</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground hover:text-primary">
              Services
            </a>
            <a href="#benefits" className="text-foreground hover:text-primary">
              Benefits
            </a>
            <a href="#process" className="text-foreground hover:text-primary">
              Process
            </a>
            <a href="#contact" className="text-foreground hover:text-primary">
              Contact
            </a>
          </div>
          <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white pt-20 pb-32">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 leading-tight">
                Harness the Power of the Sun
              </h1>
              <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
                Kenyeled provides expert solar energy solutions for residential and commercial properties. Save money, reduce your carbon footprint, and enjoy clean energy for decades.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10"
                >
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/oBDpMIc9tuWKz6c1IeNgLI/sandbox/9CuJoTYgssw6VOk43MBSWR-img-1_1770143314000_na1fn_c29sYXItaGVyby1tYWlu.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvb0JEcE1JYzl0dVdLejZjMUllTmdMSS9zYW5kYm94LzlDdUpvVFlnc3N3NlZPazQzTUJTV1ItaW1nLTFfMTc3MDE0MzMxNDAwMF9uYTFmbl9jMjlzWVhJdGFHVnlieTF0WVdsdS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=omHvVYlH6JKVwmvwsbrvJfR5ODBazwHllC4xpEvF0bP6DBWK8ZStN3CEkX1~xOL6omzQgpm16eYmQN73PLQlWvvoBXyjOYsWhh4j-19dOnC2zXxb~UhWeXHuk8BJYlALi0CEy-i3HKvQY60hPO~jUxCisr3427ezpfFaMHfvjfxsolS99yIwvnjdOB4Ku70NpdRL8yk8~rkizs1ogf0F1ZEpTQplPk~8wTBOdyKd3zYTCPrt70E3wFRBtCXeZWc76ypAxScFnQ0zopkjHdkeZdNXEiKTPDNyI8UFYVjs6tw4YsXg3iBjwtXWwa~tqEgQKTLIHrWbzW1xIy5OL1EmdQ__"
                alt="Solar panels on residential rooftop"
                className="rounded-lg shadow-2xl w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Comprehensive solar solutions tailored to your energy needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sun,
                title: "Residential Solar",
                description:
                  "Custom solar systems designed for your home. Reduce energy bills and increase property value.",
              },
              {
                icon: Zap,
                title: "Commercial Solutions",
                description:
                  "Large-scale solar installations for businesses. Maximize ROI and sustainability goals.",
              },
              {
                icon: Leaf,
                title: "Maintenance & Support",
                description:
                  "Ongoing monitoring and maintenance to ensure peak system performance year-round.",
              },
            ].map((service, idx) => (
              <Card
                key={idx}
                className="p-8 border border-border hover:shadow-lg transition-all duration-300 bg-white"
              >
                <service.icon className="w-12 h-12 text-secondary mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section with Illustration */}
      <section id="benefits" className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8">
                Why Choose Kenyeled?
              </h2>
              <div className="space-y-6">
                {[
                  "Save up to 75% on energy bills",
                  "Increase your home's property value",
                  "Reduce carbon footprint by 4+ tons per year",
                  "25+ year system warranty",
                  "Expert installation and support",
                  "Federal tax credits and incentives",
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                    <p className="text-lg text-foreground">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/oBDpMIc9tuWKz6c1IeNgLI/sandbox/9CuJoTYgssw6VOk43MBSWR-img-4_1770143323000_na1fn_c29sYXItc2F2aW5ncy1pbGx1c3RyYXRpb24.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvb0JEcE1JYzl0dVdLejZjMUllTmdMSS9zYW5kYm94LzlDdUpvVFlnc3N3NlZPazQzTUJTV1ItaW1nLTRfMTc3MDE0MzMyMzAwMF9uYTFmbl9jMjlzWVhJdGMyRjJhVzVuY3kxcGJHeDFjM1J5WVhScGIyNC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ZRCTcqAY7gEyfK22mN~vqr8qPE3u34ll0hXeycg1bDptEYR~sPayF9Lrw~FsOGTKw9JnzoCs9zHQpzbi5lPOReAGV-bvhBp6thEl7rcvAJNLJk1-FFkK9Vh1uFjgIHf0VpH95XoavUNQ2N7P2h6C6~1hNX8i8JIzU6CB3N~unee9xyfYqHxR6GVfRlfjXe3jiMHXBReraoYuTG7lP-VJG8YEBi98c3t-WdsDxL~JcH06AI0tJXPfF4~V8r5gruF0JDxDlg4q2c5wVFCqYauSnpBwmCnGn97~Q7wvEsyUMWTfLkBjAxh1O6Rd2T7qV7Xn~OG4GYDPtsaW-e2~nwCWJg__"
                alt="Solar energy savings and benefits visualization"
                className="rounded-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Installation Process
            </h2>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              From consultation to energy production in four simple steps
            </p>
          </div>

          <div className="bg-white rounded-lg p-8">
            <img
              src="https://private-us-east-1.manuscdn.com/sessionFile/oBDpMIc9tuWKz6c1IeNgLI/sandbox/9CuJoTYgssw6VOk43MBSWR-img-3_1770143315000_na1fn_c29sYXItaW5zdGFsbGF0aW9uLXByb2Nlc3M.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvb0JEcE1JYzl0dVdLejZjMUllTmdMSS9zYW5kYm94LzlDdUpvVFlnc3N3NlZPazQzTUJTV1ItaW1nLTNfMTc3MDE0MzMxNTAwMF9uYTFmbl9jMjlzWVhJdGFXNXpkR0ZzYkdGMGFXOXVMWEJ5YjJObGMzTS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=OB45dHOutVdb0bo-0z-PbVqRBHlr4dUhCe6aE3Q7fawTchlaan98B-IWO2l0B7Jn9pf1llKjiOlVWG0PgRzEn5EZUI6nf0SVy8bDTetkfAQlp8WfeHMWqX5MlmLGfD7MsNWHroGY71J3~IHy~cvpGmH29a3a~unKEVjwHPgHmzXWiticAjyiihc0PUvbbXh2vB0-atEqnLex6eVhSdXk3Ch~oIEmgBHxcG~FyhqfC0t-ENAGJ7cEkTSO-0mN~1UnAT9smHEGg3I4z52K6Yw-pyrDCXJHga6krosOde1OdNqaTMQJCQzcWtuaHxAmVApzWFKQqZs~Zkb3oeAfVxT8nA__"
              alt="Solar installation process steps"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Get Your Free Solar Consultation
              </h2>
              <p className="text-lg text-foreground/70 mb-8">
                Ready to switch to clean, renewable energy? Contact Kenyeled Solar today for a free consultation and custom quote.
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-primary mb-2">Address</h3>
                  <p className="text-foreground/70">
                    10490 Linnington Court
                    <br />
                    Las Vegas, Nevada 89135
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-2">Phone</h3>
                  <p className="text-foreground/70">
                    <a href="tel:+1-702-497-2626" className="hover:text-primary">
                      (702) 497-2626
                    </a>
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-primary mb-2">Email</h3>
                  <p className="text-foreground/70">
                    <a href="mailto:support@kenyeled.com" className="hover:text-primary">
                      support@kenyeled.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <Card className="p-8 bg-card border border-border">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Full Name
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={contactForm.name}
                    onChange={handleContactChange}
                    placeholder="Your name"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleContactChange}
                    placeholder="(555) 123-4567"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    placeholder="your@email.com"
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    placeholder="Tell us about your solar needs..."
                    rows={4}
                    className="w-full"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded p-4">
                  <p className="text-sm text-foreground/70 mb-3">
                    <strong>Privacy Notice:</strong> By providing your phone number, you consent to receive SMS communications from Kenyeled about your solar inquiry. We respect your privacy and will not share your information.
                  </p>
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="privacy-consent"
                      name="privacyConsent"
                      checked={contactForm.privacyConsent}
                      onCheckedChange={(checked) =>
                        setContactForm((prev) => ({ ...prev, privacyConsent: checked as boolean }))
                      }
                    />
                    <label htmlFor="privacy-consent" className="text-sm text-foreground/70 cursor-pointer">
                      I agree to the Privacy Notice
                    </label>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3"
                >
                  Get Free Consultation
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sun className="w-6 h-6" />
                <span className="text-xl font-bold">Kenyeled</span>
              </div>
              <p className="text-white/80">
                Expert solar energy solutions for a sustainable future.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a href="#services" className="hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#benefits" className="hover:text-white">
                    Benefits
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-white">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="text-white/80 mb-2">
                10490 Linnington Court
                <br />
                Las Vegas, Nevada 89135
              </p>
              <p className="text-white/80">
                <a href="mailto:support@kenyeled.com" className="hover:text-white">
                  support@kenyeled.com
                </a>
              </p>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-white/70">
            <p>
              &copy; 2026 Kenyeled. All rights reserved. | Ken-Yeled LLC
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
