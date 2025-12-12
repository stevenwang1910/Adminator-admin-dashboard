// ------------------
// @Table of Contents
// ------------------

/**
 * + @Loading Dependencies
 * + @Common Loaders
 * + @Merging Production Loaders
 * + @Merging Development Loaders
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

let rule = {};

const loaders = [
  {
    loader: 'css-loader',
    options: {
      sourceMap : manifest.IS_DEVELOPMENT,
      importLoaders: 1,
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
];


// ---------------------------
// @Merging Production Loaders
// ---------------------------

rule = {
  test: /\.css$/,
  include: [manifest.paths.src],
  use: manifest.IS_PRODUCTION ? [ExtractTextPlugin.loader].concat(loaders) : ['style-loader'].concat(loaders),
  sideEffects: true,
};

module.exports = rule;


// -----------------
// @Exporting Module
// -----------------

module.exports = rule;
