const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const myToken = await MyToken.deploy();

  await myToken.deployed();

  console.log("MyToken deployed to:", myToken.address);

  // Save the address to a file
  const fs = require("fs");
  fs.writeFileSync(
    "./deployment.json",
    JSON.stringify({ address: myToken.address }, null, 2)
  );
  
  // Also save to frontend config
  const frontendConfigPath = "../frontend/lib/config.js";
  if (fs.existsSync(frontendConfigPath)) {
    let configContent = fs.readFileSync(frontendConfigPath, "utf8");
    configContent = configContent.replace(
      /CONTRACT_ADDRESS_LOCALHOST = process\.env\.NEXT_PUBLIC_CONTRACT_ADDRESS_LOCALHOST;/,
      `CONTRACT_ADDRESS_LOCALHOST = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS_LOCALHOST || "${myToken.address}"`
    );
    configContent = configContent.replace(
      /CONTRACT_ADDRESS = process\.env\.NEXT_PUBLIC_CONTRACT_ADDRESS \|\| process\.env\.NEXT_PUBLIC_CONTRACT_ADDRESS_LOCALHOST;/,
      `CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || CONTRACT_ADDRESS_LOCALHOST // Updated: ${new Date().toISOString()}`
    );
    fs.writeFileSync(frontendConfigPath, configContent);
    console.log("Updated frontend config with deployed address");
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});