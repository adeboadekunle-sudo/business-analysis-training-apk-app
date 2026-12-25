import Foundation
import WebKit
import UniformTypeIdentifiers

/// Serves the bundled web app (the shared `www` folder) from a stable custom origin,
/// so localStorage (progress, notes, settings) persists between launches.
final class AppSchemeHandler: NSObject, WKURLSchemeHandler {
    static let scheme = "baacademy"
    private let root: URL
    private let mimeTypes: [String: String] = [
        "html": "text/html", "js": "text/javascript", "css": "text/css", "json": "application/json",
        "svg": "image/svg+xml", "png": "image/png", "jpg": "image/jpeg", "jpeg": "image/jpeg",
        "webp": "image/webp", "woff2": "font/woff2", "mp3": "audio/mpeg", "mp4": "video/mp4"
    ]

    init(root: URL) {
        self.root = root.standardizedFileURL
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(URLError(.badURL))
            return
        }
        var path = url.path
        if path.isEmpty || path == "/" { path = "/index.html" }
        let file = root.appendingPathComponent(String(path.dropFirst())).standardizedFileURL

        // Only serve files inside the www folder.
        guard file.path.hasPrefix(root.path), let data = try? Data(contentsOf: file) else {
            if let response = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: nil) {
                urlSchemeTask.didReceive(response)
            }
            urlSchemeTask.didFinish()
            return
        }

        let ext = file.pathExtension.lowercased()
        let mime = mimeTypes[ext] ?? UTType(filenameExtension: ext)?.preferredMIMEType ?? "application/octet-stream"
        let isText = mime.hasPrefix("text/") || mime.hasSuffix("json") || mime.hasSuffix("svg+xml")
        let headers = [
            "Content-Type": isText ? mime + "; charset=utf-8" : mime,
            "Content-Length": String(data.count),
            "Cache-Control": "no-cache"
        ]
        guard let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers) else {
            urlSchemeTask.didFailWithError(URLError(.cannotParseResponse))
            return
        }
        urlSchemeTask.didReceive(response)
        urlSchemeTask.didReceive(data)
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        // Responses are delivered synchronously, so there is nothing to cancel.
    }
}
