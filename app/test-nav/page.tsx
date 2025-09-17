export default function TestNavigation() {
  return (
    <div className="pt-20">
      {/* Test sections for navigation */}
      <section id="home" className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Navigation Test - Home Section
          </h1>
          <p className="text-xl text-gray-600">This is the home section for testing navigation.</p>
        </div>
      </section>

      <section id="services" className="min-h-screen bg-white flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Services Section</h2>
          <p className="text-xl text-gray-600">This is the services section for testing navigation.</p>
        </div>
      </section>

      <section id="case-studies" className="min-h-screen bg-gray-50 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Case Studies Section</h2>
          <p className="text-xl text-gray-600">This is the case studies section for testing navigation.</p>
        </div>
      </section>

      <section id="about" className="min-h-screen bg-white flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About Section</h2>
          <p className="text-xl text-gray-600">This is the about section for testing navigation.</p>
        </div>
      </section>

      <section id="contact" className="min-h-screen bg-indigo-600 text-white flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Contact Section</h2>
          <p className="text-xl">This is the contact section for testing navigation.</p>
        </div>
      </section>
    </div>
  )
}