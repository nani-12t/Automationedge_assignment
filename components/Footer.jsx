export default function Footer() {
  const links = {
    company: ['Careers', 'Press & Media', 'Student Discount', 'Security', 'Trust Center', 'Partnerships'],
    product: ['Company', 'Product', 'Solutions', 'Video Guides', 'Terms of Service'],
    resources: ['Learn', 'How-to Guides', 'Platform Rules', 'Cookie Settings', 'Hire a Partner'],
    legal: ['Legal Policy', 'Status', 'Blog', 'Report Abuse', 'Affiliates']
  };

  return (
    <footer className="bg-gray-900 text-gray-400 px-6 py-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-8">
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent font-bold text-xl">L</span>
          <span className="font-bold text-xl">ovable</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-semibold text-white mb-4 capitalize">{section}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-purple-400">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex justify-end items-center gap-4 mt-8 text-sm">
          <span>EN</span>
          <a href="#" className="hover:text-purple-400">Twitter</a>
          <a href="#" className="hover:text-purple-400">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}