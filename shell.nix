{ pkgs ? import <nixpkgs> {} }:
pkgs.mkShell {
  packages = [ pkgs.git-lfs pkgs.nodejs_24 pkgs.openssl pkgs.android-tools pkgs.python3 pkgs.ffmpeg ];
}
