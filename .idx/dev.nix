
{ pkgs, ... }: {
  # Use the stable channel for nix packages
  channel = "stable-24.05";

  # List the packages your workspace needs
  packages = [
    pkgs.nodejs_20  # Node.js environment
    pkgs.eslint     # Linter for code quality
  ];

  # Set environment variables
  env = {};

  # Configure VS Code extensions
  idx = {
    extensions = [
      "dbaeumer.vscode-eslint" # ESLint extension for VS Code
    ];

    # Workspace lifecycle hooks
    workspace = {
      # Runs when a workspace is first created
      onCreate = {
        npm-install = "npm install";
      };
      # Runs every time the workspace is (re)started
      onStart = {};
    };

    # Configure web previews
    previews = {
      enable = true;
      previews = {
        web = {
          # Command to start your web server
          command = ["npm" "run" "start" "--" "--port" "$PORT"];
          manager = "web";
        };
      };
    };
  };
}
