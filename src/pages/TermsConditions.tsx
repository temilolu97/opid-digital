import { Link } from 'react-router-dom';

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <nav className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-blue-600">Home</Link>
              </li>
              <li>/</li>
              <li className="text-gray-900">Terms & Conditions</li>
            </ol>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Terms & Conditions
          </h1>
          <p className="text-lg text-gray-600">
            Last updated: January 2025
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
            <p className="text-gray-700 mb-6">
              By accessing and using the OPID DIGITAL website (www.opiddigital.com), you accept and agree to be bound by the terms 
              and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Products and Services</h3>
            <div className="mb-6">
              <p className="text-gray-700 mb-3">OPID DIGITAL offers the following products and services:</p>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Smartphones and mobile devices</li>
                <li>Tablets and computing devices</li>
                <li>Gadgets and accessories</li>
                <li>Warranty services</li>
                <li>Delivery services</li>
                <li>Customer support</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Ordering and Payment</h3>
            <div className="mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-2">Order Process</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>All orders are subject to availability</li>
                <li>We reserve the right to refuse or cancel any order</li>
                <li>Prices are subject to change without notice</li>
                <li>All prices are in Nigerian Naira (₦)</li>
              </ul>

              <h4 className="text-lg font-medium text-gray-900 mb-2">Payment Methods</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Bank transfers</li>
                <li>Credit/debit card payments</li>
                <li>Cash on delivery (Lagos only)</li>
              </ul>

              <h4 className="text-lg font-medium text-gray-900 mb-2">Payment Terms</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Full payment is required before order processing</li>
                <li>Payment must be made in Nigerian Naira</li>
                <li>We do not accept foreign currency payments</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Delivery and Shipping</h3>
            <div className="mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-2">Delivery Areas</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Primary delivery area: Lagos State, Nigeria</li>
                <li>Other Nigerian states: Delivery fees apply</li>
                <li>International shipping: Not available</li>
              </ul>

              <h4 className="text-lg font-medium text-gray-900 mb-2">Delivery Fees</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Free delivery in Lagos on orders over ₦250,000</li>
                <li>Standard delivery fee: ₦5,000 for orders under ₦250,000</li>
                <li>Express delivery: Additional fees may apply</li>
              </ul>

              <h4 className="text-lg font-medium text-gray-900 mb-2">Delivery Time</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Lagos: 1-3 business days</li>
                <li>Other states: 3-7 business days</li>
                <li>Delivery times may vary based on location and availability</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Warranty and Returns</h3>
            <div className="mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-2">Warranty</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>All products come with manufacturer warranty</li>
                <li>Warranty terms vary by product and manufacturer</li>
                <li>Warranty claims must be made within warranty period</li>
                <li>Physical damage and user error are not covered by warranty</li>
              </ul>

              <h4 className="text-lg font-medium text-gray-900 mb-2">Return Policy</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>5-day return policy for unused items</li>
                <li>Items must be in original condition and packaging</li>
                <li>Return shipping costs are the responsibility of the customer</li>
                <li>Refunds will be processed within 7-14 business days</li>
                <li>Used or damaged items are not eligible for return</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Product Information</h3>
            <div className="mb-6">
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Product descriptions and specifications are provided by manufacturers</li>
                <li>We strive for accuracy but do not guarantee product information</li>
                <li>Product images are for illustration purposes only</li>
                <li>Actual product may vary from images shown</li>
                <li>We are not responsible for manufacturer defects</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Customer Service</h3>
            <div className="mb-6">
              <h4 className="text-lg font-medium text-gray-900 mb-2">Support Channels</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Phone: 09068953350</li>
                <li>Email: bakare.olusegun2015@gmail.com</li>
                <li>Business hours: Monday-Friday 9:00 AM - 6:00 PM</li>
                <li>Saturday: 10:00 AM - 4:00 PM</li>
              </ul>

              <h4 className="text-lg font-medium text-gray-900 mb-2">Response Times</h4>
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                <li>Phone inquiries: Immediate during business hours</li>
                <li>Email inquiries: Within 24 hours</li>
                <li>Weekend inquiries: Next business day</li>
              </ul>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Limitation of Liability</h3>
            <p className="text-gray-700 mb-6">
              OPID DIGITAL shall not be liable for any indirect, incidental, special, consequential, or punitive damages, 
              including but not limited to loss of profits, data, use, goodwill, or other intangible losses, resulting from 
              your use of our services or products.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Privacy and Data Protection</h3>
            <p className="text-gray-700 mb-6">
              Your privacy is important to us. Please review our Privacy Policy, which also governs your use of our services, 
              to understand our practices regarding the collection and use of your personal information.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Intellectual Property</h3>
            <p className="text-gray-700 mb-6">
              The content on this website, including text, graphics, logos, images, and software, is the property of OPID DIGITAL 
              or its content suppliers and is protected by copyright and other intellectual property laws.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Governing Law</h3>
            <p className="text-gray-700 mb-6">
              These terms and conditions shall be governed by and construed in accordance with the laws of Nigeria. 
              Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Lagos State.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">11. Changes to Terms</h3>
            <p className="text-gray-700 mb-6">
              We reserve the right to modify these terms and conditions at any time. Changes will be effective immediately 
              upon posting on our website. Your continued use of our services constitutes acceptance of the modified terms.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">12. Contact Information</h3>
            <p className="text-gray-700 mb-6">
              For questions about these Terms & Conditions, please contact us:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700 mb-2"><strong>Business Name:</strong> OPID DIGITAL CONCEPT</p>
              <p className="text-gray-700 mb-2"><strong>Registration:</strong> BN: 8638619</p>
              <p className="text-gray-700 mb-2"><strong>Email:</strong> bakare.olusegun2015@gmail.com</p>
              <p className="text-gray-700 mb-2"><strong>Phone:</strong> 09068953350</p>
              <p className="text-gray-700">
                <strong>Address:</strong> No. 8, Hon. Oriolowo Street, Opp. Model College, 1 Oke Ira, Ajah, Lagos State, Nigeria
              </p>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions; 