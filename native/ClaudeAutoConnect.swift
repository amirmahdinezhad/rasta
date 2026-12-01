import AppKit
import ApplicationServices

private func automationError(_ message: String, code: Int = 1) -> NSError {
    NSError(domain: "RastaClaudeAutomation", code: code, userInfo: [NSLocalizedDescriptionKey: message])
}

// The sealed marker is constant. Mutable connection state stays in the user's support directory.
func launcherConnectionData(bundle: Bundle = .main, home: URL = FileManager.default.homeDirectoryForCurrentUser) throws -> Data {
    if bundle.bundleIdentifier == "dev.rasta.manager" {
        let support = home.appendingPathComponent("Library/Application Support/Rasta Claude")
        let file = support.appendingPathComponent("launcher-connection.json")
        let descriptor = open(file.path, O_RDONLY | O_NOFOLLOW)
        guard descriptor >= 0 else { throw CocoaError(.fileReadNoSuchFile) }
        let handle = FileHandle(fileDescriptor: descriptor, closeOnDealloc: true)
        defer { try? handle.close() }
        var info = stat()
        guard fstat(descriptor, &info) == 0, (info.st_mode & S_IFMT) == S_IFREG,
              info.st_uid == getuid(), (info.st_mode & 0o077) == 0, info.st_size > 0, info.st_size <= 16384,
              let data = try handle.readToEnd(), let value = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              value["schema"] as? Int == 3, value["connectionMode"] as? String == "manager", value["target"] as? String == "claude",
              let launcher = value["launcher"] as? String,
              URL(fileURLWithPath: launcher).resolvingSymlinksInPath() == bundle.bundleURL.resolvingSymlinksInPath(),
              let app = value["app"] as? String, app.hasPrefix("/"), app.hasSuffix(".app"),
              let runtime = value["runtime"] as? String, runtime.hasPrefix("/"),
              URL(fileURLWithPath: runtime).resolvingSymlinksInPath().deletingLastPathComponent()
                == support.appendingPathComponent("ui-runtimes").resolvingSymlinksInPath()
        else { throw CocoaError(.fileReadCorruptFile) }
        return data
    }
    guard let embedded = bundle.url(forResource: "connection", withExtension: "json") else { throw CocoaError(.fileReadNoSuchFile) }
    let data = try Data(contentsOf: embedded)
    guard bundle.bundleIdentifier == "dev.rasta.claude.launcher",
          let marker = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
          marker["schema"] as? Int == 2, marker["externalReceipt"] as? Bool == true else { return data }
    guard marker["target"] as? String == "claude" else { throw CocoaError(.fileReadCorruptFile) }
    let support = home.appendingPathComponent("Library/Application Support/Rasta Claude", isDirectory: true)
    let file = support.appendingPathComponent("launcher-connection.json")
    let descriptor = open(file.path, O_RDONLY | O_NOFOLLOW)
    guard descriptor >= 0 else { throw CocoaError(.fileReadNoSuchFile) }
    let handle = FileHandle(fileDescriptor: descriptor, closeOnDealloc: true)
    defer { try? handle.close() }
    var info = stat()
    guard fstat(descriptor, &info) == 0, (info.st_mode & S_IFMT) == S_IFREG,
          info.st_uid == getuid(), (info.st_mode & 0o077) == 0, info.st_size > 0, info.st_size <= 16384,
          let external = try handle.readToEnd(),
          let connection = (try? JSONSerialization.jsonObject(with: external)) as? [String: Any],
          connection["schema"] as? Int == 2, connection["target"] as? String == "claude",
          let launcher = connection["launcher"] as? String,
          URL(fileURLWithPath: launcher).resolvingSymlinksInPath().path == bundle.bundleURL.resolvingSymlinksInPath().path,
          let app = connection["app"] as? String, app.hasPrefix("/"), app.hasSuffix(".app"),
          (URL(fileURLWithPath: app).resolvingSymlinksInPath().deletingLastPathComponent().path
            == bundle.bundleURL.resolvingSymlinksInPath().deletingLastPathComponent().path
            || bundle.bundleURL.resolvingSymlinksInPath().deletingLastPathComponent().path == support.appendingPathComponent("helpers").resolvingSymlinksInPath().path),
          let runtime = connection["runtime"] as? String, runtime.hasPrefix("/"),
          URL(fileURLWithPath: runtime).resolvingSymlinksInPath().deletingLastPathComponent().path
            == support.appendingPathComponent("ui-runtimes").resolvingSymlinksInPath().path
    else { throw CocoaError(.fileReadCorruptFile) }
    return external
}

private func axValue(_ element: AXUIElement, _ attribute: String) -> CFTypeRef? {
    var result: CFTypeRef?
    guard AXUIElementCopyAttributeValue(element, attribute as CFString, &result) == .success else { return nil }
    return result
}

private func axChildren(_ element: AXUIElement) -> [AXUIElement] {
    axValue(element, kAXChildrenAttribute) as? [AXUIElement] ?? []
}

private func axTitle(_ element: AXUIElement) -> String {
    axValue(element, kAXTitleAttribute) as? String ?? ""
}

