import { SITE_NAME } from '../data/site';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer border-t border-white/5 bg-black p-8 text-center text-sm text-gray-400">
      <p>© {currentYear} {SITE_NAME}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
