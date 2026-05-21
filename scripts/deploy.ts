import { ethers } from "hardhat";

async function main() {
  const Registry = await ethers.getContractFactory("DripMatchRegistry");
  const registry = await Registry.deploy();
  await registry.waitForDeployment();
  const address = await registry.getAddress();
  console.log("DripMatchRegistry deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
