{ pkgs, ... }: {
  channel = "stable-24.05";
  packages = [
    pkgs.nodejs_20,
    pkgs.nodePackages.nodemon
  ];
  idx = {
    extensions = [
      "dbaeumer.vscode-eslint"
    ]; # <--- THE REQUIRED SEMICOLON IS HERE
    workspace = {
      onCreate = {
        npm-install = "npm install";
      };
    };
    previews = {
      enable = true;
      previews = {
        web = {
          command = ["npm", "run", "dev", "--", "--port", "$PORT"];
          manager = "web";
        };
      };
    };
  };
}
