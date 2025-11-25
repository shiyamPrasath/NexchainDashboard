// backend/scripts/deploy.js
const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  const Shipment = await ethers.getContractFactory("ShipmentContract");
  const shipment = await Shipment.deploy();

  // ethers v6: waitForDeployment(); if you have v5, use shipment.deployed()
  if (shipment.waitForDeployment) {
    await shipment.waitForDeployment();
  } else if (shipment.deployed) {
    await shipment.deployed();
  }

  const address = shipment.target || shipment.address;
  console.log("ShipmentContract deployed at:", address);

  // read the compiled artifact to extract ABI
  const artifactPath = path.join(__dirname, "../artifacts/contracts/ShipmentContract.sol/ShipmentContract.json");
  const artifact = require(artifactPath);
  const abi = artifact.abi;

  // write a simple module used by frontend
  const frontendPath = path.join(__dirname, "../../frontend/src/contracts/ShipmentContract.js");
  const fileContent = `export const CONTRACT_ADDRESS = "${address}";

export const CONTRACT_ABI = ${JSON.stringify(abi, null, 2)};
`;
  fs.writeFileSync(frontendPath, fileContent);
  console.log("Wrote frontend contract file:", frontendPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
