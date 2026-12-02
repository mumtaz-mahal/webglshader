const path = require('path');

module.exports = {
  entry: './src/PortfolioDemo.ts',
  mode: 'development',
  devtool: 'inline-source-map',
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: ['.ts'],
  },
  output: {
    filename: 'PortfolioDemo.js',
    path: path.resolve(__dirname, 'dist'),
  },
};