// ------------------
// @Table of Contents
// ------------------

/**
 * + @Loading Dependencies
 * + @Common Loaders
 * + @Exporting Module
 */


// ---------------------
// @Loading Dependencies
// ---------------------

const
  manifest          = require('../manifest'),
  path              = require('path'),
  cssNext           = require('postcss-preset-env'),
  ExtractTextPlugin = require('mini-css-extract-plugin');

// ---------------
// @Common Loaders
// ---------------

const loaders = [
  {
    loader: 'css-loader',
    options: {
      sourceMap : manifest.IS_DEVELOPMENT,
    },
  },
  {
    loader: 'postcss-loader',
    options: {
      sourceMap: manifest.IS_DEVELOPMENT,
      postcssOptions: {
        plugins: [
          [
            cssNext(),
          ],
        ],
      },
    },
  },
  {
    loader: 'sass-loader',
    options: {
      sourceMap: manifest.IS_DEVELOPMENT,
      api: 'modern-compiler',
      sassOptions: {
        outputStyle: manifest.MINIFY ? 'compressed' : 'expanded',
        includePaths: [
          path.join('../../', 'node_modules'),
          path.join(manifest.paths.src, 'assets', 'styles'),
          path.join(manifest.paths.src, ''),
        ],
        quietDeps: true,
        verbose: false,
      },
    },
  },
];

const rule = {
  test: /\.(scss|css)$/,
  use: manifest.IS_PRODUCTION ? [ExtractTextPlugin.loader].concat(loaders) : [{
    loader: 'style-loader',
    options: {
      injectType: 'styleTag',
    },
  }].concat(loaders),
  sideEffects: true,
};

// -----------------
// @Exporting Module
// -----------------

module.exports = rule;
