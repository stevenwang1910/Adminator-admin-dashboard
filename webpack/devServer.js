// ---------------------
// @Loading Dependencies
// ---------------------

const
  manifest = require('./manifest'),
  path = require('path'),
  fs = require('fs');

// Load environment variables from .env.local
const envPath = path.join(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const trimmedLine = line.trim();
    if (trimmedLine && !trimmedLine.startsWith('#')) {
      const [key, ...valueParts] = trimmedLine.split('=');
      if (key && valueParts.length > 0) {
        process.env[key.trim()] = valueParts.join('=').trim();
      }
    }
  });
}


// ------------------
// @DevServer Configs
// ------------------

/**
 * [1] : To enable local network testing
 */

const devServer = {
  static: [
    {
      directory: manifest.IS_PRODUCTION ? manifest.paths.build : manifest.paths.src,
      watch: true,
    },
    {
      directory: path.join(__dirname, '../node_modules'),
      publicPath: '/node_modules/',
    },
  ],
  historyApiFallback: true,
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : (manifest.IS_PRODUCTION ? 3001 : 4000),
  compress: manifest.IS_PRODUCTION,
  client: {
    overlay: true,
    progress: !manifest.IS_PRODUCTION,
  },
  hot: !manifest.IS_PRODUCTION,
  host: '0.0.0.0',
  allowedHosts: 'all', // [1]
  devMiddleware: {
    stats: {
      assets: true,
      children: false,
      chunks: false,
      hash: false,
      modules: false,
      publicPath: false,
      timings: true,
      version: false,
      warnings: true,
      colors: true,
    },
  },
};


// -----------------
// @Exporting Module
// -----------------

module.exports = devServer;
