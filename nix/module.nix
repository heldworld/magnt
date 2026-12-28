magnt: packagePath:
{
  config,
  lib,
  pkgs,
  ...
}:
let
  cfg = config.programs.magnt;
in
{
  options.programs.magnt = {
    enable = lib.mkEnableOption "the magnt command line and MCP server";
    package = lib.mkOption {
      type = lib.types.package;
      default = magnt.packages.${pkgs.stdenv.hostPlatform.system}.default;
      defaultText = lib.literalExpression "magnt.packages.\${pkgs.stdenv.hostPlatform.system}.default";
      description = "The magnt package to install. Users configure their own clients with `magnt setup`.";
    };
  };
  config = lib.mkIf cfg.enable (lib.setAttrByPath packagePath [ cfg.package ]);
}
