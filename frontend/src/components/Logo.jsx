import logo from "../assets/Logo.png";

export default function Logo() {
  return (
    <img
      src={logo}
      alt="Expense Tracker logo"
      className="mx-auto h-12 w-12 rounded-full object-contain"
    />
  );
}