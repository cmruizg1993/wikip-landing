import { clsx } from "clsx";

const Card = ({ children, className = "", hover = false, ...props }) => {
  return (
    <div
      className={clsx(
        "bg-white rounded-xl shadow-lg",
        hover && "hover:shadow-xl transition-shadow duration-200",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

const CardHeader = ({ children, className = "" }) => {
  return (
    <div className={clsx("p-6 border-b border-gray-200", className)}>
      {children}
    </div>
  );
};

const CardBody = ({ children, className = "" }) => {
  return (
    <div className={clsx("p-6", className)}>
      {children}
    </div>
  );
};

const CardFooter = ({ children, className = "" }) => {
  return (
    <div className={clsx("p-6 border-t border-gray-200", className)}>
      {children}
    </div>
  );
};

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
