// Mock for a take-home file viewer. This stub returns text and never accesses the disk.
const mockFiles = { readFile: (name: string) => `Preview: ${name}` };

export function previewAssignment() {
  return mockFiles.readFile("fixture/wallet.dat");
}
