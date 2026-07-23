const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const withModularHeaders = (config) => {
  return withDangerousMod(config, [
    'ios',
    async (config) => {
      const file = path.join(config.modRequest.platformProjectRoot, 'Podfile');
      let contents = await fs.promises.readFile(file, 'utf8');

      if (!contents.includes('use_modular_headers!')) {
        // Add it under use_expo_modules!
        contents = contents.replace(
          /use_expo_modules!/g,
          "use_expo_modules!\n  use_modular_headers!"
        );
        await fs.promises.writeFile(file, contents, 'utf-8');
      }
      return config;
    },
  ]);
};

module.exports = withModularHeaders;
