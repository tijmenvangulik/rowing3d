{
  pkgs ? import <nixpkgs> {
    config = {
      allowUnfree = true;
      android_sdk.accept_license = true;
    };
  },
}:
let
  android = pkgs.androidenv.composeAndroidPackages {
    toolsVersion = null;
    platformVersions = [
      "34"
      "36"
    ];
    buildToolsVersions = [ "35.0.0" ];
    includeEmulator = false;
    includeNDK = false;
    includeSources = false;
  };
in
pkgs.mkShell {
  packages = [
    pkgs.nodejs_24
    pkgs.jdk17
    android.androidsdk
    pkgs.git
    pkgs.openssl
    pkgs.unzip
  ];
  JAVA_HOME = pkgs.jdk17.home;
  ANDROID_HOME = "${android.androidsdk}/libexec/android-sdk";
  ANDROID_SDK_ROOT = "${android.androidsdk}/libexec/android-sdk";
}
