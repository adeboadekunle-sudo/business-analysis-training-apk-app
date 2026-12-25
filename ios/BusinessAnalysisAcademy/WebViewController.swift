import UIKit
import WebKit

/// Breaks the retain cycle between WKUserContentController and the view controller.
private final class WeakScriptHandler: NSObject, WKScriptMessageHandler {
    weak var target: WKScriptMessageHandler?
    init(_ target: WKScriptMessageHandler) { self.target = target }
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        target?.userContentController(controller, didReceive: message)
    }
}

/// Supplies text plus an email subject to the iOS share sheet.
private final class ShareItem: NSObject, UIActivityItemSource {
    let text: String
    let subject: String
    init(text: String, subject: String) { self.text = text; self.subject = subject }
    func activityViewControllerPlaceholderItem(_ controller: UIActivityViewController) -> Any { return text }
    func activityViewController(_ controller: UIActivityViewController,
                                itemForActivityType activityType: UIActivity.ActivityType?) -> Any? { return text }
    func activityViewController(_ controller: UIActivityViewController,
                                subjectForActivityType activityType: UIActivity.ActivityType?) -> String { return subject }
}

final class WebViewController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var webView: WKWebView!
    private let speech = SpeechBridge()
    private var statusBarStyle: UIStatusBarStyle = .lightContent

    override var preferredStatusBarStyle: UIStatusBarStyle { return statusBarStyle }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(hex: "#0E2A47")   // matches the launch screen and cover

        guard let root = Bundle.main.url(forResource: "www", withExtension: nil) else {
            fatalError("The www folder is missing from the app bundle")
        }

        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(AppSchemeHandler(root: root), forURLScheme: AppSchemeHandler.scheme)
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.dataDetectorTypes = []

        let controller = config.userContentController
        let proxy = WeakScriptHandler(self)
        controller.add(proxy, name: "tts")
        controller.add(proxy, name: "ui")
        controller.addUserScript(WKUserScript(source: bridgeScript(),
                                              injectionTime: .atDocumentStart,
                                              forMainFrameOnly: true))

        webView = WKWebView(frame: .zero, configuration: config)
        webView.isOpaque = false
        webView.backgroundColor = .clear
        webView.scrollView.backgroundColor = .clear
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.allowsBackForwardNavigationGestures = true   // swipe from the left edge to go back
        webView.allowsLinkPreview = false
        webView.navigationDelegate = self
        webView.uiDelegate = self
        #if DEBUG
        if #available(iOS 16.4, *) { webView.isInspectable = true }
        #endif

        webView.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(webView)
        let guide = view.safeAreaLayoutGuide
        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: guide.topAnchor),
            webView.leadingAnchor.constraint(equalTo: guide.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: guide.trailingAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor)   // the page pads for the home indicator itself
        ])

        speech.webView = webView
        if let start = URL(string: "\(AppSchemeHandler.scheme)://localhost/index.html") {
            webView.load(URLRequest(url: start))
        }
    }

    // MARK: - JavaScript bridge (same API the shared web code uses on Android)

    private func bridgeScript() -> String {
        return """
        window.__ios = { status: \(speech.status), voices: \(jsonString(speech.voiceNamesJSON)), speaking: false };
        window.IS_IOS_APP = true;
        (function () {
          function post(name, body) {
            try { window.webkit.messageHandlers[name].postMessage(body); } catch (e) {}
          }
          window.AndroidTTS = {
            getStatus: function () { return window.__ios.status; },
            getVoices: function () { return window.__ios.voices; },
            setVoice: function (n) { post('tts', { cmd: 'setVoice', name: String(n || '') }); },
            setRate: function (r) { post('tts', { cmd: 'setRate', rate: Number(r) || 1 }); },
            speakChunks: function (json, start, prefix) { post('tts', { cmd: 'speak', chunks: String(json), start: Number(start) || 0, prefix: String(prefix) }); },
            stop: function () { post('tts', { cmd: 'stop' }); },
            isSpeaking: function () { return !!window.__ios.speaking; },
            installVoiceData: function () {}
          };
          window.AndroidUI = {
            setSystemBars: function (color, lightBars) { post('ui', { cmd: 'bars', color: String(color), light: !!lightBars }); },
            keepScreenOn: function (on) { post('ui', { cmd: 'awake', on: !!on }); },
            openExternal: function (url) { post('ui', { cmd: 'open', url: String(url) }); },
            share: function (text, subject) { post('ui', { cmd: 'share', text: String(text), subject: String(subject || '') }); },
            copyText: function (text) { post('ui', { cmd: 'copy', text: String(text) }); }
          };
        })();
        """
    }

    private func jsonString(_ value: String) -> String {
        guard let data = try? JSONSerialization.data(withJSONObject: value, options: [.fragmentsAllowed]),
              let encoded = String(data: data, encoding: .utf8) else { return "\"[]\"" }
        return encoded
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let body = message.body as? [String: Any] else { return }
        if message.name == "tts" {
            speech.handle(body)
            return
        }
        switch body["cmd"] as? String ?? "" {
        case "bars":
            setSystemBars(color: body["color"] as? String ?? "#FFFFFF", lightBars: body["light"] as? Bool ?? true)
        case "awake":
            UIApplication.shared.isIdleTimerDisabled = body["on"] as? Bool ?? false
        case "open":
            if let text = body["url"] as? String, text.hasPrefix("https://"), let url = URL(string: text) {
                UIApplication.shared.open(url)
            }
        case "share":
            share(text: body["text"] as? String ?? "", subject: body["subject"] as? String ?? "")
        case "copy":
            UIPasteboard.general.string = body["text"] as? String ?? ""
        default:
            break
        }
    }

    private func setSystemBars(color: String, lightBars: Bool) {
        view.backgroundColor = UIColor(hex: color)
        statusBarStyle = lightBars ? .darkContent : .lightContent
        setNeedsStatusBarAppearanceUpdate()
    }

    private func share(text: String, subject: String) {
        guard !text.isEmpty else { return }
        let sheet = UIActivityViewController(activityItems: [ShareItem(text: text, subject: subject)],
                                             applicationActivities: nil)
        if let popover = sheet.popoverPresentationController {   // iPad
            popover.sourceView = view
            popover.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 0, height: 0)
            popover.permittedArrowDirections = []
        }
        present(sheet, animated: true)
    }

    // MARK: - Navigation: keep the app inside, send web links to Safari or the YouTube app

    func webView(_ webView: WKWebView,
                 decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if let url = navigationAction.request.url,
           let scheme = url.scheme?.lowercased(),
           ["http", "https", "mailto", "tel"].contains(scheme) {
            UIApplication.shared.open(url)
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView,
                 createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url { UIApplication.shared.open(url) }
        return nil
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        webView.reload()
    }

    // MARK: - JavaScript alert / confirm (used for "Reset progress" and "Submit mock")

    func webView(_ webView: WKWebView,
                 runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo,
                 completionHandler: @escaping () -> Void) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        present(alert, animated: true)
    }

    func webView(_ webView: WKWebView,
                 runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo,
                 completionHandler: @escaping (Bool) -> Void) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler(true) })
        present(alert, animated: true)
    }
}

extension UIColor {
    /// Creates a colour from "#RRGGBB" (falls back to white).
    convenience init(hex: String) {
        var value: UInt64 = 0xFFFFFF
        let cleaned = hex.trimmingCharacters(in: .whitespacesAndNewlines).replacingOccurrences(of: "#", with: "")
        if cleaned.count == 6 { Scanner(string: cleaned).scanHexInt64(&value) }
        self.init(red: CGFloat((value >> 16) & 0xFF) / 255,
                  green: CGFloat((value >> 8) & 0xFF) / 255,
                  blue: CGFloat(value & 0xFF) / 255,
                  alpha: 1)
    }
}
