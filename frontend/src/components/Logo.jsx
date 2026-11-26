import logo from "../assets/logo.png";

export default function Logo({ className = "mx-auto h-12 w-12" }) {
  return (
    <img
      src={logo}
      alt="Expense Tracker logo"
      className={`${className} rounded-full object-contain`}
    />
  );
}