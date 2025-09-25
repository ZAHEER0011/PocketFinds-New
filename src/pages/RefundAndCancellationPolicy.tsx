import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RefundAndCancellationPolicy() {
  useEffect(() => {
    document.title = 'Refund and Cancellation Policy | PocketFinds';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="px-6 py-12">
          <div className="prose prose-neutral dark:prose-invert max-w-4xl mx-auto">
            <h1 className="mb-6">Refund and Cancellation Policy</h1>
            <div>
              <p>At PocketFinds, we want you to love your shopping experience. If for any reason you’re not satisfied with your purchase, we make returns and refunds simple and hassle-free.</p>
              <h3>Returns</h3>
              <ul>
                <li>We accept returns within 10 days of delivery.</li>
                <li>To qualify, items must be unused, undamaged, and returned in their original packaging.</li>
                <li>Free return shipping is provided on all eligible returns.</li>
                <li>No restocking fees will be applied.</li>
              </ul>
              <h3>Refunds</h3>
              <ul>
                <li>Once your return is received and inspected, you will be notified of the approval status.</li>
                <li>Approved refunds will be issued to your original payment method.</li>
                <li>Refunds typically take 5–10 business days to reflect, depending on your bank or payment provider.</li>
              </ul>
              <h3>Exclusions</h3>
              <ul>
                <li>Items marked as Final Sale or non-returnable cannot be returned.</li>
                <li>Customized or personalized items are only eligible for return if defective or damaged.</li>
              </ul>
              <h3>Damaged or Incorrect Items</h3>
              <p>If your order arrives damaged, defective, or incorrect, please contact our support team within 48 hours of delivery. We’ll arrange a prompt replacement or full refund at no extra cost.</p>
              <h3>Cancellations</h3>
              <ul>
                <li>Orders can be canceled within 24 hours of purchase, provided they haven’t been processed or shipped.</li>
              </ul>
              <h3>Need Help?</h3>
              <p>For questions about returns, exchanges, or refunds, please reach us at pocketfinds.store@gmail.com</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}


