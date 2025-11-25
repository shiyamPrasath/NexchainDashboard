//backend/hardhat.config.js
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.19",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545", // Hardhat local node
      chainId: 31337,               // Hardhat default chain ID
      // Hardhat provides accounts automatically, so you can omit 'accounts'
    },
  },
};
