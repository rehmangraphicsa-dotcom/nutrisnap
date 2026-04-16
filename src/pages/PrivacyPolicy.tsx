import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold font-display mb-2">Privacy Policy</h1>
          <p className="text-muted-foreground mb-8">Last updated: March 2026</p>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold font-display mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                NutriSnap ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website (collectively, the "Service").
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-display mb-4">2. Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Personal Information</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We collect information you provide directly, including:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2">
                    <li>Account registration information (email, password)</li>
                    <li>Profile information (name, age, weight, height)</li>
                    <li>Food logs and meal tracking data</li>
                    <li>Exercise and activity logs</li>
                    <li>Water intake tracking</li>
                    <li>Food photos uploaded for analysis</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Automatically Collected Information</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    When you use NutriSnap, we automatically collect certain information about your device and usage patterns, including IP address, device type, operating system, and app usage data.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-display mb-4">3. How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2">
                <li>Provide, maintain, and improve our Service</li>
                <li>Process and fulfill your requests</li>
                <li>Send you technical notices and support messages</li>
                <li>Analyze food photos and provide nutritional analysis</li>
                <li>Track your health metrics and progress</li>
                <li>Personalize your experience</li>
                <li>Detect and prevent fraudulent transactions and other illegal activities</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-display mb-4">4. Sharing Your Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. We may share your information with:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2">
                <li>Service providers who assist us in operating our Service</li>
                <li>AI analysis providers (for food image analysis)</li>
                <li>Law enforcement when required by law</li>
                <li>With your consent for other purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-display mb-4">5. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no security system is impenetrable, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-display mb-4">6. Data Retention</h2>
              <p className="text-muted-foreground leading-relaxed">
                We retain your personal information for as long as necessary to provide our Service and fulfill the purposes outlined in this Privacy Policy. You can request deletion of your account and associated data at any time by contacting us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-display mb-4">7. Your Privacy Rights</h2>
              <p className="text-muted-foreground leading-relaxed">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-2">
                <li>Right to access your personal information</li>
                <li>Right to correct inaccurate data</li>
                <li>Right to request deletion of your data</li>
                <li>Right to opt-out of certain data processing</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold font-display mb-4">8. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="text-muted-foreground mt-4">
                <p>Email: privacy@nutrisnap.app</p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
