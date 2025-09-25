import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ShippingPolicy() {
  useEffect(() => {
    document.title = 'Shipping Policy | PocketFinds';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="px-6 py-12">
          <div className="prose prose-neutral dark:prose-invert max-w-4xl mx-auto">
            <h1 className="mb-6">Shipping Policy</h1>
            <div>
              <p><strong>Last updated:</strong> September 23, 2025</p>
              <p>At PocketFinds, we strive to ensure that your shopping experience is smooth and hassle-free. This Shipping Policy outlines how we process, ship, and deliver your orders.</p>
              <h3>1. Shipping Locations</h3>
              <p>We currently deliver orders across India. International shipping is not available at this time.</p>
              <h3>2. Processing Time</h3>
              <ul>
                <li>Orders are processed within 1–2 business days after payment confirmation.</li>
                <li>Orders placed on weekends or public holidays will be processed on the next working day.</li>
              </ul>
              <h3>3. Delivery Timelines</h3>
              <ul>
                <li>Standard delivery time is <strong>3–7 business days</strong>, depending on your location.</li>
                <li>Deliveries to metro cities may arrive earlier, while remote or rural areas may take longer.</li>
                <li>Please note that delivery timelines are estimates and may vary due to courier delays, weather conditions, or other unforeseen events.</li>
              </ul>
              <h3>4. Shipping Charges</h3>
              <ul>
                <li>We offer <strong>free shipping on all prepaid orders above ₹999</strong>.</li>
                <li>For orders below ₹999, a flat shipping charge of ₹49 will apply.</li>
                <li>Cash on Delivery (COD), if available, may include an additional handling fee.</li>
              </ul>
              <h3>5. Tracking Your Order</h3>
              <ul>
                <li>Once your order has been shipped, you will receive an email and/or SMS with tracking details.</li>
                <li>You can track your shipment using the tracking number on the courier partner’s website.</li>
              </ul>
              <h3>6. Failed Deliveries</h3>
              <ul>
                <li>Please ensure that your shipping address and contact details are entered correctly at checkout.</li>
                <li>If a package is returned due to an incorrect address, refusal to accept, or repeated failed delivery attempts, we may charge an additional fee to reship the order.</li>
              </ul>
              <h3>7. Delays and Exceptions</h3>
              <p>While we partner with reliable courier companies, certain circumstances may cause delays, such as:</p>
              <ul>
                <li>Natural disasters, strikes, or lockdowns</li>
                <li>Service disruptions by courier partners</li>
                <li>Unexpected surges in demand (e.g., festive seasons)</li>
              </ul>
              <p>We will make every effort to keep you informed if such delays occur.</p>
              <h3>8. Damaged or Lost Packages</h3>
              <ul>
                <li>If your package arrives damaged or tampered with, please refuse delivery and contact us immediately.</li>
                <li>In the case of lost shipments, we will investigate with the courier partner and provide a suitable resolution (replacement or refund, as applicable).</li>
              </ul>
              <h3>9. Contact Us</h3>
              <p>For any questions regarding shipping, please reach out to us:</p>
              <p>📧 Email: pocketfinds.store@gmail.com &nbsp;<br />📍 Address: Bajrangpura, Piplya Malhar, Mhow, MP, 453441, IN</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}


