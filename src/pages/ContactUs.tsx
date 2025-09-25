import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactUs() {
  useEffect(() => {
    document.title = 'Contact Us | PocketFinds';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="px-6 py-12">
          <div className="prose prose-neutral dark:prose-invert max-w-4xl mx-auto">
            <h1 className="mb-6">Contact Us</h1>
            <div>
              <p>You may contact us using the information below: &nbsp;</p>
              <p><strong>Merchant Legal Entity Name:</strong> ZAHEER PATEL &nbsp;<br />
              <strong>Registered Address:</strong> Bajrangpura, Piplya Malhar, Mhow Indore MADHYA PRADESH 453441 &nbsp;<br />
              <strong>Operational Address:</strong> Bajrangpura, Piplya Malhar, Mhow Indore MADHYA PRADESH 453441 &nbsp;<br />
              <strong>Telephone No:</strong> +91 9589260910 &nbsp;<br />
              <strong>E-Mail ID:</strong> pocketfinds.store@gmail.com &nbsp;</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}


