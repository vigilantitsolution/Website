module.exports = {
  apps: [
    {
      name: "vigilant-website",
      cwd: "/home/vigilantitsolution-www/htdocs/vigilantitsolution.com",
      script: "node_modules/.bin/next",
      args: "start -p 3001",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: 3001,
      },
      error_file: "/home/vigilantitsolution-www/logs/vigilant-website-error.log",
      out_file: "/home/vigilantitsolution-www/logs/vigilant-website-out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",
    },
  ],
};
