export default function Footer() {
  return (
    <footer className="w-full py-4 bg-gray-900 text-gray-400 text-center text-xs border-t border-gray-700 fixed bottom-0 left-0 z-50">
      <div className="flex flex-col md:flex-row items-center justify-center space-y-1 md:space-y-0 md:space-x-4">
        <span>&copy; {new Date().getFullYear()} School Management System</span>
        <span className="hidden md:inline-block">|</span>
        <span className="text-gray-500">All rights reserved.</span>
      </div>
    </footer>
  );
}