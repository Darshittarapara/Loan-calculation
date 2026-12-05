declare module 'pdfmake/build/pdfmake' {
  export interface PdfDocument {
    download: (defaultFileName?: string, cb?: () => void) => void;
    open: () => void;
    print: () => void;
  }

  export interface PdfMakeStatic {
    createPdf: (docDefinition: Record<string, unknown>) => PdfDocument;
    addVirtualFileSystem?: (vfs: Record<string, string>) => void;
    vfs?: Record<string, string>;
  }

  const pdfMake: PdfMakeStatic;
  export default pdfMake;
}

declare module 'pdfmake/build/vfs_fonts' {
  const vfs: Record<string, string>;
  export default vfs;
}
