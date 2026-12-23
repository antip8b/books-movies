import NewEntryPage from "@/components/NewEntryPage";

export default function Page(props: {
  searchParams: Promise<{ error?: string }>;
}) {
  return <NewEntryPage kind="book" searchParams={props.searchParams} />;
}
