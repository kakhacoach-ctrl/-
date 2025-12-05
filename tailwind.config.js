const { withNativeWind } = require('nativewind/tailwind');

module.exports = withNativeWind({
  content: ['./App.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#22c55e',
          primaryDark: '#16a34a',
          primaryLight: '#86efac'
        }
      },
      fontFamily: {
        heading: 'System',
        body: 'System'
      }
    }
  },
  plugins: []
});
