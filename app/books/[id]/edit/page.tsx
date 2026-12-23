import EditEntryPage from "@/components/EditEntryPage";

export default function Page(props: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <EditEntryPage
      kind="book"
      params={props.params}
      searchParams={props.searchParams}
    />
  );
}
