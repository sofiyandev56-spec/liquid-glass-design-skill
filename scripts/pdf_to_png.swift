// Renders PDF pages to PNG with macOS PDFKit, for looking at a PDF you just made.
// No dependencies beyond Xcode's command-line tools.
//
//   swift pdf_to_png.swift notes.pdf out-dir [scale=1.5] [first-page=1] [last-page=all]
//
// Writes out-dir/page-01.png, page-02.png, … and prints their paths.
import AppKit
import PDFKit

let args = CommandLine.arguments
guard args.count >= 3 else {
    FileHandle.standardError.write("usage: swift pdf_to_png.swift in.pdf out-dir [scale] [first] [last]\n".data(using: .utf8)!)
    exit(2)
}
guard let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else {
    FileHandle.standardError.write("cannot open \(args[1])\n".data(using: .utf8)!)
    exit(1)
}
let outDir = URL(fileURLWithPath: args[2])
try? FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
let scale = args.count > 3 ? CGFloat(Double(args[3]) ?? 1.5) : 1.5
let first = max(1, args.count > 4 ? Int(args[4]) ?? 1 : 1)
let last = min(doc.pageCount, args.count > 5 ? Int(args[5]) ?? doc.pageCount : doc.pageCount)
print("pages: \(doc.pageCount)")

for i in stride(from: first, through: last, by: 1) {
    guard let page = doc.page(at: i - 1) else { continue }
    let box = page.bounds(for: .mediaBox)
    let w = Int(box.width * scale), h = Int(box.height * scale)
    guard let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8,
                                     samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                                     colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0),
          let ctx = NSGraphicsContext(bitmapImageRep: rep) else { continue }
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = ctx
    let cg = ctx.cgContext
    cg.setFillColor(NSColor.white.cgColor)
    cg.fill(CGRect(x: 0, y: 0, width: w, height: h))
    cg.scaleBy(x: scale, y: scale)
    page.draw(with: .mediaBox, to: cg)
    NSGraphicsContext.restoreGraphicsState()
    let url = outDir.appendingPathComponent(String(format: "page-%02d.png", i))
    if let data = rep.representation(using: .png, properties: [:]) {
        try? data.write(to: url)
        print(url.path)
    }
}
