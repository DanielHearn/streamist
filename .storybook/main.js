/** @type {import('@storybook/vue3-webpack5').StorybookConfig} */
module.exports = {
  stories: ['../src/**/*.stories.js'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-links'],
  framework: {
    name: '@storybook/vue3-webpack5',
    options: {}
  },
  webpackFinal: async config => {
    // Component <style lang="scss"> blocks need a Sass pipeline in Storybook.
    config.module.rules.push({
      test: /\.s[ac]ss$/i,
      use: ['style-loader', 'css-loader', 'sass-loader']
    })
    return config
  }
}
