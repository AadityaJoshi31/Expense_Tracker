import PageHeader from "../components/PageHeader";

export default function Expenses() {
  return (
    <>
      <PageHeader title="Expenses" actionLabel="Add expense" onAction={() => {}} />
      <p className="text-muted">Expenses list coming next.</p>
    </>
  );
}