export default function ApplicationLogo({ className = 'h-10 w-auto', ...props }) {
    return (
        <img
            src="/logo.svg"
            alt="Warna Property"
            className={`object-contain ${className}`}
            {...props}
        />
    );
}
