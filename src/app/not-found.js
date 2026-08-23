export default function NotFound() {
    return (
        <div className="text-center p-10">
            <h1 className="text-4xl font-bold text-red-600">404 - Page Not Found</h1>
            <p className="text-gray-500 mt-2">{`Sorry, the page doesn't exist.`}
            </p>
        </div>
    );
}
