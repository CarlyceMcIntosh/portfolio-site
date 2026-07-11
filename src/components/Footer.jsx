const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-site-surface border-t border-gray-200 dark:border-gray-800 py-8 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          &copy; {new Date().getFullYear()} Carlyce McIntosh. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
