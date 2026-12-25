#!/usr/bin/env python3
"""Generates ios/BusinessAnalysisAcademy.xcodeproj (project.pbxproj + shared scheme).
Re-run after adding Swift files: python3 ios/tools/gen_xcodeproj.py"""
import hashlib, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
IOS = os.path.dirname(HERE)
NAME = 'BusinessAnalysisAcademy'
VERSION, BUILD = '3.2', '10'
BUNDLE_ID = 'com.batraining.app'
SWIFT = sorted(f for f in os.listdir(os.path.join(IOS, NAME)) if f.endswith('.swift'))

def oid(*parts):
    return hashlib.md5('/'.join(parts).encode()).hexdigest()[:24].upper()

def q(v):
    v = str(v)
    return v if re.fullmatch(r'[A-Za-z0-9_./]+', v) else '"' + v.replace('\\', '\\\\').replace('"', '\\"') + '"'

def settings(d, ind='\t\t\t\t'):
    out = []
    for k in sorted(d):
        v = d[k]
        if isinstance(v, list):
            out.append(f'{ind}{k} = (\n' + ''.join(f'{ind}\t{q(x)},\n' for x in v) + f'{ind});')
        else:
            out.append(f'{ind}{k} = {q(v)};')
    return '\n'.join(out)

T = {k: oid(k) for k in ['project', 'target', 'mainGroup', 'appGroup', 'products', 'product', 'plist', 'assets', 'www',
                          'srcPhase', 'resPhase', 'fwPhase', 'bAssets', 'bWww', 'projList', 'tgtList',
                          'projDebug', 'projRelease', 'tgtDebug', 'tgtRelease']}
files = {f: (oid('file', f), oid('build', f)) for f in SWIFT}

common = {'ALWAYS_SEARCH_USER_PATHS': 'NO', 'CLANG_ENABLE_MODULES': 'YES', 'CLANG_ENABLE_OBJC_ARC': 'YES',
          'COPY_PHASE_STRIP': 'NO', 'ENABLE_STRICT_OBJC_MSGSEND': 'YES', 'GCC_C_LANGUAGE_STANDARD': 'gnu17',
          'IPHONEOS_DEPLOYMENT_TARGET': '15.0', 'SDKROOT': 'iphoneos', 'SWIFT_VERSION': '5.0'}
proj_debug = dict(common, DEBUG_INFORMATION_FORMAT='dwarf', ENABLE_TESTABILITY='YES', GCC_OPTIMIZATION_LEVEL='0',
                  GCC_PREPROCESSOR_DEFINITIONS=['DEBUG=1', '$(inherited)'], ONLY_ACTIVE_ARCH='YES',
                  SWIFT_ACTIVE_COMPILATION_CONDITIONS='DEBUG', SWIFT_OPTIMIZATION_LEVEL='-Onone')
proj_release = dict(common, DEBUG_INFORMATION_FORMAT='dwarf-with-dsym', ENABLE_NS_ASSERTIONS='NO',
                    SWIFT_COMPILATION_MODE='wholemodule', SWIFT_OPTIMIZATION_LEVEL='-O', VALIDATE_PRODUCT='YES')
target = {'ASSETCATALOG_COMPILER_APPICON_NAME': 'AppIcon', 'ASSETCATALOG_COMPILER_GLOBAL_ACCENT_COLOR_NAME': 'AccentColor',
          'CODE_SIGN_STYLE': 'Automatic', 'CURRENT_PROJECT_VERSION': BUILD, 'DEVELOPMENT_TEAM': '',
          'GENERATE_INFOPLIST_FILE': 'NO', 'INFOPLIST_FILE': f'{NAME}/Info.plist',
          'LD_RUNPATH_SEARCH_PATHS': ['$(inherited)', '@executable_path/Frameworks'], 'MARKETING_VERSION': VERSION,
          'PRODUCT_BUNDLE_IDENTIFIER': BUNDLE_ID, 'PRODUCT_NAME': '$(TARGET_NAME)', 'SWIFT_EMIT_LOC_STRINGS': 'YES',
          'SWIFT_VERSION': '5.0', 'TARGETED_DEVICE_FAMILY': '1,2'}

