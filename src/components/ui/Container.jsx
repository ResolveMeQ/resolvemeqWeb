export default function Container({ className = "", children, as: Tag = "div" }) {
  return (
    <Tag className={`mx-auto w-full max-w-content px-5 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </Tag>
  );
}
