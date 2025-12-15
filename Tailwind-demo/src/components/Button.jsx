export default function Button({ children, variant = 'primary', className = '', ...props }) {
    const baseStyles = "px-6 py-3 rounded-lg text-lg font-semibold transition transform hover:scale-105 active:scale-95 cursor-pointer";

    const variants = {
        primary: "bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/30",
        secondary: "bg-purple-500 hover:bg-purple-600 text-white shadow-lg shadow-purple-500/30",
        outline: "border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-200"
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
