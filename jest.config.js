module.exports = {
    testEnvironment: 'node', // Use 'jsdom' if you’re testing frontend code
    testMatch: ['**/tests/**/*.(test|spec).js'], // Adjust to match your folder structure
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/$1', // Adjust the path accordingly
    },
};
