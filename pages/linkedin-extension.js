import Head from 'next/head'
import Layout from '../components/layout/Layout'
import SEO from '../components/seo/SEO'

export default function LinkedInExtension() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Brand Authority Builders LinkedIn Chrome Extension",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Chrome",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "Instantly reveal verified work emails and direct dials while you browse LinkedIn. Turn cold profiles into warm leads with one click."
  }

  return (
    <Layout>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <style>{`
          .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
          }
        `}</style>
      </Head>

      <SEO
        title="LinkedIn Chrome Extension - Find B2B Contacts Instantly"
        description="Reveal verified work emails and direct dials while browsing LinkedIn. Turn cold profiles into warm leads with one click."
      />

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32 bg-white dark:bg-gray-900">
        {/* Background gradient blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-50 dark:bg-red-900/10 blur-3xl opacity-60"></div>
          <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-50 dark:bg-orange-900/10 blur-3xl opacity-60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Column - Text Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-900/20 text-red-500 text-sm font-semibold mb-6 border border-red-100 dark:border-red-900/30">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                Trusted by sales pros globally
              </div>

              <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
                Find any B2B contact <br />
                <span className="text-red-500">in seconds</span>
              </h1>

              <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Instantly reveal verified work emails and direct dials while you browse LinkedIn. Turn cold profiles into warm leads with one click.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="https://chromewebstore.google.com/detail/brand-authority-builders/doocgmhlgnbohigglccfoopdmggdlfig?pli=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center text-center gap-2 bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5"
                >
                  <span className="material-icons-outlined">extension</span>
                  <span>Add to Chrome</span>
                </a>
                <a
                  href="https://calendly.com/arnav-brandauthoritybuilders/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center text-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <span>Contact for free trial and activation</span>
                </a>
              </div>
            </div>

            {/* Right Column - LinkedIn Profile Mockup */}
            <div className="relative lg:pl-10">
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                {/* LinkedIn Header */}
                <div className="h-16 bg-[#0077b5] w-full relative">
                  <div className="absolute -bottom-10 left-6">
                    <div className="w-20 h-20 rounded-full border-4 border-white dark:border-gray-800 bg-gray-200 overflow-hidden">
                      <img
                        alt="Profile"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjMntxxVU_IBeyC0rbVPkqzo4ktDEjzhlLBFYtCX-END01NIiAV8f8pDXJmKD6JRcei04tWBGuMRAIFXniCum0oQbS6KYAcVgdOqiCYYm5qliQTisIpW9oKneFIujlhAPC2R-dFbSAH-BTldcrok031F_kmX6C6EWEip3LuRz3ld8kyzsKr4P14QGXhPlf0ttoOLlCYVryqnTtLgURPRc-3PqvowIHCufgBihmQ7tNgkLG78jZ6FbSUEx8VXp3YKK8eF3Ohb3PhSJ7"
                      />
                    </div>
                  </div>
                </div>

                {/* Profile Content */}
                <div className="pt-12 px-6 pb-24">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Sarah Jenkins</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">VP of Sales at GrowthTech Inc.</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">San Francisco Bay Area • 500+ connections</p>

                  <div className="flex gap-2 mb-6">
                    <div className="px-4 py-1.5 bg-[#0077b5] text-white rounded-full text-sm font-semibold">Connect</div>
                    <div className="px-4 py-1.5 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 rounded-full text-sm font-semibold">Message</div>
                  </div>

                  <div className="space-y-3">
                    <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded w-full"></div>
                    <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded w-5/6"></div>
                    <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded w-4/6"></div>
                  </div>
                </div>

                {/* Contact Info Overlay */}
                <div className="absolute top-20 right-6 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-gray-100 dark:border-gray-600 p-4 transform translate-y-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-red-500 rounded flex items-center justify-center text-white text-xs">
                        <svg fill="none" height="12" stroke="currentColor" strokeWidth="6" viewBox="0 0 40 40" width="12">
                          <path d="M5 35L20 20L25 25L35 5" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </div>
                      <span className="font-bold text-gray-900 dark:text-white text-sm">Prospect Found</span>
                    </div>
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full">VERIFIED</span>
                  </div>

                  <div className="space-y-3">
                    {/* Email */}
                    <div className="flex items-center justify-between gap-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-start gap-3">
                        <span className="material-icons-outlined text-gray-400 text-sm mt-0.5">email</span>
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Work Email</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white select-all">sarah.j@growthtech.io</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-red-500 transition" title="Copy to clipboard">
                        <span className="material-icons-outlined text-sm">content_copy</span>
                      </button>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center justify-between gap-2 p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                      <div className="flex items-start gap-3">
                        <span className="material-icons-outlined text-gray-400 text-sm mt-0.5">phone</span>
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Phone Number</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white select-all">+1 (415) 555-0123</p>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-red-500 transition" title="Copy to clipboard">
                        <span className="material-icons-outlined text-sm">content_copy</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Rate Badge */}
              <div className="absolute -top-4 -right-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg rotate-3 z-20">
                <span className="font-bold text-sm">High Accuracy &gt; 85% </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Step Process Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-red-500 font-bold uppercase tracking-wider text-sm">Simple Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
              Start prospecting in 3 steps
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              No complex setups. Our extension integrates seamlessly into your workflow so you can focus on selling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative group hover:shadow-md transition">
              <div className="absolute -top-4 left-8 bg-gray-900 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-lg">1</div>
              <div className="w-14 h-14 bg-red-100 dark:bg-red-900/20 text-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                <span className="material-icons-outlined text-3xl">download</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Install Extension</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Add our Chrome extension to your browser in one click. It&apos;s lightweight and secure.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative group hover:shadow-md transition">
              <div className="absolute -top-4 left-8 bg-gray-900 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-lg">2</div>
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                <span className="material-icons-outlined text-3xl">search</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Browse LinkedIn</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Navigate to any profile. The extension automatically detects prospects.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative group hover:shadow-md transition">
              <div className="absolute -top-4 left-8 bg-gray-900 text-white w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-lg">3</div>
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                <span className="material-icons-outlined text-3xl">person_add</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Connect &amp; Close</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Reveal verified contact info instantly and push data to your CRM to start your outreach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="py-24 bg-white dark:bg-gray-900 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why choose us
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              The most powerful data enrichment engine on the market, compared to industry leaders.
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              <table className="w-full border-separate border-spacing-0">
                <thead>
                  <tr>
                    <th className="py-6 px-4 text-left text-sm font-semibold text-gray-400 uppercase tracking-wider">
                      Features
                    </th>
                    <th className="py-6 px-4 text-center bg-red-50/50 dark:bg-red-900/10 rounded-t-2xl border-x border-t border-red-100 dark:border-red-900/30">
                      <span className="text-red-500 font-bold text-lg">Brand Authority Builders</span>
                    </th>
                    <th className="py-6 px-4 text-center text-sm font-semibold text-gray-500 dark:text-gray-400">
                      Apollo
                    </th>
                    <th className="py-6 px-4 text-center text-sm font-semibold text-gray-500 dark:text-gray-400">
                      Lusha
                    </th>
                    <th className="py-6 px-4 text-center text-sm font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
                      ZoomInfo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {/* Data Accuracy */}
                  <tr>
                    <td className="py-6 px-4 font-medium text-gray-700 dark:text-gray-300">Data Accuracy</td>
                    <td className="py-6 px-4 text-center bg-red-50/50 dark:bg-red-900/10 border-x border-red-100 dark:border-red-900/30">
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider">
                        High
                      </span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-600 dark:text-gray-400">Low</td>
                    <td className="py-6 px-4 text-center text-gray-600 dark:text-gray-400">High</td>
                    <td className="py-6 px-4 text-center text-gray-600 dark:text-gray-400">Moderate</td>
                  </tr>

                  {/* Waterfall Enrichment */}
                  <tr>
                    <td className="py-6 px-4 font-medium text-gray-700 dark:text-gray-300">Waterfall Enrichment</td>
                    <td className="py-6 px-4 text-center bg-red-50/50 dark:bg-red-900/10 border-x border-red-100 dark:border-red-900/30">
                      <span className="material-symbols-outlined text-green-500 font-bold">check_circle</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                  </tr>

                  {/* Real-Time Data */}
                  <tr>
                    <td className="py-6 px-4 font-medium text-gray-700 dark:text-gray-300">Real-Time Data</td>
                    <td className="py-6 px-4 text-center bg-red-50/50 dark:bg-red-900/10 border-x border-red-100 dark:border-red-900/30">
                      <span className="material-symbols-outlined text-green-500 font-bold">check_circle</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                  </tr>

                  {/* Data as a Service */}
                  <tr>
                    <td className="py-6 px-4 font-medium text-gray-700 dark:text-gray-300">Data as a Service</td>
                    <td className="py-6 px-4 text-center bg-red-50/50 dark:bg-red-900/10 border-x border-red-100 dark:border-red-900/30">
                      <span className="material-symbols-outlined text-green-500 font-bold">check_circle</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-gray-300 dark:text-gray-700">cancel</span>
                    </td>
                  </tr>

                  {/* Data Compliance */}
                  <tr>
                    <td className="py-6 px-4 font-medium text-gray-700 dark:text-gray-300 rounded-bl-2xl">
                      Data Compliance
                    </td>
                    <td className="py-6 px-4 text-center bg-red-50/50 dark:bg-red-900/10 border-x border-b border-red-100 dark:border-red-900/30 rounded-b-2xl">
                      <span className="material-symbols-outlined text-green-500 font-bold">check_circle</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                    </td>
                    <td className="py-6 px-4 text-center text-gray-400 rounded-br-2xl">
                      <span className="material-symbols-outlined text-green-500">check_circle</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