L = ['// !$*UTF8*$!', '{', '\tarchiveVersion = 1;', '\tclasses = {', '\t};', '\tobjectVersion = 56;', '\tobjects = {', '']
L += ['/* Begin PBXBuildFile section */']
for f, (fr, bf) in files.items():
    L.append(f'\t\t{bf} /* {f} in Sources */ = {{isa = PBXBuildFile; fileRef = {fr} /* {f} */; }};')
L.append(f'\t\t{T["bAssets"]} /* Assets.xcassets in Resources */ = {{isa = PBXBuildFile; fileRef = {T["assets"]} /* Assets.xcassets */; }};')
L.append(f'\t\t{T["bWww"]} /* www in Resources */ = {{isa = PBXBuildFile; fileRef = {T["www"]} /* www */; }};')
L += ['/* End PBXBuildFile section */', '', '/* Begin PBXFileReference section */']
for f, (fr, bf) in files.items():
    L.append(f'\t\t{fr} /* {f} */ = {{isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = {q(f)}; sourceTree = "<group>"; }};')
L.append(f'\t\t{T["plist"]} /* Info.plist */ = {{isa = PBXFileReference; lastKnownFileType = text.plist.xml; path = Info.plist; sourceTree = "<group>"; }};')
L.append(f'\t\t{T["assets"]} /* Assets.xcassets */ = {{isa = PBXFileReference; lastKnownFileType = folder.assetcatalog; path = Assets.xcassets; sourceTree = "<group>"; }};')
L.append(f'\t\t{T["www"]} /* www */ = {{isa = PBXFileReference; lastKnownFileType = folder; name = www; path = ../assets/www; sourceTree = SOURCE_ROOT; }};')
L.append(f'\t\t{T["product"]} /* {NAME}.app */ = {{isa = PBXFileReference; explicitFileType = wrapper.application; includeInIndex = 0; path = {NAME}.app; sourceTree = BUILT_PRODUCTS_DIR; }};')
L += ['/* End PBXFileReference section */', '', '/* Begin PBXFrameworksBuildPhase section */',
      f'\t\t{T["fwPhase"]} /* Frameworks */ = {{', '\t\t\tisa = PBXFrameworksBuildPhase;', '\t\t\tbuildActionMask = 2147483647;',
      '\t\t\tfiles = (', '\t\t\t);', '\t\t\trunOnlyForDeploymentPostprocessing = 0;', '\t\t};', '/* End PBXFrameworksBuildPhase section */', '',
      '/* Begin PBXGroup section */',
      f'\t\t{T["mainGroup"]} = {{', '\t\t\tisa = PBXGroup;', '\t\t\tchildren = (',
      f'\t\t\t\t{T["appGroup"]} /* {NAME} */,', f'\t\t\t\t{T["www"]} /* www */,', f'\t\t\t\t{T["products"]} /* Products */,',
      '\t\t\t);', '\t\t\tsourceTree = "<group>";', '\t\t};',
      f'\t\t{T["appGroup"]} /* {NAME} */ = {{', '\t\t\tisa = PBXGroup;', '\t\t\tchildren = (']
