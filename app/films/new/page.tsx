import NewEntryPage from "@/components/NewEntryPage";

export default function Page(props: {
  searchParams: Promise<{ error?: string }>;
}) {
  return <NewEntryPage kind="film" searchParams={props.searchParams} />;
}
