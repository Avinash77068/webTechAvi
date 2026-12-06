import { createPageMetadata } from "@/lib/page-metadata";
import { ToolPageLayout } from "@/components/tools/tool-page-layout";
import { CsvEditorTool } from "@/features/csv-editor";
import { getToolBySlug, getToolSeoTitle } from "@/lib/tools-registry";

const tool = getToolBySlug("csv-editor")!;

export const metadata = createPageMetadata({
  title: getToolSeoTitle(tool),
  description: tool.metaDescription ?? tool.shortDescription,
  path: `/tools/${tool.slug}`,
  keywords: tool.keywords,
});

export default function CsvEditorPage() {
  return (
    <ToolPageLayout
      tool={tool}
      instructions={
        <section aria-labelledby="how-to-heading">
          <h2 id="how-to-heading" className="text-xl font-semibold">
            How to use the online CSV editor
          </h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
            <li>Open a CSV file, or edit the starter table.</li>
            <li>Edit cells and add or remove rows and columns.</li>
            <li>Choose a comma, semicolon or tab delimiter if needed.</li>
            <li>Click &quot;Download CSV&quot; to save the result.</li>
          </ol>
        </section>
      }
    >
      <CsvEditorTool />
    </ToolPageLayout>
  );
}