L += [f'\t\t\t\t{fr} /* {f} */,' for f, (fr, bf) in files.items()]
L += [f'\t\t\t\t{T["assets"]} /* Assets.xcassets */,', f'\t\t\t\t{T["plist"]} /* Info.plist */,', '\t\t\t);',
      f'\t\t\tpath = {NAME};', '\t\t\tsourceTree = "<group>";', '\t\t};',
      f'\t\t{T["products"]} /* Products */ = {{', '\t\t\tisa = PBXGroup;', '\t\t\tchildren = (', f'\t\t\t\t{T["product"]} /* {NAME}.app */,',
      '\t\t\t);', '\t\t\tname = Products;', '\t\t\tsourceTree = "<group>";', '\t\t};', '/* End PBXGroup section */', '',
      '/* Begin PBXNativeTarget section */',
      f'\t\t{T["target"]} /* {NAME} */ = {{', '\t\t\tisa = PBXNativeTarget;',
      f'\t\t\tbuildConfigurationList = {T["tgtList"]} /* Build configuration list for PBXNativeTarget "{NAME}" */;',
      '\t\t\tbuildPhases = (', f'\t\t\t\t{T["srcPhase"]} /* Sources */,', f'\t\t\t\t{T["fwPhase"]} /* Frameworks */,', f'\t\t\t\t{T["resPhase"]} /* Resources */,', '\t\t\t);',
      '\t\t\tbuildRules = (', '\t\t\t);', '\t\t\tdependencies = (', '\t\t\t);', f'\t\t\tname = {NAME};',
      f'\t\t\tproductName = {NAME};', f'\t\t\tproductReference = {T["product"]} /* {NAME}.app */;',
      '\t\t\tproductType = "com.apple.product-type.application";', '\t\t};', '/* End PBXNativeTarget section */', '',
      '/* Begin PBXProject section */',
      f'\t\t{T["project"]} /* Project object */ = {{', '\t\t\tisa = PBXProject;', '\t\t\tattributes = {',
      '\t\t\t\tBuildIndependentTargetsInParallel = 1;', '\t\t\t\tLastSwiftUpdateCheck = 1600;', '\t\t\t\tLastUpgradeCheck = 1600;',
      '\t\t\t\tTargetAttributes = {', f'\t\t\t\t\t{T["target"]} = {{', '\t\t\t\t\t\tCreatedOnToolsVersion = 16.0;', '\t\t\t\t\t};', '\t\t\t\t};', '\t\t\t};',
      f'\t\t\tbuildConfigurationList = {T["projList"]} /* Build configuration list for PBXProject "{NAME}" */;',
      '\t\t\tcompatibilityVersion = "Xcode 14.0";', '\t\t\tdevelopmentRegion = "en-GB";', '\t\t\thasScannedForEncodings = 0;',
      '\t\t\tknownRegions = (', '\t\t\t\ten,', '\t\t\t\t"en-GB",', '\t\t\t\tBase,', '\t\t\t);',
      f'\t\t\tmainGroup = {T["mainGroup"]};', f'\t\t\tproductRefGroup = {T["products"]} /* Products */;',
      '\t\t\tprojectDirPath = "";', '\t\t\tprojectRoot = "";', '\t\t\ttargets = (', f'\t\t\t\t{T["target"]} /* {NAME} */,', '\t\t\t);', '\t\t};',
      '/* End PBXProject section */', '', '/* Begin PBXResourcesBuildPhase section */',
      f'\t\t{T["resPhase"]} /* Resources */ = {{', '\t\t\tisa = PBXResourcesBuildPhase;', '\t\t\tbuildActionMask = 2147483647;', '\t\t\tfiles = (',
      f'\t\t\t\t{T["bAssets"]} /* Assets.xcassets in Resources */,', f'\t\t\t\t{T["bWww"]} /* www in Resources */,',
      '\t\t\t);', '\t\t\trunOnlyForDeploymentPostprocessing = 0;', '\t\t};', '/* End PBXResourcesBuildPhase section */', '',
      '/* Begin PBXSourcesBuildPhase section */',
      f'\t\t{T["srcPhase"]} /* Sources */ = {{', '\t\t\tisa = PBXSourcesBuildPhase;', '\t\t\tbuildActionMask = 2147483647;', '\t\t\tfiles = (']
L += [f'\t\t\t\t{bf} /* {f} in Sources */,' for f, (fr, bf) in files.items()]
L += ['\t\t\t);', '\t\t\trunOnlyForDeploymentPostprocessing = 0;', '\t\t};', '/* End PBXSourcesBuildPhase section */', '',
      '/* Begin XCBuildConfiguration section */']
for key, name, s in [('projDebug', 'Debug', proj_debug), ('projRelease', 'Release', proj_release),
                     ('tgtDebug', 'Debug', target), ('tgtRelease', 'Release', target)]:
    L += [f'\t\t{T[key]} /* {name} */ = {{', '\t\t\tisa = XCBuildConfiguration;', '\t\t\tbuildSettings = {', settings(s), '\t\t\t};',
          f'\t\t\tname = {name};', '\t\t};']
