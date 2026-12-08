export default function Container({ className = "", children, as: Tag = "div" }) {
  return (
    <Tag className={`mx-auto w-full max-w-content px-4 sm:px-6 ${className}`}>
      {children}
    </Tag>
  );
}
