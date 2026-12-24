import { Link } from '@inertiajs/react';

export default function Pagination({ links }) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <nav className="flex flex-wrap gap-1 border-t border-gray-100 px-5 py-4">
            {links.map((link, index) => {
                const classes = `rounded-md border px-3 py-1 text-sm ${
                    link.active
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                }`;

                if (!link.url) {
                    return (
                        <span
                            key={index}
                            className="rounded-md border border-gray-100 px-3 py-1 text-sm text-gray-300"
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                }

                return (
                    <Link key={index} href={link.url} preserveScroll className={classes}>
                        <span dangerouslySetInnerHTML={{ __html: link.label }} />
                    </Link>
                );
            })}
        </nav>
    );
}