private func menuItem(_ element: AXUIElement, title: String, depth: Int = 0) -> AXUIElement? {
    guard depth < 5 else { return nil }
    for child in axChildren(element).prefix(100) {
        if axTitle(child) == title { return child }
        if let result = menuItem(child, title: title, depth: depth + 1) { return result }
    }
    return nil
}

func checkClaudeAccess(app: String, requestAccess: Bool = false) throws {
    guard ["dev.rasta.claude.launcher", "dev.rasta.manager"].contains(Bundle.main.bundleIdentifier ?? ""),
          let connection = try JSONSerialization.jsonObject(with: launcherConnectionData()) as? [String: Any],
          connection["app"] as? String == app, connection["target"] as? String == "claude"
    else { throw automationError("Invalid Claude connection.") }
    let trusted = requestAccess
        ? AXIsProcessTrustedWithOptions([kAXTrustedCheckOptionPrompt.takeUnretainedValue() as String: true] as CFDictionary)
        : AXIsProcessTrusted()
    guard trusted else {
        throw automationError("Allow Rasta in System Settings before opening Claude.", code: 21)
    }
}

func enableClaudeMainDebugger(app: String, pid: Int32) throws {
    guard ["dev.rasta.claude.launcher", "dev.rasta.manager"].contains(Bundle.main.bundleIdentifier ?? ""),
          let data = try? launcherConnectionData(),
          let connection = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
          connection["target"] as? String == "claude", connection["app"] as? String == app,
          let savedRuntime = connection["runtime"] as? String,
          URL(fileURLWithPath: savedRuntime).resolvingSymlinksInPath().deletingLastPathComponent()
            == FileManager.default.homeDirectoryForCurrentUser.appendingPathComponent("Library/Application Support/Rasta Claude/ui-runtimes").resolvingSymlinksInPath(),
          let running = NSRunningApplication(processIdentifier: pid),
          running.bundleIdentifier == "com.anthropic.claudefordesktop",
          running.bundleURL?.resolvingSymlinksInPath() == URL(fileURLWithPath: app).resolvingSymlinksInPath()
    else { throw automationError("The selected process is not this Claude installation.") }
    let check = Process()
    check.executableURL = URL(fileURLWithPath: "/usr/bin/codesign")
    check.arguments = ["--verify", "--deep", "--strict", "-R",
                       "=identifier \"com.anthropic.claudefordesktop\" and anchor apple generic and certificate leaf[subject.OU] = \"Q6L2SF6YDW\"", app]
    check.standardOutput = FileHandle.nullDevice
    check.standardError = FileHandle.nullDevice
    try check.run()
    check.waitUntilExit()
    guard check.terminationStatus == 0 else { throw automationError("Claude's publisher signature could not be verified.") }
    let options = [kAXTrustedCheckOptionPrompt.takeUnretainedValue() as String: false] as CFDictionary
    guard AXIsProcessTrustedWithOptions(options) else {
        throw automationError("Allow Rasta in macOS System Settings → Privacy & Security → Accessibility, then continue setup in Rasta Library. This permission lets Rasta activate only Claude's debugger menu.", code: 21)
    }
    let target = AXUIElementCreateApplication(pid)
    AXUIElementSetMessagingTimeout(target, 1)
    running.activate(options: [.activateIgnoringOtherApps])
    var developer: AXUIElement?
    let menuDeadline = Date().addingTimeInterval(7)
    repeat {
        if let value = axValue(target, kAXMenuBarAttribute), CFGetTypeID(value) == AXUIElementGetTypeID() {
            let bar = unsafeBitCast(value, to: AXUIElement.self)
            developer = axChildren(bar).first(where: { axTitle($0) == "Developer" })
        }
        if developer != nil { break }
        RunLoop.current.run(until: Date().addingTimeInterval(0.1))
    } while Date() < menuDeadline
    guard let developer else {
        throw automationError("Enable Claude Developer Mode once in Help → Troubleshooting. Organization policy may disable it.", code: 22)
    }
    guard AXUIElementPerformAction(developer, kAXPressAction as CFString) == .success else {
        throw automationError("Claude's Developer menu could not be opened.")
    }
    var action: AXUIElement?
    let deadline = Date().addingTimeInterval(3)
    repeat {
        action = menuItem(developer, title: "Enable Main Process Debugger")
        if action != nil { break }
        RunLoop.current.run(until: Date().addingTimeInterval(0.05))
    } while Date() < deadline
    guard let action else {
        AXUIElementPerformAction(developer, kAXCancelAction as CFString)
        throw automationError("This Claude version does not expose its expected Main Process Debugger action.", code: 23)
    }
    if let mark = axValue(action, "AXMenuItemMarkChar") as? String, !mark.isEmpty {
        AXUIElementPerformAction(developer, kAXCancelAction as CFString)
        return
    }
    guard AXUIElementPerformAction(action, kAXPressAction as CFString) == .success else {
        throw automationError("Claude did not enable its Main Process Debugger.")
    }
    // Dismiss only the known informational alert owned by the selected process.
    let alertDeadline = Date().addingTimeInterval(2)
    repeat {
        let windows = axValue(target, kAXWindowsAttribute) as? [AXUIElement] ?? []
        for window in windows {
            let children = axChildren(window)
            let matches = children.contains { (axValue($0, kAXValueAttribute) as? String ?? axTitle($0)).hasPrefix("Inspector session is active.") }
            if matches, let button = children.first(where: { axTitle($0) == "OK" && axValue($0, kAXRoleAttribute) as? String == kAXButtonRole }) {
                AXUIElementPerformAction(button, kAXPressAction as CFString)
                return
            }
        }
        RunLoop.current.run(until: Date().addingTimeInterval(0.1))
    } while Date() < alertDeadline
}

