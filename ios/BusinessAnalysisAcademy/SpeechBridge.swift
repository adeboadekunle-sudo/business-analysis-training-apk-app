import Foundation
import AVFoundation
import WebKit

/// Native British English text-to-speech for read-aloud and video lectures.
/// Mirrors the Android bridge: the page sends a list of text chunks and receives
/// `ttsEvent('start'|'done', id)` callbacks so it can highlight and advance slides.
final class SpeechBridge: NSObject, AVSpeechSynthesizerDelegate {
    weak var webView: WKWebView?

    private let synthesizer = AVSpeechSynthesizer()
    private var rate: Float = 1.0              // 1.0 = normal pace
    private var preferredVoiceName: String?
    private var chunks: [String] = []
    private var index = 0
    private var prefix = ""
    private var generation = 0
    private var currentUtterance: AVSpeechUtterance?

    override init() {
        super.init()
        synthesizer.delegate = self
    }

    // MARK: - Voices

    static var britishVoices: [AVSpeechSynthesisVoice] {
        return AVSpeechSynthesisVoice.speechVoices()
            .filter { $0.language == "en-GB" }
            .sorted { $0.quality.rawValue > $1.quality.rawValue }
    }

    /// 1 = British English voice available, 2 = none installed (falls back to default).
    var status: Int { return SpeechBridge.britishVoices.isEmpty ? 2 : 1 }

    var voiceNamesJSON: String {
        let names = SpeechBridge.britishVoices.map { $0.name }
        guard let data = try? JSONSerialization.data(withJSONObject: names),
              let json = String(data: data, encoding: .utf8) else { return "[]" }
        return json
    }

    private var selectedVoice: AVSpeechSynthesisVoice? {
        let voices = SpeechBridge.britishVoices
        if let name = preferredVoiceName, let voice = voices.first(where: { $0.name == name }) {
            return voice
        }
        return voices.first ?? AVSpeechSynthesisVoice(language: "en-GB")
    }

    // MARK: - Commands from the page

    func handle(_ body: [String: Any]) {
        switch body["cmd"] as? String ?? "" {
        case "speak":
            let json = body["chunks"] as? String ?? "[]"
            let list = (try? JSONSerialization.jsonObject(with: Data(json.utf8))) as? [String] ?? []
            let start = (body["start"] as? NSNumber)?.intValue ?? 0
            speak(list, from: start, prefix: body["prefix"] as? String ?? "")
        case "stop":
            stop()
        case "setRate":
            rate = Float((body["rate"] as? NSNumber)?.doubleValue ?? 1.0)
        case "setVoice":
            let name = body["name"] as? String ?? ""
            preferredVoiceName = name.isEmpty ? nil : name
        default:
            break
        }
    }

    func speak(_ list: [String], from start: Int, prefix: String) {
        stopSynthesizer()
        generation += 1
        chunks = list
        index = max(0, start)
        self.prefix = prefix
        activateAudioSession()
        setSpeakingFlag(true)
        speakNext(generation: generation)
    }

    func stop() {
        generation += 1
        stopSynthesizer()
        setSpeakingFlag(false)
    }

    // MARK: - Queue

    private func stopSynthesizer() {
        currentUtterance = nil
        if synthesizer.isSpeaking || synthesizer.isPaused {
            synthesizer.stopSpeaking(at: .immediate)
        }
    }

    private func speakNext(generation gen: Int) {
        guard gen == generation else { return }
        guard index < chunks.count else {
            setSpeakingFlag(false)
            return
        }
        let text = chunks[index]
        let id = prefix + String(index)
        emit("start", id)

        // "[[pause:1500]]" = a silent gap (e.g. time to study an example on screen)
        if text.hasPrefix("[[pause:") && text.hasSuffix("]]") {
            let milliseconds = Double(text.dropFirst(8).dropLast(2)) ?? 1000
            DispatchQueue.main.asyncAfter(deadline: .now() + milliseconds / 1000) { [weak self] in
                guard let self = self, gen == self.generation else { return }
                self.emit("done", id)
                self.index += 1
                self.speakNext(generation: gen)
            }
            return
        }

        let utterance = AVSpeechUtterance(string: text)
        utterance.voice = selectedVoice
        let target = AVSpeechUtteranceDefaultSpeechRate * rate
        utterance.rate = min(AVSpeechUtteranceMaximumSpeechRate, max(AVSpeechUtteranceMinimumSpeechRate, target))
        utterance.pitchMultiplier = 1.0
        currentUtterance = utterance
        synthesizer.speak(utterance)
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, utterance === self.currentUtterance else { return }
            let gen = self.generation
            self.emit("done", self.prefix + String(self.index))
            self.currentUtterance = nil
            self.index += 1
            self.speakNext(generation: gen)
        }
    }

    // MARK: - Helpers

    private func emit(_ type: String, _ id: String) {
        let safeId = id.replacingOccurrences(of: "'", with: "")
        let js = "window.ttsEvent && window.ttsEvent('\(type)','\(safeId)')"
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private func setSpeakingFlag(_ on: Bool) {
        let js = "window.__ios && (window.__ios.speaking = \(on ? "true" : "false"))"
        DispatchQueue.main.async { [weak self] in
            self?.webView?.evaluateJavaScript(js, completionHandler: nil)
        }
    }

    private func activateAudioSession() {
        let session = AVAudioSession.sharedInstance()
        try? session.setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
        try? session.setActive(true)
    }
}