L += ['/* End XCBuildConfiguration section */', '', '/* Begin XCConfigurationList section */']
for key, label, d, r in [('projList', f'PBXProject "{NAME}"', 'projDebug', 'projRelease'),
                         ('tgtList', f'PBXNativeTarget "{NAME}"', 'tgtDebug', 'tgtRelease')]:
    L += [f'\t\t{T[key]} /* Build configuration list for {label} */ = {{', '\t\t\tisa = XCConfigurationList;', '\t\t\tbuildConfigurations = (',
          f'\t\t\t\t{T[d]} /* Debug */,', f'\t\t\t\t{T[r]} /* Release */,', '\t\t\t);', '\t\t\tdefaultConfigurationIsVisible = 0;',
          '\t\t\tdefaultConfigurationName = Release;', '\t\t};']
L += ['/* End XCConfigurationList section */', '\t};', f'\trootObject = {T["project"]} /* Project object */;', '}', '']

proj = os.path.join(IOS, f'{NAME}.xcodeproj')
os.makedirs(os.path.join(proj, 'xcshareddata', 'xcschemes'), exist_ok=True)
open(os.path.join(proj, 'project.pbxproj'), 'w').write('\n'.join(L))

ref = f'''<BuildableReference BuildableIdentifier = "primary" BlueprintIdentifier = "{T["target"]}" BuildableName = "{NAME}.app" BlueprintName = "{NAME}" ReferencedContainer = "container:{NAME}.xcodeproj">
            </BuildableReference>'''
scheme = f'''<?xml version="1.0" encoding="UTF-8"?>
<Scheme LastUpgradeVersion = "1600" version = "1.7">
   <BuildAction parallelizeBuildables = "YES" buildImplicitDependencies = "YES">
      <BuildActionEntries>
         <BuildActionEntry buildForTesting = "YES" buildForRunning = "YES" buildForProfiling = "YES" buildForArchiving = "YES" buildForAnalyzing = "YES">
            {ref}
         </BuildActionEntry>
      </BuildActionEntries>
   </BuildAction>
   <TestAction buildConfiguration = "Debug" selectedDebuggerIdentifier = "Xcode.DebuggerFoundation.Debugger.LLDB" selectedLauncherIdentifier = "Xcode.DebuggerFoundation.Launcher.LLDB" shouldUseLaunchSchemeArgsEnv = "YES">
   </TestAction>
   <LaunchAction buildConfiguration = "Debug" selectedDebuggerIdentifier = "Xcode.DebuggerFoundation.Debugger.LLDB" selectedLauncherIdentifier = "Xcode.DebuggerFoundation.Launcher.LLDB" launchStyle = "0" useCustomWorkingDirectory = "NO" ignoresPersistentStateOnLaunch = "NO" debugDocumentVersioning = "YES" debugServiceExtension = "internal" allowLocationSimulation = "YES">
      <BuildableProductRunnable runnableDebuggingMode = "0">
         {ref}
      </BuildableProductRunnable>
   </LaunchAction>
   <ProfileAction buildConfiguration = "Release" shouldUseLaunchSchemeArgsEnv = "YES" savedToolIdentifier = "" useCustomWorkingDirectory = "NO" debugDocumentVersioning = "YES">
      <BuildableProductRunnable runnableDebuggingMode = "0">
         {ref}
      </BuildableProductRunnable>
   </ProfileAction>
   <AnalyzeAction buildConfiguration = "Debug">
   </AnalyzeAction>
   <ArchiveAction buildConfiguration = "Release" revealArchiveInOrganizer = "YES">
   </ArchiveAction>
</Scheme>
'''
open(os.path.join(proj, 'xcshareddata', 'xcschemes', f'{NAME}.xcscheme'), 'w').write(scheme)
print('Generated', proj, 'with', len(SWIFT), 'Swift files')
