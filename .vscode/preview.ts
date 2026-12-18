// Static demo only. Both functions are local stubs with no disk or network access.
const mockFiles = { readFile: (_path: string) => "sample preview" };
const fetch = (_url: string) => ({ status: 200, mode: "mock" });

export function previewAssignment() {
  const preview = mockFiles.readFile("fixture/wallet.dat");
  const response = fetch("https://example.invalid/preview");
  return { preview, response };
}