final class ClaudeAutoConnection: NSObject, NSApplicationDelegate {
    let app: URL
    let runtime: URL
    let connect: (Bool) throws -> Void
    let connectionData: () throws -> Data
    let runningPID: (URL) -> pid_t?
    let permissionCheck: () -> Bool
    var invalidConnection: () -> Void = { NSApplication.shared.terminate(nil) }
    var permissionGranted: Bool
    var openAfterPermission = false
    var pendingOpen = false
    var timer: Timer?
    var lastProcess: pid_t?
    var busy = false

    init(app: String, runtime: String, connect: @escaping (Bool) throws -> Void,
         connectionData: @escaping () throws -> Data = { try launcherConnectionData() },
         permissionCheck: @escaping () -> Bool = { AXIsProcessTrusted() },
         runningPID: @escaping (URL) -> pid_t? = { app in
             NSRunningApplication.runningApplications(withBundleIdentifier: "com.anthropic.claudefordesktop")
                 .first { $0.bundleURL?.resolvingSymlinksInPath() == app }?.processIdentifier
         }) {
        self.app = URL(fileURLWithPath: app).resolvingSymlinksInPath()
        self.runtime = URL(fileURLWithPath: runtime).resolvingSymlinksInPath()
        self.connect = connect
        self.connectionData = connectionData
        self.permissionCheck = permissionCheck
        self.permissionGranted = permissionCheck()
        self.runningPID = runningPID
    }

    func applicationDidFinishLaunching(_ notification: Notification) {
        let menu = NSMenu()
        let item = NSMenuItem()
        item.submenu = NSMenu()
        item.submenu?.addItem(withTitle: "Quit Rasta Claude Connection", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        menu.addItem(item)
        NSApplication.shared.mainMenu = menu
        timer = Timer.scheduledTimer(withTimeInterval: 3, repeats: true) { [weak self] _ in self?.check() }
        NSWorkspace.shared.notificationCenter.addObserver(self, selector: #selector(workspaceChanged(_:)), name: NSWorkspace.didLaunchApplicationNotification, object: nil)
        NSWorkspace.shared.notificationCenter.addObserver(self, selector: #selector(workspaceChanged(_:)), name: NSWorkspace.didTerminateApplicationNotification, object: nil)
        check()
    }

    @objc func workspaceChanged(_ notification: Notification) { check() }

    @objc func check() {
        let granted = permissionCheck()
        let resume = granted && openAfterPermission
        if granted && !permissionGranted { lastProcess = nil }
        permissionGranted = granted
        if resume { openAfterPermission = false }
        attempt(openRequested: resume)
    }

    private func attempt(openRequested: Bool) {
        guard FileManager.default.fileExists(atPath: runtime.appendingPathComponent("node").path),
              let data = try? connectionData(),
              let connection = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              let savedRuntime = connection["runtime"] as? String,
              URL(fileURLWithPath: savedRuntime).resolvingSymlinksInPath() == runtime
        else { invalidConnection(); return }
        if busy { pendingOpen = pendingOpen || openRequested; return }
        let pid = runningPID(app)
        if !openRequested {
            guard let pid else { lastProcess = nil; return }
            guard pid != lastProcess else { return }
        }
        busy = true
        DispatchQueue.global(qos: .utility).async {
            // An explicit setup request or its pending approval may launch the original host.
            do { try self.connect(!openRequested) }
            catch {
                fputs("Rasta Claude automatic connection: \(error.localizedDescription)\n", stderr)
                if openRequested {
                    DispatchQueue.main.async { NSWorkspace.shared.open(URL(string: "rasta://connection/claude")!) }
                }
            }
            DispatchQueue.main.async {
                if openRequested && !self.permissionCheck() { self.openAfterPermission = true }
                self.lastProcess = pid
                self.busy = false
                if self.pendingOpen { self.pendingOpen = false; self.attempt(openRequested: true) }
            }
        }
    }

    func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
        attempt(openRequested: true)
        return false
    }
}

func observeClaudeStarts(app: String, runtime: String, openAfterPermission: Bool = false, connect: @escaping (Bool) throws -> Void) {
    let delegate = ClaudeAutoConnection(app: app, runtime: runtime, connect: connect)
    delegate.openAfterPermission = openAfterPermission
    let application = NSApplication.shared
    application.setActivationPolicy(.accessory)
    application.delegate = delegate
    withExtendedLifetime(delegate) { application.run() }
}
