export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Velora</h3>
            <p className="text-gray-400">Building the future, one project at a time.</p>
          </div>
          <div className="text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Velora. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
